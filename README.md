# Domi Manieje · sitio web

Landing en React + Bootstrap con un visor 3D en three.js. Los productos (hamburguesa, perro caliente y salchipapa) son modelos `.glb` hechos con Sculta.

## Correr en local

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/ listo para cualquier hosting estático
```

## Estructura

- `src/App.jsx` secciones de la página (hero, menú, frase, cómo pedir, sedes, preguntas, CTA final).
- `src/menu.js` menú, precios y horario. Para cambiar un precio solo se edita este archivo.
- `src/components/ProductViewer.jsx` visor three.js: carga los `.glb`, gira solo, se arrastra con el dedo, cambia de producto con animación y se pausa fuera de pantalla o con "reducir movimiento".
- `public/models/*.glb` modelos 3D. Sus fuentes están en `modelos/*.sculta`:
  `npx -y sculta-3d eval --strict --scene --out public/models/burger.glb modelos/burger.sculta`

## Pendientes del negocio

Medios de pago y si se puede recoger en sede (salen marcados en amarillo en la sección de preguntas).
