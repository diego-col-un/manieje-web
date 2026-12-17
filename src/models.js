// Modelos .glb generados con Sculta (fuentes en /modelos).
// window.MANIEJE_MODELS permite apuntar a otra URL (CDN, hosting de archivos) sin recompilar.
const override = (typeof window !== 'undefined' && window.MANIEJE_MODELS) || {}

export const MODELS = {
  burger: { url: override.burger || './models/burger.glb', label: 'Hamburguesa' },
  perro: { url: override.perro || './models/perro.glb', label: 'Perro' },
  picada: { url: override.picada || './models/picada.glb', label: 'Salchipapa' },
}
