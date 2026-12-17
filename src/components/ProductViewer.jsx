import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

import { MODELS } from '../models.js'

// Curva base del sistema: cubic-bezier(0.22, 1, 0.36, 1)
function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by
  const sx = (t) => ((ax * t + bx) * t + cx) * t
  const sy = (t) => ((ay * t + by) * t + cy) * t
  const dx = (t) => (3 * ax * t + 2 * bx) * t + cx
  return (x) => {
    let t = x
    for (let i = 0; i < 6; i++) { const d = dx(t); if (Math.abs(d) < 1e-6) break; t -= (sx(t) - x) / d }
    return sy(Math.min(1, Math.max(0, t)))
  }
}
const easeOut = bezier(0.22, 1, 0.36, 1)
const easeIn = (t) => t * t * t

function prepare(gltf) {
  const root = gltf.scene
  const box = new THREE.Box3().setFromObject(root)
  const size = box.getSize(new THREE.Vector3())
  // Sculta modela con Z hacia arriba: si llega acostado, lo enderezamos
  if (size.z < size.y - 0.05) root.rotation.x = -Math.PI / 2
  const wrap = new THREE.Group()
  wrap.add(root)
  const b2 = new THREE.Box3().setFromObject(wrap)
  const s2 = b2.getSize(new THREE.Vector3())
  const c2 = b2.getCenter(new THREE.Vector3())
  root.position.x -= c2.x
  root.position.z -= c2.z
  root.position.y -= b2.min.y
  // Los productos alargados (perro caliente) se ven más grandes para no quedar pequeños en el aro
  const long = Math.max(s2.x, s2.z) / Math.min(s2.x, s2.z) > 1.8
  const k = (long ? 3.0 : 2.4) / Math.max(s2.x, s2.z)
  wrap.scale.setScalar(k)
  wrap.userData.baseScale = k
  root.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true
      const m = o.material
      if (m && m.transparent) { m.depthWrite = false; o.renderOrder = 2 }
    }
  })
  return wrap
}

export default function ProductViewer({ model = 'burger' }) {
  const hostRef = useRef(null)
  const apiRef = useRef(null)
  const [status, setStatus] = useState('loading') // loading | ready | error

  useEffect(() => {
    const host = hostRef.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.1
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFShadowMap
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100)
    camera.position.set(0, 2.6, 5.4)

    scene.add(new THREE.HemisphereLight(0xffe2c4, 0x1a0b06, 1.3))
    const key = new THREE.DirectionalLight(0xfff1dc, 2.6)
    key.position.set(3, 5, 3)
    key.castShadow = true
    key.shadow.mapSize.set(1024, 1024)
    key.shadow.radius = 6
    scene.add(key)
    const rim = new THREE.DirectionalLight(0xff5a1f, 2.2)
    rim.position.set(-4, 2, -3)
    scene.add(rim)
    const fill = new THREE.PointLight(0xffc21a, 6, 10)
    fill.position.set(0, 0.4, 2.4)
    scene.add(fill)

    // Aro dorado (la corona del logo) y sombra de contacto
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.025, 12, 128),
      new THREE.MeshStandardMaterial({ color: 0xffc21a, emissive: 0xffa000, emissiveIntensity: 0.9, metalness: 0.6, roughness: 0.3 }),
    )
    ring.rotation.x = -Math.PI / 2
    ring.position.y = 0.01
    scene.add(ring)
    const floor = new THREE.Mesh(new THREE.CircleGeometry(1.7, 64), new THREE.ShadowMaterial({ opacity: 0.55 }))
    floor.rotation.x = -Math.PI / 2
    floor.receiveShadow = true
    scene.add(floor)

    const stage = new THREE.Group()
    scene.add(stage)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.target.set(0, 0.75, 0)
    // OrbitControls pone touch-action: none y bloquea el scroll del celular sobre el 3D.
    // Con pan-y el dedo sube y baja la página, y el gesto de lado gira el producto.
    renderer.domElement.style.touchAction = 'pan-y'
    if (window.matchMedia('(pointer: coarse)').matches) {
      controls.minPolarAngle = controls.maxPolarAngle = Math.PI * 0.36
    }
    controls.enableZoom = false
    controls.enablePan = false
    controls.enableDamping = true
    controls.dampingFactor = 0.08
    if (!window.matchMedia('(pointer: coarse)').matches) {
      controls.minPolarAngle = Math.PI * 0.18
      controls.maxPolarAngle = Math.PI * 0.46
    }
    controls.autoRotate = !reduce.matches
    controls.autoRotateSpeed = 1.6
    const onReduce = () => { controls.autoRotate = !reduce.matches }
    reduce.addEventListener('change', onReduce)

    const loader = new GLTFLoader()
    const cache = {}
    let current = null
    let anim = null // { from, to, t0 }
    let wanted = null

    function load(name) {
      if (!cache[name]) {
        const url = MODELS[name].url
        // Admite data: URLs (vista previa embebida) además de rutas normales
        const p = url.startsWith('data:')
          ? loader.parseAsync(Uint8Array.from(atob(url.split(',')[1]), (c) => c.charCodeAt(0)).buffer, '')
          : loader.loadAsync(url)
        cache[name] = p.then(prepare)
      }
      return cache[name]
    }

    async function show(name) {
      wanted = name
      try {
        const obj = await load(name)
        if (wanted !== name) return
        setStatus('ready')
        // Interrumpible: parte de lo que se ve ahora, sin dejar modelos colgados
        const seen = anim ? anim.to : current
        stage.children.slice().forEach((c) => {
          if (c !== seen) { stage.remove(c); c.scale.setScalar(c.userData.baseScale) }
        })
        if (seen === obj && !anim) return
        anim = { from: seen && seen !== obj && stage.children.includes(seen) ? seen : null, to: obj, t0: performance.now() }
        if (reduce.matches) {
          if (current) stage.remove(current)
          obj.scale.setScalar(obj.userData.baseScale)
          stage.add(obj)
          current = obj
          anim = null
        }
      } catch (e) {
        console.error(e)
        setStatus('error')
      }
    }
    apiRef.current = { show }
    // Precarga el otro modelo en segundo plano
    Object.keys(MODELS).forEach((n) => load(n).catch(() => {}))

    function stepAnim(now) {
      if (!anim) return
      const OUT = 180, IN = 520
      if (anim.from) {
        const t = now - anim.t0
        if (t < OUT) {
          anim.from.scale.setScalar(anim.from.userData.baseScale * Math.max(1 - easeIn(t / OUT), 0.001))
          return
        }
        stage.remove(anim.from)
        anim.from.scale.setScalar(anim.from.userData.baseScale)
        anim.from = null
        anim.inStart = now
      }
      if (anim.inStart == null) anim.inStart = now
      if (!stage.children.includes(anim.to)) stage.add(anim.to)
      const p = Math.min(1, (now - anim.inStart) / IN)
      const e = easeOut(p)
      anim.to.scale.setScalar(anim.to.userData.baseScale * (0.6 + 0.4 * e))
      anim.to.position.y = (1 - e) * 0.6
      anim.to.rotation.y = (1 - e) * -0.9
      if (p >= 1) { current = anim.to; anim = null }
    }

    function resize() {
      const w = host.clientWidth, h = host.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(host)
    resize()

    // Solo renderiza cuando el visor está en pantalla
    let visible = true
    let raf = 0
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(loop) })
    io.observe(host)

    function loop(now) {
      raf = 0
      if (!visible || document.hidden) return
      stepAnim(now)
      controls.update()
      ring.rotation.z += reduce.matches ? 0 : 0.002
      renderer.render(scene, camera)
      raf = requestAnimationFrame(loop)
    }
    const onVis = () => { if (!document.hidden && visible && !raf) raf = requestAnimationFrame(loop) }
    document.addEventListener('visibilitychange', onVis)
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect(); ro.disconnect()
      reduce.removeEventListener('change', onReduce)
      document.removeEventListener('visibilitychange', onVis)
      controls.dispose()
      renderer.dispose()
      host.removeChild(renderer.domElement)
      apiRef.current = null
    }
  }, [])

  useEffect(() => { apiRef.current?.show(model) }, [model])

  return (
    <div className="viewer" ref={hostRef} role="img" aria-label={`${MODELS[model].label} en 3D. Arrastra para girarla.`}>
      {status === 'loading' && <div className="viewer-skeleton" aria-hidden="true"><span /></div>}
      {status === 'error' && (
        <p className="viewer-error caption-2">No pudimos cargar el modelo 3D. Revisa tu conexión y recarga la página.</p>
      )}
    </div>
  )
}
