# ornithoai.com

Marketing site for **ORNITHOAI Soft Tech Private Limited** — Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript.

## Running locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Structure

```
src/
  app/
    page.tsx                 Home
    services/                All eight practices
    smart-school-erp/        Flagship product
    about/                   Company story, values, capabilities
    contact/                 Enquiry form, contact details, map
      actions.ts             Server action that delivers the form
      ContactForm.tsx        Client form (validation + pending state)
    layout.tsx               Shell, fonts, metadata, Organization schema
    globals.css              Design tokens and brand utilities
    icon.png / apple-icon.png
    sitemap.ts / robots.ts
  components/
    Header.tsx  Footer.tsx   Site chrome
    ui.tsx                   Layout + design primitives
    sections.tsx             PageHero, StatsBar, CtaBand
    Icon.tsx                 Inline SVG icon set (no icon library)
  lib/site.ts                All company copy, services and product data
brand/                       Original brand collateral (not served)
public/logo-bird.png         Logo, cut out of the source JPEG
```

**Content lives in `src/lib/site.ts`.** Services, ERP modules, stats, contact
details and process steps are all defined there — edit that file rather than the
page components to change copy.

## Design system

The layout runs on a **hairline grid**: a fixed-width content column bounded by
two vertical rules that run continuously down the page, with horizontal rules
between sections. `Container` draws the vertical pair, `Section` adds the
background and the rule beneath, and `CellGrid`/`Cell` build strips of cells
divided by the same lines (stats, services, modules).

Both take a `tone` of `"light"` or `"dark"` so the rules pick the right contrast.

Brand tokens are defined in `globals.css` under `@theme` — navy ground, royal
blue and electric cyan from the logo's wing, violet from its body, gold for
calls to action. Fonts are Montserrat (display) and Inter (body).

## Contact form

The form posts to a server action which sends through [Resend](https://resend.com).
Copy `.env.example` to `.env.local` and fill in:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | API key from the Resend dashboard |
| `CONTACT_FROM_EMAIL` | Sender, on a domain verified in Resend |
| `CONTACT_TO_EMAIL` | Where enquiries land (defaults to `info@ornithoai.com`) |

**Until those are set the form will not send.** It deliberately shows visitors a
message pointing them at `info@ornithoai.com` rather than reporting a false
success and dropping the enquiry.

## Before going live

- [ ] Add the Resend credentials above so the contact form delivers
- [ ] Confirm the office address renders correctly on the embedded map
- [ ] Replace the placeholder proof points in `src/lib/site.ts` if the numbers change
- [ ] Add real client logos / testimonials once available
# ornithoai.com
