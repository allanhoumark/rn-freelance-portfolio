# rn-freelance-portfolio

Freelance React Native Developer — Your Name

I build high-quality React Native apps — fast, maintainable, and scalable.

## Tech
- React 18, React Router v7 (data APIs)
- TypeScript (strict)
- Vite
- Tailwind CSS
- ESLint + Prettier
- Vitest + Testing Library
- Cloudflare Pages (static hosting) — mailto contact by default

## Getting started

Prerequisites: Node 18+.

Install dependencies and run dev server:

```sh
npm install
npm run dev
```

Build and preview:

```sh
npm run build
npm run preview
```

Lint, typecheck, and tests:

```sh
npm run lint
npm run typecheck
npm run test
```

## Project structure
- `src/app/routes` — routes (lazy loaded)
- `src/app/components` — UI components
- `src/app/lib` — mock data and helpers
- `src/app/styles` — global Tailwind styles
- `public/` — static assets
- `functions/` — add Cloudflare Pages Functions when enabling form mode

## Contact options
Default uses a prominent Email button (mailto). Update your email in:
- `src/app/components/ContactForm.tsx`
- Or set a `mailto:` link in `src/app/routes/index.tsx`/`contact.tsx`

Danish microcopy is included: “Det skal være en lille måde at kontakte mig, enten via en lille formular eller bare med e-mail.”

### Switch to form mode (optional)
1) Create `functions/api/contact.ts` (see stub in this README below).
2) Change `<ContactForm mode="mailto" ... />` to `<ContactForm mode="form" />`.
3) Configure email provider credentials as environment variables in Cloudflare Pages.

Example Cloudflare Pages Function (MailChannels):

```ts
// functions/api/contact.ts
export const onRequestPost: PagesFunction = async (context) => {
  const data = await context.request.json();
  const { name, email, message } = data ?? {};
  if (!name || !email || !message) return new Response('Bad Request', { status: 400 });
  const to = context.env.CONTACT_TO as string; // set in Cloudflare Pages env vars
  const subject = `New inquiry from ${name}`;
  const body = `From: ${name} <${email}>\n\n${message}`;
  const mail = await fetch('https://api.mailchannels.net/tx/v1/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: to }] }],
      from: { email: 'noreply@yourdomain.com', name: 'Portfolio Contact' },
      subject,
      content: [{ type: 'text/plain', value: body }],
    })
  });
  return new Response(JSON.stringify({ ok: mail.ok }), { status: mail.ok ? 200 : 500 });
};
```

Environment variables in Cloudflare Pages (Project Settings → Environment Variables):
- CONTACT_TO: your destination email (required)
- CONTACT_FROM: from email like noreply@yourdomain.com (optional)
- RATE_LIMIT: KV binding named RATE_LIMIT (optional). Bind a KV namespace if you want basic rate limiting.

## Cloudflare Pages deployment
- Build command: `npm run build`
- Output directory: `dist`
- Set project name e.g. `rn-freelance-portfolio`
- Enable auto-deploys on push to `main`
- If using form mode, add environment variables:
  - `CONTACT_TO` — destination email address

## SEO
- Meta tags in `index.html`
- `public/robots.txt` and `public/sitemap.xml`

## Notes
- Replace placeholders:
  - Your Name
  - [REPLACE_WITH_YOUR_EMAIL]
  - [REPLACE_WITH_LINKS]
- Lighthouse target: 90+ across categories. Use Cloudflare Pages for good CWV.

---

MIT License