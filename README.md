# CV · Pedro Guia

CV web de Pedro Guia en español e inglés, con botón para descargarlo en PDF.

Es un sitio estático sin dependencias ni proceso de compilación:

- `index.html`: página y barra con los botones ES, EN y Descargar PDF.
- `styles.css`: diseño estilo Harvard para pantalla, móvil e impresión en A4.
- `js/i18n.js`: todos los textos del CV en los dos idiomas. Edita aquí para actualizarlo.
- `js/app.js`: arma el CV con los textos del idioma elegido.

## Verlo en local

Los módulos de JavaScript no cargan si abres `index.html` con doble clic. Sírvelo con cualquier servidor estático:

```bash
npx serve .
```

## Idioma

El CV abre en español. Para enlazar la versión en inglés usa `?lang=en`. El último idioma elegido se recuerda en ese navegador.

## Publicación

Vercel publica el sitio cada vez que se sube un cambio a `main`.
