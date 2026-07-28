# Predental Advisor — Netlify

This is the independent Netlify edition of Predental Advisor. It uses the standard Next.js runtime so Netlify can apply its maintained OpenNext adapter automatically.

## Local development

Requirements: Node.js 22 and npm 11.

```bash
npm install
npm run dev
```

## Validation

```bash
npm run lint
npm test
```

## Deployment

Connect this repository to Netlify. The committed `netlify.toml` sets the production build command to `npm run build`, publishes `.next`, and pins the build environment to Node.js 22 and npm 11.
