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
- `src/menu.js` categorías que se muestran (sin productos ni precios), horario, enlace al catálogo y número de productos. Para cambiar un precio solo se edita este archivo.
- `src/components/ProductViewer.jsx` visor three.js: carga los `.glb`, gira solo, se arrastra con el dedo, cambia de producto con animación y se pausa fuera de pantalla o con "reducir movimiento".
- `public/models/*.glb` modelos 3D. Sus fuentes están en `modelos/*.sculta`:
  `npx -y sculta-3d eval --strict --scene --out public/models/burger.glb modelos/burger.sculta`

## Analytics (Google Analytics 4)

Pon el ID de medición de GA4 en un archivo `.env.local` (no se sube a git):

```
VITE_GA_ID=G-XXXXXXXXXX
```

Sin ese ID la web funciona igual y no envía nada. Los pedidos se hacen solo en el catálogo de WhatsApp (`CATALOG_URL` en `src/menu.js`). Cada botón que lleva al catálogo o al chat registra el evento `whatsapp_order_click` con `location` (dónde está el botón). Copiar la plantilla de "Para agilizar tu entrega" registra `copy_delivery_template`. Está en `src/analytics.js`.

## Pendientes del negocio

Medios de pago y si se puede recoger en sede (salen marcados en amarillo en la sección de preguntas).
