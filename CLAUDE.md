# CLAUDE.md Guidelines

## Build & Dev Commands
- **Install Dependencies**: `npm install`
- **Start Local Server**: `npm run dev`
- **Run Production Build**: `npm run build`
- **Start Production Server**: `npm run start`
- **Lint Code**: `npm run lint`

## Asset Fetching Commands
Retrieve photography assets from Pexels via:
- `node scripts/fetch-images.mjs "surfer riding ocean wave" 1 landscape public/images/hero`
- `node scripts/fetch-images.mjs "ocean waves blue water" 1 landscape public/images/water`
- `node scripts/fetch-images.mjs "surfer holding surfboard beach" 1 landscape public/images/instructor`
- `node scripts/fetch-images.mjs "surfing ocean waves sport" 5 landscape public/images/gallery`

## Project Styling & Layout Guidelines
- **Copy & Configuration**: Edit content in `lib/content.ts`.
- **CSS Setup**: Uses Tailwind CSS v4 configured in `app/globals.css` with native custom CSS variables.
- **Theme Swapper**: Color parameters (--accent, --ink, --on-accent) are applied to `:root`. Font styles map via `data-pack` on `<html>`.
