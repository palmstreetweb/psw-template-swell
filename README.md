# SWELL — Surf School Landing Page Template

A bold, playful, and sun-and-saltwater-inspired surf school landing-page template built for the **Palm Street Web** gallery. 

It is designed to feel extremely premium, responsive, and alive, featuring custom visual layouts, fine-grained accessibility, and a dynamic Customizer style switcher.

---

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack, TypeScript)
- **Styling**: Tailwind CSS v4 + native CSS custom variables
- **Fonts**: loaded via `next/font/google` (Archivo, Space Mono, Fraunces, Inter)
- **Asset Fetching**: Custom script pulling from Pexels API
- **Deployment**: Configured for Vercel

---

## 🚀 Getting Started

### 1. Configure Pexels API Key
Before fetching images, make sure you configure your Pexels API key. The fetching script looks in:
1. `process.env.PEXELS_API_KEY` (Shell environment)
2. `~/.psw/.env` (Global configuration folder)
3. `./.env.local` (Local project override)

Add your key like this:
```env
PEXELS_API_KEY=your_pexels_api_key_here
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Fetch Photographic Assets
Run the following commands to automatically download landscape surfing and shoreline photos:
```bash
node scripts/fetch-images.mjs "surfer riding ocean wave" 1 landscape public/images/hero
node scripts/fetch-images.mjs "ocean waves blue water" 1 landscape public/images/water
node scripts/fetch-images.mjs "surfer holding surfboard beach" 1 landscape public/images/instructor
node scripts/fetch-images.mjs "surfing ocean waves sport" 5 landscape public/images/gallery
```

### 4. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the results.

---

## 🎨 How the Style Switcher Works

The landing page features a Squarespace-like customizer toolbar located at the bottom-center of the viewport:

1. **Color Palette Selector**:
   - Swaps the accent color theme live by mapping variables on the `:root` element (`--accent`, `--ink`, `--on-accent`).
   - The cream base background (#F6F7E0) stays constant.
   - Testimonial card shades are dynamically resolved on-the-fly using `color-mix()` in `oklab` interpolation.

2. **Font Pack Selector**:
   - Maps font variables by changing the `data-pack` attribute on the `<html>` element between four combinations:
     - **Poster** (default): Archivo Black / Space Mono
     - **Grotesk**: Archivo / Inter
     - **Editorial**: Fraunces / Inter
     - **Mono**: Space Mono / Space Mono

3. **Persistence & Hydration**:
   - Selections are saved to `localStorage` and restored automatically.
   - An inline blocker script inside `app/layout.tsx` pre-loads settings before the document body is painted, preventing hydration flash.

---

## 🏷 Rebranding (Single Source of Truth)

To completely rebrand or rewrite copy:
1. Open `lib/content.ts`.
2. Edit metadata parameters, links, packages, headings, or footer contact information.
3. The page and SEO metadata will compile and update instantly.

---

## ⚡ Deployment

Deploy this project on Vercel:
1. Push to your GitHub repository (e.g. `palmstreetweb/psw-template-swell`).
2. Import the project in Vercel.
3. Add your `PEXELS_API_KEY` in environment variables if you run custom asset scripts on builds.
4. Deploy!
