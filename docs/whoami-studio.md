# WhoAmI — Digital Architecture

## Base audit
The existing app uses Next.js 16.2.9, React 19, TypeScript, Tailwind 4, Framer Motion, Lenis and React Three Fiber. Existing project data and images are retained. The institutional interface uses server-rendered routes, a small interactive navigation/contact component, CSS microinteractions and an original SVG rather than a continuously running WebGL scene. No dependency additions.

## References
- YourHome: repository endpoint redirects; license not verified. No code used.
- AETHER: Next 16 / Tailwind 4 / GSAP / R3F / Lenis; no root license found or README license declaration. No code used.
- Motion Primitives: README declares MIT; root has no separate LICENSE. No code used.
- Agency Website: React/Vite/styled-components inspiration, README requests commercial credit; no standard root license. No code used.
- shadcn/ui: repository metadata MIT; accessible component patterns only.
- GSAP: README points to https://gsap.com/standard-license, no-charge proprietary license including commercial use; not added.
- Lenis: repository metadata MIT; existing dependency retained, not needed in the new layout.

## Tokens
Use src/styles/studio.css: warm ivory and sand, graphite, muted violet accents, accessible darker text, fluid gutters and spacing. Use studio/ui.tsx for links, labels and page introductions. Avoid overdecorated cards and heavy animation. Prefer a visible static initial state.

## Verification limitations
Local environment cannot resolve github.com, so installing dependencies and browser/build verification are unavailable here. Read upstream Next.js v16.2.9 page conventions; bundled node_modules docs are unavailable. Run npm ci, npm run lint, npx tsc --noEmit and npm run build in CI before production. Verify contact, navigation, metadata and responsive behavior at 360/390/768/1024/1280/1440px. No client authorization for new Apolo cases or commercial contact credentials is assumed. Existing public portfolio data is not evidence of new agency client relationships.
