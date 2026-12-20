# Revisión UX y de conversión (CRO): Domi Manieje

Fecha: 20 de diciembre de 2026 · Alcance: la web en `src/` e `index.html` (rama `main`, commit e27671f).
Métodos: CRO Methodology (Blanks y Jesson: tabla de objeciones y contraobjeciones, activos de persuasión, ICE) y heurísticas UX (Krug y Nielsen).

**Conversión principal:** clic en "Pide en el catálogo", que lleva al catálogo de WhatsApp `wa.me/c/573117563277` (evento GA4 `whatsapp_order_click`).

## Puntuación actual

| Marco | Nota | Qué falla |
|---|---|---|
| CRO (diagnóstico rápido) | **4,2 / 10** | Sí: hay una sola acción y una ruta sin bloqueos fuertes. No: las objeciones no salen de investigación, la propuesta de valor no se entiende en 5 s, no hay prueba social y el embudo no está medido. |
| UX (heurísticas) | **7 / 10** | La web es clara, accesible y tiene un CTA único. Pero no dice si el local está abierto ahora (Nielsen 1) y hay textos y metadatos inconsistentes (Nielsen 4). |

La web está bien construida: tiene enlace para saltar al contenido, `aria-*`, respeta `prefers-reduced-motion`, carga three.js aparte y usa una sola acción. El problema no es técnico. **La página no vende lo que hace única a Domi Manieje** (abre de madrugada, tiene un número único y confiable, el domicilio es barato y te lo confirman) **y no muestra ninguna prueba** de que la comida sea buena.

---

## Impacto ALTO

### A1. El horario de madrugada, la mayor ventaja, está escondido
- **Dónde:** el titular genérico está en `src/App.jsx:74` ("Sabor que te conquista, directo a tu puerta"). El horario solo aparece en "Sedes" (`src/App.jsx:171`) y en la pregunta frecuente (`src/App.jsx:43`).
- **Problema:** abrir hasta las 2:00 AM (4:00 AM los fines de semana) es lo que diferencia al negocio y responde a la objeción de *timing* ("¿a esta hora todavía hay algo?"). Hoy el visitante tiene que bajar 4 secciones para saberlo. El titular podría ser de cualquier restaurante.
- **Corrección:** cambiar la pastilla del hero (`src/App.jsx:73`) y el subtítulo para que el horario salga en los primeros 5 s. Por ejemplo:
  - Pastilla: `Abierto hasta las 2:00 AM · fines de semana hasta las 4:00 AM`
  - H1 (prueba A/B frente al actual): `El antojo de madrugada, resuelto.` + subtítulo con categorías y "domicilio en Manizales y Villa María".
- **ICE:** I 8 · C 7 · E 10 → **8,3**

### A2. No dice si está abierto AHORA
- **Dónde:** `src/menu.js:1` (`HOURS`) solo se usa como texto.
- **Problema:** quien entra a las 3:00 PM abre el catálogo, arma el carrito y nadie le responde hasta las 6:00 PM. Es una frustración evitable (Nielsen 1: visibilidad del estado del sistema). Y a las 11:00 PM, "Abierto ahora, hasta las 2:00 AM" funciona como urgencia real, sin inventar nada.
- **Corrección:** una función pequeña `isOpen(now)` sobre `HOURS`, con la hora de America/Bogota, que muestre al lado del CTA del hero y del nav:
  - abierto: `● Abierto ahora · hasta las 2:00 AM`
  - cerrado: `Abrimos hoy a las 6:00 PM. Puedes dejar tu pedido en el catálogo.`
  Los cortes después de medianoche (el horario de L-V termina a las 2:00 AM del día siguiente) necesitan una prueba con `assert`.
- **ICE:** I 8 · C 8 · E 7 → **7,7**

### A3. Cero prueba social
- **Dónde:** toda la página. La clase `.hero-proof` existe en `src/styles.css:161` pero ningún componente la usa.
- **Problema:** todo lo que dice la web es del propio negocio ("sabor que te conquista", "jugosas, bien servidas"). No hay reseñas, calificación de Google, número de seguidores ni fotos reales de clientes. Para comida a domicilio, la confianza en la calidad es la objeción número 1.
- **Corrección:** conseguir activos reales (CRO: "lista de deseos de persuasión"):
  1. La calificación y el número de reseñas de Google Maps de la sede La Estrella, puestos en `.hero-proof` debajo del CTA (p. ej. `★ 4,8 · 230 reseñas en Google`, **solo con el dato real**).
  2. 3 capturas o citas reales de clientes de WhatsApp o Instagram, con permiso, entre "Menú" y "Cómo pedir".
  3. Fotos reales de los productos en las tarjetas de `CategoryGrid` (`src/components/CategoryGrid.jsx:82`). Hoy son solo iconos.
- **ICE:** I 9 · C 8 · E 5 → **7,3**

### A4. El enlace compartido no tiene imagen (falta `og:image`)
- **Dónde:** `index.html:10-12`
- **Problema:** este negocio vive de WhatsApp e Instagram. Cuando alguien comparte el enlace, la vista previa sale sin foto y se ve poco confiable. Además, la meta description (`index.html:8`) promete "arepas", que no aparecen en la web, y `claude:search` (`index.html:7`) dice "menú con precios", algo que la web ya no muestra.
- **Corrección:** agregar `og:image` (1200×630, una hamburguesa del render 3D con el logo y "Abierto hasta las 2:00 AM"), `og:url`, `twitter:card`. Corregir la descripción: `Hamburguesas, perros, salchipapas y patacones a domicilio en Manizales y Villa María, hasta las 2:00 AM (4:00 AM fines de semana). Pide por WhatsApp al 311 756 3277.`
- **ICE:** I 7 · C 8 · E 10 → **8,3**

### A5. No se sabe cuánto tarda el pedido
- **Dónde:** `WAIT_MINUTES = 55` existe en `src/sedes.js:6` pero **no se usa en ningún lado**. El CTA final dice "en minutos va en camino" (`src/App.jsx:217`), que es vago.
- **Problema:** es la objeción de tiempo ("¿cuánto me va a tocar esperar?"). Un número concreto da más confianza que "en minutos".
- **Corrección:** confirmarle a Diego si 55 min es el tiempo real promedio. Si lo es, mostrar `Entrega aprox. 55 min` en el paso 3 (`src/App.jsx:35`) y en el CTA final. Si no lo es, borrar la constante.
- **ICE:** I 6 · C 6 · E 10 → **7,3**

---

## Impacto MEDIO

### M1. Instagram compite con el CTA principal en el hero
- **Dónde:** `src/App.jsx:80-82`
- **Problema:** es la única salida secundaria en la zona más valiosa, y se lleva al visitante a otra app donde se distrae.
- **Corrección:** quitarlo del hero (ya está en el pie y en la pregunta de promociones). En su lugar, poner la línea de estado "abierto ahora" (A2) o la prueba social (A3).

### M2. El paso "escribe tus datos" está desconectado del momento del pedido
- **Dónde:** la plantilla para copiar está en `src/components/FastDelivery.jsx:127`, enterrada en `#pedir`.
- **Problema:** el cliente envía el carrito y luego tiene que recordar qué escribir (Nielsen 6: reconocer en vez de recordar). El valor del domicilio solo se conoce después.
- **Corrección:** junto al CTA del hero, un botón secundario discreto `Copiar mis datos de entrega` que copie `DELIVERY_TEMPLATE` antes de abrir el catálogo. En el paso 2, el texto `Al enviar el carrito, pega la plantilla en el chat`.

### M3. El embudo no está medido más allá del clic
- **Dónde:** `src/analytics.js`. Solo se registran los clics en WhatsApp e Instagram y la copia de la plantilla.
- **Problema:** no se sabe si el 3D ayuda o distrae, qué preguntas frecuentes se abren (son las objeciones reales) ni hasta dónde baja la gente. Además, el clic del pie de página va al chat (`src/App.jsx:226`) pero se cuenta como `whatsapp_order_click`, igual que los del catálogo.
- **Corrección:** agregar `track('model_switch', {model})` en `src/App.jsx:93`, `track('faq_open', {q})` en el `onToggle` de `<details>` (`src/App.jsx:199`) y separar `location: 'footer_chat'`. Con 2 semanas de datos, las preguntas frecuentes más abiertas dicen qué objeciones subir al hero.
- **Además (investigación barata):** preguntarle a cada cliente por WhatsApp `¿Qué casi te hace no pedir?` y anotar las respuestas. Eso convierte esta revisión en una basada en datos.

### M4. El CTA del nav no es una acción
- **Dónde:** `src/components/Nav.jsx:42`, que dice `Catálogo`.
- **Corrección:** `Pedir ahora` (verbo + objeto, igual que en el menú móvil, `Nav.jsx:52`).

### M5. Los precios del domicilio están duplicados a mano
- **Dónde:** la pregunta frecuente `src/App.jsx:41` repite $7.000, $8.000 y $10.000 en texto, en vez de leer `DELIVERY_RATES` (`src/delivery.js`).
- **Problema:** cuando cambie la tarifa, la tabla y la pregunta van a decir cosas distintas, y eso rompe la confianza.
- **Corrección:** construir la respuesta con `DELIVERY_RATES.map(...)` y `money()`.

### M6. "Domicilio desde $7.000" está escondido
- **Dónde:** solo aparece en el paso 3 (`src/App.jsx:35`) y en la tabla.
- **Problema:** la objeción de precio ("¿cuánto me cobran por traerlo?") aparece apenas se decide pedir.
- **Corrección:** en el hero, una línea junto al CTA: `Domicilio desde $7.000 · Efectivo, Nequi, Llave o DaviPlata`.

---

## Impacto BAJO

- **B1.** `stage-hint` (`src/App.jsx:98`) dice "Desliza de lado", pero en escritorio se arrastra con el ratón. Mejor `Arrastra o desliza para girarla`.
- **B2.** La sede Chipre "No disponible" (`src/sedes.js`) ocupa media fila y no sirve para pedir. Mejor ocultarla o mostrarla en una línea pequeña.
- **B3.** El componente `Ph` (`src/App.jsx:30`) y la clase `.ph` ya no se usan. Se pueden borrar.
- **B4.** Google Fonts bloquea el render (`index.html:15`). Se puede autoalojar Poppins o usar `media="print" onload` para mejorar el primer pintado en móvil con datos.
- **B5.** El hero usa 3 frases distintas para la misma acción ("Pide en el catálogo", "Abrir catálogo y pedir", "Pedir en el catálogo"). Conviene unificar en una (Nielsen 4).
- **B6.** El `theme-color` (`index.html:13`) es negro puro. Si se usa el naranja de la marca, la barra del navegador en Android se ve más "de marca".

---

## Tabla de objeciones y contraobjeciones (borrador, para validar con clientes)

| Objeción | Pregunta del visitante | Contraobjeción y dónde ponerla |
|---|---|---|
| Timing | "¿A esta hora hay algo abierto?" | Estado "Abierto ahora, hasta las 2:00 AM" en el hero (A1, A2) |
| Confianza (calidad) | "¿Será bueno?" | Reseñas reales de Google y fotos reales (A3) |
| Confianza (estafa) | "¿Este número es el real?" | "Nuestro único número es el 311 756 3277", hoy enterrado en la pregunta frecuente (`App.jsx:40`). Subirlo al pie del CTA |
| Precio | "¿Cuánto me cobran el domicilio?" | "Domicilio desde $7.000" junto al CTA (M6) |
| Tiempo | "¿Cuánto me toca esperar?" | "Entrega aprox. 55 min" si es real (A5) |
| Esfuerzo | "¿Cómo pido por WhatsApp?" | Plantilla copiable junto al CTA (M2) |

## Orden sugerido

1. A4 y A1 (texto y metadatos, una hora).
2. A2 (estado abierto o cerrado, con prueba).
3. M3 (medir) y conseguir los datos de A3 (reseñas y fotos reales).
4. Probar el titular A/B (A1) con 2 semanas completas de tráfico, de lunes a domingo, antes de decidir.

---

## Estado (20-dic-2026, rama `claude/mejoras-ux-cro`)

**Aplicado:** A1 (pastilla con el horario y titular "Manizales ya se durmió. Nosotros, no."), A2 (`src/hours.js` + `OpenStatus`, con 10 pruebas en `src/hours.test.js`, se corren con `npm test`), A4 parcial (meta description, og:title/description, og:locale y twitter:card corregidos), M1, M3, M4, M5, M6, B1, B3 y B5.

**Pendiente (requiere datos del negocio):** A3 (reseñas y fotos reales), A4 `og:image` (necesita la URL pública definitiva y una imagen de 1200×630), A5 (confirmar si los 55 min de `WAIT_MINUTES` son reales), la hora de apertura de sábado y domingo (se asumió 6:00 PM), M2, B2, B4 y B6.
