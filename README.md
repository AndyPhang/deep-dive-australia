# Deep Dive Australia

A dark-mode luxury scuba diving and marine expedition website for **Deep Dive Australia**, showcasing private charters across Australia's Great Barrier Reef, the Coral Sea, Ribbon Reefs, and the historic SS Yongala wreck.

## Features

- **Interactive Dive Torch Hero:** Full-viewport Great Barrier Reef photography layered under an abyssal darkness mask with a 60fps cursor-tracked radial spotlight (including organic drift and tap-and-drag illumination on touch devices).
- **Signature Expeditions & Dive Profiles:** Four curated Australian marine expeditions with interactive slide-over drawers displaying bathymetric depth charts, dive schedules, inclusions, and direct berth reservation prefill.
- **Live Marine Telemetry & Dive Calendar:** Real-time Queensland (`AEST`) clock, selectable mooring conditions (*Cod Hole*, *Osprey Reef*, *SS Yongala*, *Agincourt Outer Wall*), and a filterable departure calendar with low-berth alerts and spot-holding prefill.
- **Safety Standards, Leadership & Fleet:** Operational safety metrics, crew spotlights, and an interactive fleet showcase toggling between *MV Abyssal* (65ft custom expedition catamaran) and *MV Pelagic* (fast-response reef interceptor).
- **Deep Tech & Rental Equipment:** Switchable *Recreational Luxury Kit* and *Technical & Rebreather Support* equipment locker featuring cursor-reactive luminous card borders.
- **The Logbook Archive:** Filterable bento photography grid with monospace dive log stamps on hover and a keyboard-navigable (`←`, `→`, `Esc`) full-screen lightbox.
- **Direct Concierge Desk & Footer:** Client-side validated charter inquiry form with animated confirmation receipt, marina coordinates, and newsletter signup.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 8
- **Styling:** Tailwind CSS v4 (`Montserrat`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **Motion & Icons:** Motion (`motion/react`) & Lucide React

## Local Development

```bash
# Install dependencies
npm install

# Start local development server on http://localhost:3000
npm run dev

# Run TypeScript type check
npm run lint

# Create an optimized production build in dist/
npm run build

# Preview the production build locally
npm run preview
```

## Static Deployment (Hostinger Shared Hosting)

1. Run `npm run build` to generate the compiled static site inside `dist/`.
2. The build automatically includes `public/.htaccess` (SPA route fallback, `.jfif` JPEG MIME type, GZIP compression, and asset caching) and all static image assets.
3. Upload the contents of `dist/` directly into your Hostinger `public_html/` folder so `index.html` and `.htaccess` sit at the root, or upload and extract the pre-packaged `deep-dive-australia.zip` archive.

## Project Structure

```text
├── public/
│   ├── .htaccess                  # Apache/LiteSpeed SPA routing & MIME config
│   ├── favicon.ico
│   └── assets/aistudio/           # Hero underwater reef background
├── src/
│   ├── assets/images/             # Expedition & fleet photography
│   ├── components/                # Modular section & UI components
│   ├── data/expeditionsData.ts    # Typed site content & telemetry data
│   ├── App.tsx                    # Root layout & concierge prefill wiring
│   ├── index.css                  # Brand palette, typography & glow tokens
│   └── main.tsx                   # React entry point
├── index.html
├── package.json
└── vite.config.ts
```
