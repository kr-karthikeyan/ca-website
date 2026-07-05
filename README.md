# Veritas & Co. — CA Firm Website

A clean, production-ready React website for a Chartered Accountancy firm.

## Sections
- **Navbar** — Fixed, responsive with mobile hamburger menu
- **Hero** — Split layout with headline, stats panel and quote
- **Services** — 4-card grid (Bookkeeping, GST, TDS, Incorporation)
- **About** — Firm story with credential metrics
- **Why Us** — 6 differentiators
- **Contact** — Working contact form with thank-you state
- **Footer** — Clean minimal footer

## Project Structure

```
src/
├── index.js              ← React entry point
├── App.jsx               ← Composes all sections
├── styles/
│   └── global.css        ← Design tokens + utility classes
└── components/
    ├── Navbar.jsx / .module.css
    ├── Hero.jsx   / .module.css
    ├── Services.jsx / .module.css
    ├── About.jsx  / .module.css
    ├── WhyUs.jsx  / .module.css
    ├── Contact.jsx / .module.css
    └── Footer.jsx / .module.css
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start dev server:
   ```bash
   npm start
   ```
   Opens at http://localhost:3000

3. Build for production:
   ```bash
   npm run build
   ```
   Output goes to `/build` — ready to deploy on Netlify, Vercel, etc.

## Customisation Checklist

- [ ] Replace **"Veritas & Co."** with your actual firm name (Navbar, Footer, Hero)
- [ ] Update phone/email in `Contact.jsx`
- [ ] Update city/location if not Bengaluru
- [ ] Connect the contact form — options:
  - **Formspree**: https://formspree.io (free tier, no backend)
  - **EmailJS**: https://www.emailjs.com (send email directly from React)
- [ ] Update stats in `Hero.jsx` (years, clients, etc.)
- [ ] Add real testimonials if needed (new section)

## Design Tokens (src/styles/global.css)

| Token         | Value       | Use              |
|---------------|-------------|------------------|
| `--ink`       | `#0f0f0e`   | Primary text     |
| `--cream`     | `#f7f5f0`   | Background       |
| `--gold`      | `#b8923a`   | Accent / brand   |
| `--forest`    | `#1a3a2e`   | Dark sections    |
| `--font-serif`| Cormorant Garamond | Headings  |
| `--font-sans` | DM Sans     | Body text        |

All colours and fonts can be changed in one place — `global.css`.
