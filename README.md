# FitZone Gym · Landing Page

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-activo-brightgreen?logo=github)](https://julianduarte04-maker.github.io/pagina-landing-page-/)

Landing page para **FitZone Gym**, un gimnasio con clases presenciales y cursos de entrenamiento, pensada para profesionales con poco tiempo. Proyecto de la Unidad 3 de la electiva *Landing Pages: Desarrollo web acelerado con Google AI Studio y Gemini* · Tecnología en Programación de Sistemas Informáticos · UPTC (FESAD) · 2026.

🔗 **Sitio publicado:** https://julianduarte04-maker.github.io/pagina-landing-page-/

![Captura de la landing page de FitZone Gym](docs/captura-landing.png)

## Secciones

1. Header con navegación y CTA
2. Hero con propuesta de valor
3. Beneficios
4. Testimonios (carrusel accesible, 3 testimonios)
5. Clases y Cursos
6. Preguntas frecuentes (FAQ accordion)
7. Registro: pase de cortesía con barra de cupos y formulario
8. Footer con contacto y aviso legal

## Tecnologías

- HTML5 semántico (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`)
- CSS3 puro: custom properties, Flexbox, Grid y diseño responsive (375, 768 y 1280 px)
- JavaScript ES6+ sin frameworks
- Google Fonts: Outfit y Plus Jakarta Sans
- Google AI Studio / Gemini como asistente de desarrollo
- Formspree (envío del formulario) y GitHub Pages (publicación)

## Metodología de desarrollo asistido por IA (5 fases)

1. **Planificación:** buyer persona, secciones, paleta y tipografías.
2. **Copywriting y HTML:** titulares, beneficios, CTA y estructura HTML5 semántica.
3. **Estilos CSS:** sistema de variables, diseño responsive y modo oscuro.
4. **Interactividad con JavaScript:** validación, animaciones, persistencia y envío real.
5. **Publicación y refinamiento:** GitHub Pages, auditoría del código generado y cuatro componentes.

## Componentes (snippets)

| Componente | Clase contenedora | Archivo |
|---|---|---|
| Carrusel de testimonios | `lp-fitzone-carousel` | `snippets.js` |
| FAQ accordion | `lp-fitzone-faq` | `snippets.js` |
| Barra de cupos | `lp-fitzone-cupos` | `snippets.js` |
| Volver arriba con progreso | `lp-fitzone-top` | `snippets.js` |

Cada componente se encapsula en una IIFE con `'use strict'` y sus clases siguen el formato `lp-fitzone-[componente]-[elemento]`.

## Persistencia de datos

- Borrador del formulario en `localStorage` con el prefijo `lp_fitzone_` (autoguardado y restauración).
- Usuario ya convertido: mensaje de agradecimiento en lugar del formulario.
- Datos efímeros de la visita en `sessionStorage`.
- Envío a Formspree con `fetch` (POST) y limpieza del borrador tras un envío exitoso.

## Estructura del proyecto

```
├── index.html
├── styles.css      # sistema de diseño (custom properties en :root)
├── script.js       # tema, validación, persistencia y envío
├── snippets.js     # 4 componentes, una IIFE cada uno
└── assets/images/
```

## Personalización

- **Colores, fuentes y espaciado:** edita las custom properties del selector `:root` en `styles.css`.
- **Endpoint del formulario:** reemplaza el identificador de Formspree en `script.js`.
- **Cupos del pase de cortesía:** cambia `data-total` y `data-taken` en el `<aside data-lp-cupos>` de `index.html`.
- **Datos de contacto:** edita el bloque `<address>` del footer.

## Créditos

- Autor: **Julián Ricardo Duarte Oliveros**
- Docente: Ing. Jorge Leonardo Barajas
- Código generado y refinado con Google AI Studio (Gemini), auditado y ajustado manualmente.
