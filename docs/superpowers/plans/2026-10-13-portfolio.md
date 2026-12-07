# Tai Ngo Portfolio Implementation Plan

> **For agentic workers:** Implement the tasks in order in this session. Verify each result before moving on.

**Goal:** Build a responsive single-page portfolio for Tai Ngo with evidence-based CV content.

**Architecture:** Keep page content in a dedicated data module and render it through focused section components. Use server-rendered structure for content and client components only for motion and navigation interactions.

**Tech Stack:** Next.js App Router, TypeScript, React, Tailwind CSS, Framer Motion, Node test runner.

---

## File map

- `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`: tooling and scripts.
- `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`: document shell, section composition, design tokens.
- `src/content/portfolio.ts`: CV-derived profile, projects, experience, and skills.
- `src/components/`: header, motion reveal, individual sections, footer.
- `public/TaiNgo_Go_Developer.pdf`: downloadable CV copy.
- `tests/portfolio.test.mjs`: checks public content and navigation structure.
- `AGENTS.md`, `README.md`: local commands and asset notes.

## Tasks

### 1. Set up the app

- [x] Add framework configuration and approved dependencies.
- [x] Define test, development, and production build scripts.
- [x] Copy the existing PDF to the public download path while preserving the root copy.

### 2. Establish the content contract

- [x] Write failing tests for the required anchored sections, contact actions, and CV link.
- [x] Add CV-derived content without unsupported outcomes or private details beyond the approved CV information.
- [x] Run the focused test command and confirm the content contract passes.

### 3. Implement the visual system

- [x] Build the dark navy and cyan fluid layout, typography, header, hero, project cards, timeline, skills, and contact section.
- [x] Add motion with reduced-motion support and keyboard-accessible navigation.
- [x] Verify the focused tests after implementation.

### 4. Check and document

- [x] Run `npm test`, the TypeScript check, and the production build.
- [x] Check HTTP responses for the page and CV; browser layout inspection was unavailable in this session.
- [x] Document setup and scripts in `README.md` and `AGENTS.md`.

This directory has no Git repository, so this plan does not include commits or a worktree.
