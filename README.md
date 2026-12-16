# VIGÍA

Prevención de riesgos laborales y primeros auxilios: teoría en tutoriales, RCP, emergencias, minijuegos (incluido Mundo VIGÍA, aventura 2D estilo Undertale), tipo test, equipo y ajustes. Página para móvil y PC, publicada con GitHub Pages.

Equipo: Carlos (Diseño), Juan (Programación) y Fernando (Pruebas).

## Estructura del proyecto

El código está separado en muchos archivos pequeños por tema para poder modificar una cosa concreta sin tocar el resto:

- `index.html` — solo la estructura de la página; carga los CSS y JS de abajo.
- `css/` — estilos por tema (base, menú, submenús, mundo, móvil…).
- `js/core/` — navegación, estado, sonidos, teclado y rendimiento.
- `js/secciones/` — teoría, RCP, tipo test, equipo y ajustes, cada uno en su archivo.
- `js/minijuegos/` — cada minijuego en su archivo (RCP osu!, jefe final, esquiva cajas, entrena en la obra…).
- `js/mundo/` — Mundo VIGÍA: `zonas.js` (mapa), `npc.js` (personajes y diálogos), `tareas.js` (misiones) y `mundo.js` (motor).
- `assets/` — imágenes y pixel art.

## Archivos

- `css/base.css`
- `css/core/rendimiento.css`
- `css/submenus.css`
- `css/mundo/mundo.css`
- `css/movil.css`
- `js/core/iconos.js`
- `js/core/datos-secciones.js`
- `js/core/sonidos.js`
- `js/secciones/equipo-info.js`
- `js/secciones/equipo-codigo.js`
- `js/core/estado.js`
- `js/core/menu.js`
- `js/core/navegacion.js`
- `js/secciones/teoria.js`
- `js/secciones/rcp.js`
- `js/secciones/rcp-animaciones.js`
- `js/minijuegos/menu.js`
- `js/secciones/ajustes-muebles.js`
- `js/secciones/ajustes-personaje.js`
- `js/minijuegos/rcp-osu.js`
- `js/secciones/equipo.js`
- `js/secciones/ajustes.js`
- `js/secciones/tutorial-escenas.js`
- `js/secciones/teoria-contenido.js`
- `js/secciones/rcp-contenido.js`
- `js/minijuegos/entrena-en-la-obra.js`
- `js/secciones/test.js`
- `js/minijuegos/esquiva-cajas.js`
- `js/minijuegos/jefe-final.js`
- `js/core/pancarta.js`
- `js/mundo/zonas.js`
- `js/mundo/tareas.js`
- `js/mundo/npc.js`
- `js/mundo/mundo.js`
- `js/core/rendimiento.js`
- `js/core/teclado.js`
- `assets/imagen-01-b89a267935.webp`
- `assets/imagen-02-5845eb22eb.png`
- `assets/imagen-03-db4b65e340.png`
- `assets/imagen-04-53ed677994.png`
- `assets/imagen-05-bd55dcfded.png`
- `assets/imagen-06-e5937ca3db.png`
- `assets/imagen-07-c628d318d5.png`
- `assets/imagen-08-37da56f3ac.png`
- `assets/imagen-09-22a9d26f88.png`
- `assets/imagen-10-83e4638754.png`
- `assets/imagen-11-1a87c6376f.png`
- `assets/imagen-12-12ad58aa97.png`
- `assets/imagen-13-9e259e2dc4.png`
- `assets/imagen-14-23aa2b4f62.jpg`
