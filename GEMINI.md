# GEMINI.md

## Project Overview
**abyfors-monorepo** is a monorepo managed with **pnpm workspaces**. It contains the digital infrastructure for **www.abyfors.se**, including the content management system (Sanity Studio) and the frontend (Astro project).

## Structure
- `apps/`: Contains all applications and services.
    - `studio/` (@abyfors/studio): A Sanity Studio (v5.9.x) project for managing content (modular pages, events, board members, etc.).
    - `web/`: (@abyfors/web) An Astro v5 project for the frontend.
- `package.json`: Root configuration for the monorepo, providing unified scripts for development and building.

## Tech Stack
- **Monorepo Manager:** pnpm workspaces
- **CMS:** Sanity Studio v5 (React 19, TypeScript)
- **UI Library:** React 19
- **Styling:** Styled Components (in Studio Project)
- **Styling:** Tailwind CSS v4 (in Astro v5 project)

## Key Commands (Root)
- `pnpm install`: Installs all dependencies across the entire monorepo.
- `pnpm dev`: Runs the development server for all projects in the workspace.
- `pnpm build`: Builds all projects for production.
- `pnpm lint`: Runs ESLint or Biome on the entire codebase.
- `pnpm format`: Runs Prettier or Biome on the entire codebase.

## Development Conventions
- **Naming:** Packages are scoped under `@abyfors/` (e.g., `@abyfors/studio`).
- **Commits:** Commits should reflect changes across the workspace. Since this is a monorepo, a single commit can bridge schema changes in `studio` and frontend changes in `web`.
- **TypeScript:** Strict typing is encouraged. A shared `declarations.d.ts` is available in `apps/studio` for untyped modules.
- **Linting:** Run pnpm lint from monorepo root to check code quality.
- **Formatting:** Run pnpm format from monorepo root to format code. (Use 2 spaces instead of tabs etc)
