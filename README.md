# Hospasistance by SJV

Smart hospital assistance platform — connecting patients, staff, and administrators.

## Tech Stack
- React 18 + Vite 5
- React Router DOM v6
- Lucide React (icons)
- CSS Modules (zero runtime CSS-in-JS)
- Deployed on Netlify

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (opens at http://localhost:3000)
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

## Project Structure

```
hospasistance/
├── public/
│   ├── favicon.ico          # Multi-size ICO (16/32/48px)
│   └── placeholder.svg      # Dev placeholder image
├── src/
│   ├── components/
│   │   ├── Navbar/           # Sticky nav + mobile hamburger
│   │   ├── Hero/             # Animated ECG + live stats
│   │   ├── Features/         # 6-card feature grid
│   │   ├── HowItWorks/       # Interactive 4-step flow
│   │   ├── Stats/            # Count-up stat strip
│   │   ├── Testimonials/     # 3 testimonial cards
│   │   ├── Pricing/          # 3-tier pricing cards
│   │   ├── CTA/              # Call-to-action band
│   │   └── Footer/           # Links + brand
│   ├── hooks/
│   │   ├── useScrollReveal.js  # IntersectionObserver reveal
│   │   └── useCountUp.js       # Animated number counter
│   ├── pages/
│   │   ├── Home.jsx            # Landing page
│   │   └── NotFound.jsx        # 404 page
│   ├── styles/
│   │   └── global.css          # Design tokens + utilities
│   ├── App.jsx                 # Router
│   └── main.jsx                # Entry point
├── index.html
├── vite.config.js
├── netlify.toml                # Fixed: SPA redirect + security headers
└── package.json
```

## Netlify Deployment
Push to GitHub, connect repo in Netlify dashboard.
Build command: `npm run build` | Publish directory: `dist`
(Already configured in netlify.toml)
