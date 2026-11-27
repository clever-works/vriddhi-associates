# Vriddhi Associates — Website

A static, animated, accessible website for **Vriddhi Associates** (Real Estate | Branding & Marketing | Business Solutions), built with **Next.js 14 (App Router)**, **Tailwind CSS**, and **Framer Motion**.

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Build the static site

```bash
npm run build
```

This project is configured for static export (`output: "export"`). The static site is generated into `out/` — upload that folder to any static host (Netlify, Vercel, GitHub Pages, hostinger, etc).

> Building requires internet access on first run so Next.js can fetch the Google Fonts (Plus Jakarta Sans, Inter) used in `app/layout.tsx`.

## Project structure

Every part of the page has its own folder under `components/`. Inside each
folder, the file with the folder's name is the section itself, and the other
files are the smaller pieces it is built from.

```
app/
  layout.tsx              Fonts, SEO metadata, wraps every page
  page.tsx                The home page: lists the sections in order
  globals.css             Shared styles (buttons, cards, form fields)

components/
  navbar/
    navbar.tsx              Top menu bar
    desktop-links.tsx       Menu links on large screens
    menu-button.tsx         Animated menu button on phones
    mobile-menu.tsx         Drop-down menu on phones
  hero/
    hero.tsx                First screen (puts the pieces together)
    hero-background.tsx     Grid and glows behind the hero
    hero-intro.tsx          "Welcome to Vriddhi Associates" text and buttons
    hero-photo.tsx          Welcome photo, frame, badge and quote card
    scroll-cue.tsx          "Scroll down" hint
  about/
    about.tsx               About section
    about-card.tsx          One white card (Vision / Mission / Core values)
    core-values.tsx         Core values pills
  services/
    services.tsx            Our Services section
    service-card.tsx        One service card (photo, title, list)
    service-icons.tsx       Icon for each service
  testimonials/
    testimonials.tsx        Scrolling strip of client quotes
    testimonial-card.tsx    One quote card
    star-rating.tsx         Five gold stars
  why-choose-us/
    why-choose-us.tsx       Why choose us section
    reason-card.tsx         One reason with a gold tick
  industries/
    industries.tsx          Who We Serve section
    audience-chip.tsx       One label (e.g. "NRIs")
  cta-banner/
    cta-banner.tsx          "Contact Us Today" banner
  contact/
    contact.tsx             Contact section
    contact-details.tsx     Phone, email, website, Facebook list
    contact-form.tsx        Enquiry form (Netlify Forms)
    form-field.tsx          A label + input pair used by the form
    form-success.tsx        "Message sent" card
  footer/
    footer.tsx              Footer
    facebook-link.tsx       Facebook icon button
    developer-credit.tsx    "Developed by Clever Works"
  floating-contact/
    floating-contact.tsx    Bottom-right buttons (puts them together)
    back-to-top-button.tsx
    whatsapp-button.tsx
    call-button.tsx
  shared/                 Used by several sections
    section-heading.tsx     Gold label + big title + text
    check-icon.tsx          Tick mark icon
    scroll-progress.tsx     Gold reading-progress bar at the top
    motion-provider.tsx     Turns animation off for reduced-motion users
  seo/
    json-ld.tsx             Structured data for Google

data/                     All the text lists, so you can edit words without touching layout
  services.ts             Service cards: text and photo
  testimonials.ts         Client quotes
  about.ts                Vision, mission, core values
  why-choose-us.ts        Reasons list
  audiences.ts            Who We Serve list
  navigation.ts           Menu links

lib/
  site.ts                 Phone numbers, emails, WhatsApp, Facebook (edit here)
  motion.ts               Shared animation settings

public/
  welcome.jpg             Hero photo
  services/               One photo per service card
```

**Common edits:** contact details in `lib/site.ts`; any wording or list in `data/`; layout or design in the matching folder under `components/`.

## What's inside

- **Hero** — welcome heading and intro with the welcome photo, staggered reveal and gentle scroll parallax.
- **About** — company story, vision, mission, and core values.
- **Services** — four cards (Property Solutions, Branding & Marketing, MSME Consulting, Multi-Level Parking), each with a photo and its full sub-service list.
- **Testimonials** — an animated marquee of client quotes with star ratings, for social proof.
- **Why Choose Us** — animated checklist grid.
- **Industries We Support** — an animated chip cloud.
- **Contact** — an accessible form (Name, Mobile, Email, Service Required, Message), wired to Netlify Forms.
- **Floating contact widget** — a persistent WhatsApp + Call button in the corner, plus a "back to top" button that appears once you've scrolled.

## SEO

- Full metadata in `app/layout.tsx`: title template, meta description, keywords, canonical URL, Open Graph tags, and a Twitter card image.
- `app/sitemap.ts` and `app/robots.ts` generate a real `sitemap.xml` and `robots.txt` at build time (both work with static export).
- `components/seo/json-ld.tsx` injects `ProfessionalService` structured data (schema.org) so Google can show rich results — services offered, location, and contact info.
- Generated icons in `public/`: `favicon.ico`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, and `og-image.jpg` (1200×630 social share card), all derived from your logo.

**Before going live**, update the placeholder domain `https://www.vriddhiassociates.com` in `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`, and `components/seo/json-ld.tsx` to your real domain.

## Accessibility

- Skip-to-content link, semantic landmarks (`header`, `nav`, `main`, `footer`).
- Visible keyboard focus rings on every interactive element.
- `prefers-reduced-motion` respected globally.
- Form fields have associated `<label>`s.
- Navy/gold/cream palette meets WCAG AA contrast for body text.

## Design tokens

| Role | Value |
|---|---|
| Background (dark) | `#14213D` navy |
| Background (light) | `#FAFAF7` cream |
| Accent | `#C9A227` gold |
| Muted text | `#5B6472` slate |
| Display type | Plus Jakarta Sans |
| Body type | Inter |

## Before going live

- Replace the placeholder phone number `+91 XXXXX XXXXX` in `components/contact.tsx` and `components/footer.tsx` with the real number.
- Deploy to Netlify — the contact form is already wired for **Netlify Forms** (see below), no extra account or API key needed.
- The logo lives at `public/logo.png`. Swap in a transparent-background version if you have one, for cleaner placement on the dark footer.

## Contact form (Netlify Forms)

The form in `components/contact.tsx` is pre-configured for Netlify Forms:

- `data-netlify="true"` on the `<form>` tells Netlify's build bot to register it
- a hidden `form-name` input matches the form's `name="contact"`
- a hidden honeypot field (`bot-field`) filters out basic spam bots
- on submit, the form POSTs to `/` and shows a success or error state without a page reload

**Setup — nothing to configure ahead of time:**

1. Push this project to GitHub/GitLab/Bitbucket (or drag-and-drop the `out/` folder) and connect it as a new site on [netlify.com](https://app.netlify.com).
2. Build command: `npm run build`. Publish directory: `out`.
3. Deploy. Netlify scans the built HTML during deploy and automatically detects the `contact` form — no dashboard setup required.
4. Submit a test message from the live site. It'll show up under **Site configuration → Forms** in your Netlify dashboard.
5. To get an email each time someone submits: in the dashboard go to **Forms → Form notifications → Add notification → Email notification**, and enter the address that should receive them (e.g. `info@vriddhiassociates.com`).

Free tier: 100 submissions/month per site, no separate sign-up beyond your Netlify account.

If you ever move hosting off Netlify, swap the `handleSubmit` function for a Formspree or EmailJS endpoint — same `fetch` pattern, different URL.
