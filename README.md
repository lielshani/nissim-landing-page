# ניסים בן רצון — שמאי מקרקעין

Landing page for a real estate appraiser, built with React + Vite and deployed via Cloudflare Pages.

## How to update content

All site content lives in **`config.json`** at the project root.
Edit it directly on GitHub (or locally) and push to `main` — the site will rebuild and deploy automatically.

### What you can change in `config.json`

| Field | What it controls |
|---|---|
| `name` | Name displayed everywhere |
| `title` | Professional title |
| `phone` | Phone number (hero + contact section) |
| `email` | Email address |
| `address` | Physical address |
| `licenseNumber` | License number shown in the about card |
| `heroHeading` | Main heading on the landing hero |
| `heroText` | Paragraph below the hero heading |
| `ctaText` | Call-to-action button text |
| `aboutHeading` / `aboutText` | About section content |
| `services` | Array of services (icon, title, description) |
| `contactHeading` / `contactText` | Contact section content |
| `formLabels` | Form field labels |
| `navLinks` | Navigation link text |
| `footerText` | Footer copyright text |

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
```

Output goes to `dist/`.

## Deployment (Cloudflare Pages)

1. Push this repo to GitHub
2. Go to [Cloudflare Pages](https://dash.cloudflare.com/) → Create a project → Connect to GitHub
3. Set:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Done — every push to `main` triggers a new deployment
