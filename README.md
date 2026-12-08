# Promptis

Marketing site for Promptis, rebuilt with Next.js.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact form

The inquiry form validates in the browser and again on `POST /api/contact`. It does not pretend to send email.

Delivery uses [Resend](https://resend.com). Copy `.env.example` to `.env.local`:

- `RESEND_API_KEY` — API key from Resend
- `CONTACT_FROM_EMAIL` — a sender on a domain you have verified in Resend, for example `Promptis <contact@promptis.ma>`
- `CONTACT_TO_EMAIL` — where inquiries should arrive. Defaults to `contact@promptis.ma` if omitted

Until those values are set, the form tells the visitor to email `contact@promptis.ma` directly.

To use another provider, replace the Resend request in `app/api/contact/route.ts`. Keep the same success and error responses so the form states stay accurate.

## Content

Editable copy lives in `lib/data/`:

- `site.ts` — name, contact details, navigation, social links
- `services.ts` — service pages
- `projects.ts` — portfolio references, categories, images, case-study fields
- `solutions.ts`, `faq.ts`, `home.ts`

Project images: set `image` to a file in `public/` (for example `/projects/lava-studio.jpg`) and add `{ src, alt }` entries to `gallery`. Until then, the site shows designed placeholder compositions. Do not add results or testimonials that have not been confirmed.

Social profiles render only when a real URL is added to `socialLinks` in `lib/data/site.ts`.
