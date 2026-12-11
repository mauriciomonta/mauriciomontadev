# mauriciomonta.dev

Sitio personal de Mauricio Monta — software a medida y automatizaciones.

Sitio estático (un solo `index.html`, sin build). En Vercel: Framework preset **Other**, sin build command, output directory `./`.

## Formulario de contacto

El cuestionario envía `POST /api/contact` (función en `api/contact.js`, usa Resend).
Configurar en Vercel → Settings → Environment Variables:

- `RESEND_API_KEY`
- `CONTACT_TO` — casilla que recibe las consultas
- `CONTACT_FROM` — remitente verificado en Resend, ej. `Web <web@mauriciomonta.dev>`

Sin esas variables la función responde 503 y el sitio abre el correo del visitante con la consulta armada.
