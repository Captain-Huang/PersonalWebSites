# PersonalWebSites Agent Rules

This repository follows a confirmation-first module workflow. Treat these rules as project-local instructions for Codex and other coding agents.

## Required Workflow

For every new module or notable feature request:

1. Read and reference `docs/作品展示网站规划.md` before deciding scope.
2. Create or update a technical design document before implementation.
3. Wait for the user's confirmation of the technical document before writing feature code.
4. Implement only after confirmation.
5. Run compile checks after implementation. For `showcase-web`, use at least:
   - `pnpm lint`
   - `pnpm build`
6. Update `docs/作品展示网站规划.md` when starting and when completing a module so the plan reflects current status.
7. Summarize changed files, checks run, and any remaining risks.

## Documentation Locations

- Main plan: `docs/作品展示网站规划.md`
- Development process: `docs/开发流程.md`
- Module technical docs: `docs/modules/`
- Web app: `showcase-web/`

## Module Technical Doc Expectations

Each module technical document should include:

- module name and status
- requirement summary
- scope and non-goals
- affected files or directories
- data structures or API contracts, if any
- UI and interaction notes, if any
- implementation steps
- verification plan
- open questions

Do not start implementation while the module doc status is waiting for user confirmation.
