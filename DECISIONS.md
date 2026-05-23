# Architecture & Design Decisions

This document outlines key technical decisions made during the construction of the SWELL Landing Page Template.

## 1. Zero-Flash Theme Switching (Client-Side State)

### Context
To swap color palettes and font styles on the client side, we use React state in the `StyleSwitcher` widget. However, reading from `localStorage` directly in a React hook can trigger a hydration flash (FOUC) because Next.js renders the initial HTML on the server where `localStorage` is unavailable.

### Decision
We inject a small synchronous inline `<script>` into the `<head>` of `app/layout.tsx`. This script intercepts the document load, checks for stored palette and typography selections in `localStorage`, and sets the root inline style properties (`--accent`, etc.) and the root attribute (`data-pack`) *before* the body rendering starts. This ensures a seamless, flicker-free loading experience.

---

## 2. Dynamic Testimonial Shading (`color-mix`)

### Context
We want testimonial cards to display graduated shades of the selected theme accent color. 

### Decision
Instead of hardcoding colors, we use CSS `color-mix()` in `oklab` interpolation space. The backgrounds are mixed on-the-fly from the active `--accent` and `--base` variables, yielding an automatic light, medium, and dark color graduation for any accent color selected.
- Card 1: `color-mix(in oklab, var(--accent) 15%, var(--base))` (high contrast text)
- Card 2: `color-mix(in oklab, var(--accent) 50%, var(--base))`
- Card 3: `var(--accent)` (fully saturated accent backdrop)

---

## 3. Keyboard-Accessible Focus & Drawer

### Context
Mobile hamburger drawers must be fully keyboard navigable, lock body scrolls, and dismiss on Escape.

### Decision
- **Scroll Locking**: When the menu is toggled open, we inject a `.no-scroll` style class into the `document.body` to set `overflow: hidden; height: 100vh;`.
- **Keyboard Traps**: We use standard React references (`useRef`) to capture keydown events on `Tab` inside the menu, cycling focus back to the top/bottom when users hit bounds, fulfilling WCAG guidelines without heavy library dependencies.
- **Escape Key**: We register an event listener on Mount to close the menu on `Escape` key releases, restoring focus back to the trigger button.
- **Style Switcher Availability**: The style switcher floats at `z-[70]`, positioning it above the mobile drawer panel (`z-[60]`) so developers can customize layout styling while inspecting the menu interface.

---

## 4. Tailwind CSS v4 & Next.js 16

### Context
Next.js 16 and Tailwind CSS v4 are installed. Tailwind v4 removes the traditional `tailwind.config.js` configuration in favor of a CSS-first `@import "tailwindcss";` file.

### Decision
We declared all theme custom tokens inside the `@theme` directive of `app/globals.css`, keeping code clean and leveraging pure CSS custom variables.
