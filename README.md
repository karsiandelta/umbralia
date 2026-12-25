# Umbralia

Juego de fantasía para andar por la calle: colecciona cartas resolviendo su acertijo o puzle, gira santuarios, abre sobres andando y cierra grietas en combate.

- `world.js`, `map.js`: mapa 3D (calles y edificios sacados de las teselas de OpenStreetMap y repintados).
- `game.js`: partida, criaturas, santuarios, objetos, sobres y GPS.
- `enigmas.js`, `raid.js`, `menu.js`: acertijos y puzles de las cartas, combates y pantallas.
- `adventure.js`: evento del día, rastros, manadas, reto semanal, maestría, colecciones, primeros pasos, torre y expediciones.
- `tasks.js`: encargos, sellos semanales y evoluciones.
- `cards.js`, `creatures.js`: datos de las 42 cartas (36 criaturas y 6 formas despiertas) y enigmas.
- `art/`: ilustraciones (`{n}.webp`) y recortes (`s{n}.webp`), generados con `tools/make.py`. `cardart.js`: la carta. `icons.js`: iconos.
- `ui.css`: colores y piezas de la interfaz. `cartas.html` y `estilo.html`: galería de cartas y guía de estilo.
- `fonts/`: Cinzel y Nunito (licencia libre SIL OFL, incluida).

Mapa: © colaboradores de OpenStreetMap.

## Publicar en GitHub Pages
Settings → Pages → Deploy from a branch → main, carpeta / (root).

## Privacidad
La foto se procesa en el móvil y no se envía. Solo se guarda el recorte de la cara en el navegador. El juego no envía tu posición a ningún servidor propio; en el móvil solo se apunta qué santuarios has girado. Para dibujar el mapa se piden a OpenStreetMap las imágenes de la zona.

## Actualizaciones
Cada cambio subido a la rama main se publica solo. El juego abierto lo detecta y se recarga.
