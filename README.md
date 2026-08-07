# Predental Advisor

Predental Advisor is a Next.js reference site for predental students. This folder is the primary source for the GitHub repository and its automatic Netlify deployment.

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

Pushes and pull requests to the connected GitHub repository are built by Netlify. The committed `netlify.toml` uses `npm run build`, publishes the Next.js `.next` output, and pins Node.js 22 with npm 11.
