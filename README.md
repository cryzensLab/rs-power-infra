# RS Power and Infra — Website

A static site: `index.html` (Home); four solar pages under the **Solar** dropdown, `solar.html` (Corporates & Industries, the main focus), `solar-residential.html`, `solar-water-pump.html` and `solar-rural.html`; `control-panels.html` (Electrical Control Panels, 25+ years, its own menu item after Solar); `building-automation.html` (the second service); `about.html` and `contact.html`. The Solar dropdown and the "explore other solar services" rows are the same on every page; to add or rename a solar page, update the dropdown in each page's header. `electrical.html` only redirects old links to `solar.html`. RSPI offers solar (main), electrical control panels and building automation. It uses plain HTML, CSS and JavaScript, with no build step.

## Run locally
Open `index.html` in a browser, or serve the folder (recommended):

```bash
npx http-server -p 5500 -c-1
```

## Things to update

| What | Where |
|---|---|
| **WhatsApp number** | `js/main.js` → `CONFIG.whatsappNumber` (currently `"918670157597"`). Each service page sets a contextual `data-whatsapp` message. |
| **Logo** | Official artwork is in `assets/logo/`: `logo.png` (header, menu, footer; sits on a white plate so it reads clearly on dark surfaces), `favicon.png`, and `logo-letters/bolt/dot.webp` (the three parts animated by the loading screen). To change it, replace those files, keeping the three loader parts the same size so they stack. |
| **Hero slideshow** (2 videos + 2 images) | `index.html` → the `.hero__slide` `<video>` and `<img>` tags at the top. Compress 4K videos to 1080p MP4 (<10 MB) before publishing. To add or remove a slide, also update `.hero__dots` and `.hero__tagline` spans. |
| **Subsidy figure** | The PM Surya Ghar "up to ₹78,000" line is in the "Also for homes" band on `solar.html` and in the FAQ on `contact.html`. Check it against pmsuryaghar.gov.in. |
| **Solar content** | `solar.html`: benefits for industries, what we build, Waaree products, how it works, and a short "also for homes" band. Home gives a one-screen overview of both services. The "40% accelerated depreciation" and "3–5 year payback" claims (Home, Solar, FAQ) are typical figures; keep the footnote. |
| **Building automation demo** | `building-automation.html` → the `.phone` mockup. Tiles are plain buttons with `data-watts`; the live count and kW are worked out in `initBADemo()` in `js/main.js`. |
| **Product images** | Module, inverter, solar kit and energy storage use official Waaree images from waaree.com (`assets/images/products/`). |
| **Team** | `about.html` → the four `.team-card` blocks under "Our team": replace the name and role, and swap the silhouette for `<img src="assets/team/name.jpg" alt="Full name" loading="lazy" />` (photos go in `assets/team/`, about 800 × 1000px). Duplicate or delete cards as needed. |
| **Social share image** | `og:image` tags currently point to relative paths under `assets/images/`; prepend your live `https://` domain before launch so WhatsApp/LinkedIn previews render reliably. |
| **Phone, email, address** | Phone is `+91 8670157597`, email is `rspowerandinfra@gmail.com`. Update office address on `contact.html` (`Your office address here`) when ready. |
| **Google Map** | `contact.html` → iframe `src`: replace `q=India&z=5` with your address. |
| **Social links** | Footer `.socials` links (currently `#`). |

The contact form has no backend yet. It validates fields, shows a clear summary, and offers direct **Send on WhatsApp** and **Send via Email (`rspowerandinfra@gmail.com`)** buttons without prematurely clearing input. To receive enquiries automatically by email, connect a service like Formspree.

After editing CSS or JS on a live server, bump `?v=` in the `<link>` and `<script>` tags (currently `style.css?v=66` and `main.js?v=67`) so visitors get the new version.
