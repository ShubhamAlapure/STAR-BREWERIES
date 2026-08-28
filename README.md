# STAR Breweries — 3D Coffee Website

A cinematic, dark-luxury coffee brand site built with React, TypeScript, Vite, Tailwind CSS,
raw Three.js (no r3f — procedural geometry, hand-managed render loop) and Framer Motion.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL. `npm run build` produces a production build in `dist/`
(code-split by route/vendor/three/motion — see `vite.config.ts`).

## Routes

- `/` — full single-page cinematic experience (hero, collection, story, signature drink, menu, about, café, testimonials, locations, contact)
- `/coffee` — the collection + interactive 3D cup
- `/menu` — full categorized menu
- `/about` — brand story, stats, café, testimonials
- `/locations` — café locations
- `/contact` — contact form
- `/cart` — full-page cart (mirrors the slide-out `CartDrawer`, which is available from any route via the nav bag icon)

## Structure

```
src/
  three/CoffeeCupScene.ts     procedural cup/beans/steam/lighting, raw three.js class
  components/CoffeeScene3D.tsx React lifecycle wrapper around the scene, WebGL fallback
  components/                 Navbar, Hero, CoffeeCollection, ProductCard, InteractiveCoffee,
                               StorySection, SignatureDrink, MenuSection, CafeExperience,
                               Testimonials, LocationSection, CartDrawer, Footer,
                               ScrollProgress, CustomCursor, LoadingScreen
  context/CartContext.tsx     cart state (useReducer), consumed by Navbar/CartDrawer/Cart page
  data/content.ts              products, menu, testimonials, story copy, locations
  hooks.ts                     useInView, useCounter, useReducedMotion, useIsTouch
  pages/                        one page per route, composed from the components above
```

## Notes

- **3D**: `CoffeeCupScene` builds the cup, saucer, floating beans and steam point-cloud from
  primitive geometry (no external model files, nothing to go missing). The same class powers
  the hero (auto-rotate + cursor parallax), the interactive section (drag-to-orbit), and the
  signature-drink showcase (transmissive glass material + scroll-linked `fill`).
- **Motion**: page-load, scroll reveals, the menu category switch, the cart drawer, and the
  signature-drink pour all use Framer Motion; everything respects `prefers-reduced-motion`
  (see `src/index.css`).
- **Performance**: three.js resources are disposed on unmount, heavy sections mount lazily as
  they scroll into view via the same `useInView` hook used for stat counters, and the Vite
  config splits `three`, `framer-motion`, and vendor code into separate chunks.
- **Extending**: to wire this to a real backend, the natural seams are `CartContext` (swap the
  in-memory reducer for API calls) and `Contact.tsx` (swap the mock submit for a POST).
