<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# SWELL Template Coding Conventions for AI Agents

Welcome agent! This is a Palm Street Web landing-page template. Follow these rules when modifying the codebase:

1. **Content and Rebranding**:
   - Do NOT edit copy directly in the components. All copywriting, URLs, logos, and settings must be edited in `lib/content.ts` (the single source of truth).
   
2. **Style Customizer**:
   - The style switcher in `components/StyleSwitcher.tsx` modifies properties on the `:root` element.
   - Accent switching sets CSS variables: `--accent`, `--ink`, and `--on-accent`. The base cream background is constant.
   - Font switching sets a `data-pack` attribute on the `<html>` element. Avoid editing `globals.css` font-family mappings unless adding new font choices.
   - Avoid hydration flashes. Any configuration changes must be mirrored in the root layout's (`app/layout.tsx`) inline pre-compile script.

3. **Tailwind CSS v4 Integration**:
   - We are using Tailwind CSS v4. Do not create or expect a `tailwind.config.js`. 
   - Add new custom theme configurations inside the `@theme` directive in `app/globals.css`.

4. **Image Handling**:
   - Do not write mock or hardcoded URLs for Pexels search results. Use the custom fetcher script: `node scripts/fetch-images.mjs` to fetch new assets if needed.
