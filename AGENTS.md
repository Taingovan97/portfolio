# Repository Guidelines

## Project Structure & Assets

The original CV is `TaiNgo_Go_Developer.pdf` at the root. The Next.js application lives in `src/app/`, reusable sections in `src/components/`, and CV-derived content in `src/content/portfolio.ts`. A byte-for-byte copy of the CV in `public/` serves the download link. Keep the root PDF in place; refresh the public copy after replacing it.

## Build, Test, and Development Commands

Use `corepack pnpm install` to install packages and `corepack pnpm dev` to start the local site. Run `npm test`, `npm run typecheck`, and `npm run build` to verify changes. Always run `npm test` after modifying JavaScript files. Prefer `pnpm` for installation, and confirm with the maintainer before adding a production dependency. After changing the PDF, refresh `public/TaiNgo_Go_Developer.pdf`, open the PDF in a viewer, and check each page for clipping, broken links, missing fonts, and readable text. For a quick text check, run `pdftotext TaiNgo_Go_Developer.pdf -` if Poppler is installed.

## Editing & Naming Conventions

Use descriptive filenames for assets and preserve the existing PDF filename unless a rename is requested. Keep content claims grounded in the CV. Use focused React components and keep Markdown concise. Use consistent two-space indentation in configuration files where the format allows it.

## Review & Pull Requests

This directory has no Git history, so there is no established commit message convention to follow. Use short, imperative subjects that describe the change, such as `Update Go developer portfolio`. In a pull request, summarize what changed, explain how the PDF was checked, and include screenshots of affected pages for visual changes. Link a related issue when one exists. Review the document for unintended personal or sensitive information before sharing it.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
