# Muhammad Talha Amin — Portfolio

The portfolio app lives in [`Portfolio/`](Portfolio/) and is built with React,
TypeScript, Tailwind CSS v4, Motion, GSAP/ScrollTrigger, and Lenis. The root
`index.html` redirects to `/Portfolio/`; keep that route and the Vite base path
in sync when changing deployment configuration.

## Local development

```bash
npm install
npm run dev
```

Open the `/Portfolio/` path shown by Vite. To create and inspect a production
build:

```bash
npm run build
python3 -m http.server 8000 --directory dist
```

The build produces both the root redirect and the app at `dist/Portfolio/`.
Vercel should build from the repository root and use `dist` as its output
directory.

## Project demo links

Verified live links are maintained in
[`Portfolio/src/data/projects.ts`](Portfolio/src/data/projects.ts):

- LegalMind: `https://legalmindwebproj.vercel.app/`
- AI FitMate browser preview: `https://talhaaaa-amin.github.io/FYP_AI_FIT_MATE/`

AI FitMate does not currently have a verified Vercel deployment, and BeeTwin
does not have a verified public demo or repository link. Add those URLs only
after the corresponding deployments are available; the portfolio warns about
missing Vercel project links during development.
