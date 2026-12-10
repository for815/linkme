# Repository Guidelines

## Project Structure & Module Organization

This is a Next.js 14 App Router application. Route pages and API handlers live under `src/app/` (`page.tsx`, `layout.tsx`, and `api/clicks/route.ts`). Reusable UI belongs in `src/components/`; profile data and shared TypeScript types are in `src/data/` and `src/types/`, with MongoDB setup in `src/lib/`. Static assets belong in `public/`. There is currently no dedicated test directory.

## Build, Test, and Development Commands

- `npm install` installs dependencies from the lockfile.
- `npm run dev` starts the local Next.js development server.
- `npm run build` creates a production build; `npm run start` serves that build locally.
- `npm run lint` runs the Next.js ESLint checks.

Run lint and build before submitting changes. The project does not currently define a test script.

## Coding Style & Naming Conventions

Use TypeScript for application code and follow the existing two-space indentation and double-quoted strings. Name React components and component files in PascalCase (for example, `LinkCard.tsx`); use lowercase directory names and Next.js route filenames. Keep reusable components in `src/components/`, and keep route-specific server logic in the relevant `src/app/` route. Follow the existing ESLint configuration (`next/core-web-vitals`) and use Tailwind utility classes for styling where appropriate.

## Testing Guidelines

No test framework or coverage target is configured. For changes, run `npm run lint` and `npm run build`, then manually verify affected pages and API behavior in the local app. If adding tests, place them near the code or in a clearly named test directory and document the new command.

## Commit & Pull Request Guidelines

Recent history uses concise, imperative conventional prefixes such as `feat:` (for example, `feat: MongoDB Atlas integration and click tracking`). Use `feat:`, `fix:`, or another clear type followed by a short summary. Pull requests should explain the user-facing change, list verification commands and results, link related issues when available, and include screenshots for visible UI changes.

## Security & Configuration

Keep secrets and local configuration in `.env.local`; never commit credentials. MongoDB changes should use the existing connection helper in `src/lib/mongodb.ts`. Ensure environment variables are configured locally before exercising database-backed click tracking.
