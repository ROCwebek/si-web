# si-web

Shared instructions for the team, Codex and Claude Code. `CLAUDE.md` imports
this file. Read the relevant [code examples](docs/code-examples.md) before
creating or changing components, types or page composition.

## Scope and setup

- Build only what the current task requires. Reuse existing code first.
- Prefer simple solutions; add abstractions only for concrete, current needs.
- Do not add dependencies or extra features without prior agreement.
- Use Next.js App Router, React, TypeScript, Tailwind CSS and Vitest.
- Use Node.js 22 and npm; install locked dependencies with `npm ci`.

## Workflow

- Implement small tasks directly. Ask only blocking questions; use planning
  documents and agents only when explicitly requested.
- Leave routine verification to CI. Run local checks when requested or needed
  to investigate a specific issue.
- Do not automatically add tests for simple UI components unless requested.
- Do not commit, push or merge unless requested. Preserve unrelated work.

## Structure and types

| Path | Responsibility |
| --- | --- |
| `app/` | Routes, layouts, initial page data and page composition. |
| `components/ui/` | Shared UI without domain or API logic. |
| `components/<feature>/` | Domain components, for example movies. |
| `hooks/` | Reusable React logic. |
| `lib/api/` | Small, named functions calling the existing backend. |
| `types/<domain>.ts` | Shared domain and API types, grouped by domain. |

- Create directories when needed. Keep small helpers local unless reused.
- Keep component-specific prop types in the component file, using `type`.
- Keep API types consistent with the backend; derive shared variant types
  from their definition instead of duplicating them.

## Code and components

- Use explicit prop types; avoid `any` and assertions that hide type errors.
- Use English identifiers and PascalCase components. Name component files in
  PascalCase (`MovieCard.tsx`); use kebab-case for all other files.
- Name hooks `useSomething`, in files such as `use-movies.ts`.
- Use named exports with `export function`; follow Next.js exports for route files.
- Import directly from files: `@/` across directories, relative paths within one.
  Avoid barrel `index.ts` files; use `import type` for type-only imports.
- Group external imports first, then `@/` imports, then relative imports.
- Use two spaces, semicolons, double quotes and trailing commas.
- Give components a clear responsibility; extract for reuse or distinct behavior.
  Use native HTML for simple markup instead of unnecessary wrapper components.
- Reuse shared UI for different actions. Do not create action-specific wrappers
  such as `DeleteMovieButton` unless they have a concrete, separate responsibility.
- Pass data and callbacks through props; use `children` for supplied content.
  Keep domain actions in feature components, outside shared UI.

## Styling

- Reuse existing UI components before creating new implementations.
- Use one named `Button` component for actions and button-styled navigation.
  With `href`, render `next/link`; without it, render a native button. Do not
  create a separate `ButtonLink`, an `asChild` API or a generic polymorphic wrapper.
- Keep Button's CVA definition and prop types in its component file. Use a typed
  union of native button/Link props; default buttons to `type="button"` and allow
  native `disabled` only on the button branch. Never nest links and buttons.
- Choose the Button form by purpose: navigation to a route uses `href`; an
  action (submit, open, delete) has no `href`. Use `type="submit"` only to
  submit a form.
- Use CVA for visual variants and derive their prop types with `VariantProps`.
  Add only variants and sizes required by the current task.
- Keep styling definitions local unless multiple components share them.
- Use `className` for external layout and variants for internal appearance.
- Keep Tailwind minimal: add classes only for the requested layout and design.
  Reuse theme values and the spacing scale; keep browser defaults where sufficient.
- Do not automatically add shadows, transitions, animations, hover effects or
  elaborate focus styles. Add alignment and responsive overrides only when needed.
- Preserve the browser's visible keyboard focus. Never remove outlines without
  a visible replacement; use one simple shared treatment if custom focus is needed.
- Prefer canonical Tailwind utilities; use arbitrary values only when needed.
  Write complete class strings instead of constructing dynamic fragments.
- Preserve native element behavior, semantic HTML, accessible names
  and visible keyboard focus.

## Next.js, data and state

- Keep Server Components as the default; put `"use client"` at the necessary
  interactive boundary rather than turning a whole page into client code.
- Use `next/link` for ordinary internal navigation. Use `router.push` or
  `router.replace` for navigation following client-side logic; import
  `useRouter` from `next/navigation`.
- Use `next/image` for content images: appropriate `alt`, dimensions or `fill`,
  responsive `sizes` and restricted `remotePatterns` for external sources.
- Reuse `next/font` and set relevant page titles/descriptions with metadata.
- Prefer server-side initial data loading and native `fetch`; keep business
  rules in NestJS. Clarify missing API behavior instead of inventing it.
- Keep state close to its users and calculate derived values directly.
  Use effects for external synchronization, not ordinary calculations.
- Add custom hooks, global state or caching only for concrete needs.
  Never replace failed requests with fake data or misleading empty results.
- Handle loading, empty results and errors where relevant.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
