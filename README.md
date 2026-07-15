# Cappelletti — Web de pedidos

Web estática premium y mobile-first para Cappelletti Cucina Italiana.

## Funciones
- Menú por categorías y buscador.
- Carrito persistente en el navegador.
- Delivery o retiro.
- Indicaciones por plato.
- Upselling con entradas.
- Checkout y orden organizada por WhatsApp.
- Estado abierto/cerrado según horario.
- PWA instalable y funcionamiento básico offline.

## Publicación
Sube toda la carpeta a Netlify, Vercel, GitHub Pages o cualquier hosting estático. El archivo inicial es `index.html`.

## Editar datos
- Menú, precios, WhatsApp y horario: `config.js`.
- Textos y enlaces generales: `index.html`.
- Colores y diseño: primeras variables de `styles.css`.

## Datos configurados
- WhatsApp: +58 414-702-3835
- Dirección: Av. Carabobo, San Cristóbal
- Horario: lunes a domingo, 11:30 AM a 11:00 PM
- Moneda: USD

La tarifa de delivery se deja por confirmar en WhatsApp porque no fue suministrada.

## Actualización visual premium
Esta versión incorpora fotografías gastronómicas optimizadas en WebP para el hero, la galería editorial, las tarjetas del menú, el carrito y la recomendación de la casa. Las imágenes nuevas están dentro de `assets/` y el service worker usa la caché `cappelletti-v2-premium-images`.
