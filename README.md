# mauriciomonta.dev

Sitio de Mauricio Monta — IT y automatización de procesos para empresas.

**Stack:** Astro 7 (salida estática) · TypeScript · Lenis (smooth scroll) · Inter Variable (self-hosted) · Vercel Functions para el formulario.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check + build a dist/
```

## Estructura

```
src/
  pages/index.astro        página: arma las secciones en orden
  layouts/Base.astro       <head>, SEO, datos estructurados, scripts globales
  components/              una sección por archivo
    Nav · Hero · About · Services · AutomationFlow · Process · Contact
  data/site.ts             todos los textos y listas (servicios, pasos, opciones)
  lib/inquiry.ts           tipo y validación de la consulta (compartido con la API)
  scripts/                 smooth-scroll, reveal (entrada/salida), contact (cuestionario)
  styles/global.css        tokens, tipografía, botones, animaciones base
api/contact.ts             función de Vercel: recibe la consulta y la envía por email
public/                    favicon, robots.txt
```

Para cambiar textos, editar `src/data/site.ts`.

## Formulario de contacto

El cuestionario envía `POST /api/contact` (Resend). Variables de entorno en Vercel:

- `RESEND_API_KEY`
- `CONTACT_TO` — casilla que recibe las consultas
- `CONTACT_FROM` — remitente verificado en Resend, ej. `Web <web@mauriciomonta.dev>`

Sin esas variables la función responde 503 y el sitio abre el correo del visitante con la consulta armada.
