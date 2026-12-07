# Tai Ngo portfolio

A responsive, single-page portfolio for Tai Ngo, built with Next.js, Tailwind CSS, and Framer Motion. Content is based on the root CV.

## Run locally

```powershell
corepack pnpm install
corepack pnpm dev
```

Open `http://localhost:3000`.

## Check changes

```powershell
npm test
npm run typecheck
npm run build
```

Run `npm test` after changing JavaScript files. The tests check section navigation, contact and download links, and key CV-backed content.

## Update content

Edit `src/content/portfolio.ts` for professional details and `src/components/` for section presentation. The original CV stays at the repository root. After updating it, copy `TaiNgo_Go_Developer.pdf` to `public/TaiNgo_Go_Developer.pdf` so the download matches the latest CV.
