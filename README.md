# nitrostudio.ar

Landing de una sola página de NitroStudio. Next.js 15 + TypeScript + Tailwind 4, exportada como sitio estático (`out/`).

## Uso

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # genera out/
```

## Editar contenido

Todo el texto con datos (servicios, ofertas de diciembre, trabajos, mail, IG) está en `lib/site.ts`.
La imagen de Nitrito es `public/nitrito.webp`.

## WhatsApp

El número se carga con la variable `NEXT_PUBLIC_WHATSAPP_NUMBER` (formato internacional sin `+`, ej. `5493487123456`).
Si está vacía, no aparece ningún botón de WhatsApp y los "Lo quiero" abren un mail.
Ver `.env.example`. En Netlify/Vercel se carga en las variables de entorno del sitio y se vuelve a deployar.

## Deploy

- **Vercel:** importar el repo; detecta Next.js solo.
- **Netlify:** build command `npm run build`, publish directory `out`.
