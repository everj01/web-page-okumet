# okd-web

Web pública de **Okumet Document**, el sistema de gestión documental para estudios de
abogados. Es una landing estática construida con Astro y Tailwind v4; el producto en sí
vive en `../okd-frontend` (panel React) y `../okd-backend` (API Laravel).

## Comandos

```bash
npm install
npm run dev      # servidor de desarrollo en http://localhost:4321
npm run build    # astro check + build estático en dist/
npm run preview  # sirve dist/
```

## Cómo está organizado

```
src/
  content/okd.ts      Todo el texto de la página, en un solo módulo tipado
  styles/global.css   Tokens de color, tipografía, ritmo y utilidades propias
  layouts/Base.astro  <head>, fuentes y el observador de aparición al hacer scroll
  components/         Una sección por componente (+ Marca, Boton, RotuloSeccion)
  pages/index.astro   Solo compone las secciones en orden
```

El contenido no se escribe dentro de los componentes: vive en `src/content/okd.ts`, que
es también donde se documenta de dónde sale cada dato. Está tomado de
`okd-frontend/doc/PROYECTO.md` y de los modelos y servicios del backend (`Expediente`,
`Documento`, `DocumentoExtraccion`, `Consulta`, `Evento`, `Rol`, `AsistenteIa`). No hay
precios, métricas ni clientes: el proyecto todavía no define planes ni límites de uso.

## Identidad visual

Los tokens continúan la identidad del panel (`okd-frontend/src/index.css`): azul tinta
para las superficies de peso, ámbar como único acento y una base de papel cálida. La web
añade dos tintas más profundas para las secciones oscuras y una serif de display
(Newsreader) que la aplicación no necesita. Inter y Newsreader se sirven desde el propio
dominio vía `@fontsource-variable`, sin peticiones a terceros.

La página está foliada como un documento: cada sección lleva índice y rótulo sobre una
línea de pauta, y la composición alterna bloques de papel y de tinta en lugar de repetir
tarjetas.

## Enlaces a la aplicación

Los botones apuntan a `/app` y `/app/registro`. Ajusta esas rutas en
`src/content/okd.ts` según dónde quede desplegado el panel.
