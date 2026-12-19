# Doctor Doom · Nexora

Una experiencia web de Alejo Silva inspirada en *Avengers: Doomsday*. Al bajar por la página, siete placas se ensamblan sobre el rostro de Víctor von Doom. Al subir, la máscara vuelve a separarse.

![Máscara de acero con ojos verdes y capucha](frontal.webp)

## Cómo probarla

Abrí `index.html` en el navegador. Para probarla con un servidor local, ejecutá este comando en la carpeta del proyecto y abrí [localhost:8000](http://localhost:8000).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

- **Máscara**. Usá la rueda del mouse o deslizá el dedo en la pantalla para controlar el armado.
- **Cine**. El desplazamiento avanza o retrocede por la secuencia. Si te detenés, el fotograma queda fijo.
- **Latveria, Armadura y Archivo**. Explorá las escenas y elegí entre Máscara, Coraza y Capa en la galería.
- **Sonido**. Activá el ambiente desde la barra superior. La página empieza en silencio.

## Implementación

El proyecto usa HTML, CSS y JavaScript sin dependencias de ejecución ni etapa de compilación. Las rutas son relativas para que funcione también desde un subdirectorio.

- `index.html` organiza los capítulos y los controles.
- `style.css` define los encuadres, las transiciones, la adaptación a pantallas táctiles y los estilos para movimiento reducido.
- `scroll.js` calcula el avance con `requestAnimationFrame`, compone las placas, dibuja los fotogramas en Canvas y genera el sonido con Web Audio.
- `film/` agrupa los fotogramas en 35 archivos WebP de 4 columnas y 3 filas.

## Créditos

Proyecto personal de fans, sin afiliación oficial con Marvel. Los personajes, las imágenes y los fragmentos audiovisuales pertenecen a sus respectivos titulares. La fuente Bodoni Moda se distribuye con su [licencia SIL Open Font License](OFL.txt).

**Alejo Silva** · [GitHub](https://github.com/alefofsilva)
