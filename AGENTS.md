# Repository guidance

## Commands

- Setup: `npm install`, copy `.env.example` to `.env.local` (`Copy-Item .env.example .env.local` in PowerShell), then `npm run dev` (port 3000).
- Verify changes with `npm run lint`, `npx tsc --noEmit`, and `npm run build`; there is no `typecheck` script. `npm run start` serves the production build after `npm run build`.
- No test runner, test script, or test files are configured; do not assume `npm test` exists.
- On this Windows checkout, `next build` can warn that a parent `C:\Users\Usuario\package-lock.json` was selected as the workspace root. The build still completes; do not mistake that warning for a failure.

## App structure

- `src/app/(root)/page.tsx` redirects `/` to `/es`. Localized pages belong under `src/app/[locale]`; its layout accepts only `es` and `en`, supplies the HTML/body, metadata, and the global CSS import.
- Portfolio content is static TypeScript in `src/data/`; the ES/EN portfolio copy is inline in `src/app/[locale]/page.tsx`, not in a CMS or locale-message files.
- `src/lib/github.ts` fetches public repositories during the home-page render, excludes forks, returns at most 12, and caches with a one-hour revalidation. API errors/non-OK responses become an empty array and the UI fallback, so an empty project grid is not necessarily a code or data-file problem.

## Environment and blog gotchas

- `GITHUB_TOKEN` is optional and server-only; never rename it with a `NEXT_PUBLIC_` prefix. `GITHUB_USERNAME` defaults to `javierestrada26`. `NEXT_PUBLIC_SITE_URL` feeds `metadataBase` and otherwise falls back to `https://example.com`.
- Blog listing and article loading are separate: `src/data/blog.ts` is the manually maintained index (currently empty), while `src/app/[locale]/blog/[slug]/page.tsx` reads `content/blog/<slug>.mdx` from the filesystem and renders it with MDX.
- To publish an article, create `content/blog/<slug>.mdx` with frontmatter and add the matching `BlogPost` entry to `src/data/blog.ts`. Both the frontmatter and index entry must have `status: "published"`; drafts are hidden. The `content/blog` directory is not currently present, so create it for the first article.

## Spec-driven skills

- The project-local `spec` and `spec-impl` skills are installed under `.agents/skills/` and recorded in `skills-lock.json`.
- Use `spec` when starting a large feature, before writing code. It guides clarification, writes the spec as `specs/NN-slug.md`, and leaves it in `Draft` state for human review.
- Store every generated spec and its workflow configuration in the project-root `specs/` directory. Create the directory when it is first needed; never save specs in another location.
- Use `spec-impl` only after the user has reviewed the spec and changed its state to `Approved` (or the equivalent in the spec's language). It implements the plan step by step and follows the branch and commit settings in `specs/.spec-config.yml`.

## Playwright MCP

- The Playwright MCP server is configured project-locally in `opencode.json` under `mcp.servers.playwright` (`type: "local"`, command `npx @playwright/mcp@latest`); it is not installed globally. OpenCode V2 uses this `mcp.servers` shape, not the Claude-style `mcpServers` with separate `command`/`args` fields.
- The first connection can show as `pending` while `npx` downloads the package; check status with `opencode mcp list` or `/mcps` in OpenCode. Config changes apply live without a restart.
- Whenever the Playwright MCP is used, store everything it generates in the project-root `playwright/` directory, including tests, screenshots, videos, traces, downloads, reports, and temporary output files.
- Create `playwright/` when needed and set all applicable output paths to that directory or its subdirectories. Do not leave generated Playwright artifacts elsewhere in the project.
