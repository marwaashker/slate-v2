# TypeScript Learning Progress

Last updated: 2026-11-30

## A. Migration progress

- **Inspected:** `middleware.js`, `app/layout.js`, `app/page.js`, `utils/buildWeeks.js`
- **Migrated:** `utils/buildWeeks.ts` (new shared types in `app/types.ts`)
- **In progress:** nothing; TypeScript setup done
- **Remaining:** `app/components/*`, `app/hooks/useSupabase.js`, `app/lib/*`, `app/api/*/route.js`, sign-in and sign-up pages, `app/layout.js`, `app/page.js`, `middleware.js`

### Issues and decisions

- Strict mode is on in `tsconfig.json`.
- `@/*` alias is now in `tsconfig.json`; `jsconfig.json` can be removed later.
- `Task.id` is typed `string`, but `page.js` `addSubtasks` creates number ids; fix when migrating `page.js`.
- `page.js` optimistic `toggle` writes `task` instead of `tasks`.
- `page.js` optimistic `add` sends `colId` and a nested `newTask`; the reducer expects `id` and a flat task.
- Keep the React Compiler on during migration; study `useMemo`/`useCallback`/`memo` afterwards.

## B. TypeScript knowledge

Statuses: Not started, Learning, Practicing, Mastered.

| Concept | Status |
|---|---|
| Primitive types | Practicing |
| Type aliases and object types | Practicing |
| Literal and union types | Learning |
| Type inference vs. annotations | Learning |
| Array types | Learning |
| Function return types | Not started |
| Interfaces vs. type aliases | Not started |
| Optional properties, narrowing | Not started |
| Component props, events, hooks | Not started |
| Discriminated unions | Not started |
| Generics and utility types | Not started |
| `unknown` vs. `any`, type guards | Not started |
| `useMemo` / `useCallback` / `memo` and React Compiler (after migration) | Not started |

## C. Claude Code skills

- Practiced: CLI install, `/status`, `CLAUDE.md` and `@` imports, working on a safe branch, committing in small steps, reading diffs.
- Not yet: Plan Mode, context management commands, skills, subagents, hooks.

## D. Weak areas

- `useState(fn)` vs. `useState(value)`: had it reversed. The function runs only on the first render.
- Reading object spread: find the `task`/`tasks` bug.
- Mixed `string` and `number` ids.
- Values (`const`) vs. types (`type`).
- `Task` vs. `Task[]`; types describe, they don't "return".
- Field names vs. type names (renamed `tasks` to `task` by accident).
- `never[]` from an empty array: explain it back later.

## E. Learning history

### Setup and first exploration (up to 2026-11-29)

- **Accomplished:** installed the CLI, wrote `CLAUDE.md`, removed `dnt` and Tailwind, read the entry files.
- **Files changed:** `CLAUDE.md`, `docs/mentor-brief.md`, `app/app.css`, `app/globals.css`, `app/page.js`, `package.json`.
- **Concepts introduced:** type aliases, literal unions, lazy state initializer.
- **Understood well:** `boolean` and literal union for `Task` fields.
- **Needs practice:** see Weak areas.
- **Next task:** finish TypeScript setup, then convert `utils/buildWeeks.js`.

### First migration (2026-11-30)

- **Accomplished:** TypeScript setup; converted `buildWeeks` to TypeScript. `tsc` and build pass.
- **Files changed:** `utils/buildWeeks.ts`, `app/types.ts`, `tsconfig.json`, `package.json`.
- **Concepts introduced:** values vs. types, `never[]`, array types, `export`/`import type`, reading compiler errors.
- **Understood well:** annotating `weeks: Column[]` and leaving the rest to inference.
- **Needs practice:** see Weak areas.
- **Next task:** pick the first small component to become `.tsx` (typed props).
