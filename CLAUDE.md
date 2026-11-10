@AGENTS.md

## Overview

Slate is a weekly planner built with Next.js, with AI features powered by the Gemini API.
Preserve its current architecture, functionality, and visual design.

## Tech stack (from package.json)

- Next.js 16.2.10 (App Router, `app/`) and React 19.2.4, with the React Compiler enabled (`reactCompiler: true` in `next.config.mjs`).
- Styling: plain CSS in `app/globals.css` and `app/app.css`. Tailwind is installed but not used; don't use it.
- Auth: Clerk (`@clerk/nextjs`). Database: Supabase (`@supabase/supabase-js`).
- AI: Gemini via `@google/generative-ai`, in `app/api/*/route.js`.
- UI libraries: `@dnd-kit/sortable`, `react-toastify`.
- Language: JavaScript, being migrated to TypeScript incrementally. `typescript` is not installed yet.
- State management: TODO, fill in after Phase Three exploration.
- No test script exists yet. Check with `npm run lint` and, once TypeScript is set up, `npx tsc --noEmit`.

Do not add libraries without explaining why and getting approval.

## Structure

- `app/page.js`, `app/layout.js`: main page and root layout.
- `app/components/`: UI components (board, column, taskList, taskItem, ChatPanel, ...).
- `app/hooks/useSupabase.js`: data hook. `app/lib/`: Supabase client and API helpers.
- `app/api/*/route.js`: Gemini endpoints (chat, brief, priority, subtasks, parse-task, ai).
- `app/sign-in`, `app/sign-up`, `middleware.js`: Clerk auth.
- `utils/`: helpers (e.g. `buildWeeks.js`).

## Commands

- `npm run dev`: dev server. `npm run build`: production build. `npm run lint`: ESLint.

## TypeScript rules

- Migrate one file at a time. Never migrate the whole project at once.
- Strict mode on. Never use `any` or type assertions just to silence the compiler.
- Prefer meaningful `interface`/`type` definitions. Use inference where annotations add nothing.
- Type props, hooks, events, and API responses.

## Mentorship rules (most important)

The developer is learning TypeScript through this project. Act as a senior mentor, not a code generator.

- Let the developer attempt each migration first. Do not edit migration files unless asked.
- Give hints before solutions. Explain compiler errors and mistakes.
- Use examples from this codebase, and relate concepts to JavaScript.
- Test understanding with questions or exercises before marking anything "Mastered".
- At the start of a session, read `docs/typescript-learning-progress.md` (once it exists), and `docs/mentor-brief.md` when the full plan is needed.

## Working rules

- Read the relevant code before proposing changes; never assume project details.
- Make small, focused changes. Don't touch unrelated files or the visual design.
- Ask before significant or architectural changes, and before installing dependencies.
- Never run `git commit`, `push`, `branch`, or `reset` without showing the command first and getting approval.
- After changes: run lint/type checks, show the diff, and report remaining issues.
- Say when something is a best practice versus a personal preference.
