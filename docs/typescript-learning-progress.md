# TypeScript Learning Progress

Last updated: 2026-12-02

## A. Migration progress

- **Inspected:** `middleware.js`, `app/layout.js`, `app/page.js`, `utils/buildWeeks.js`
- **Migrated:** `utils/buildWeeks.ts`, `app/components/board.tsx` (typed by Claude as a worked example), `app/components/column.tsx`, `taskList.tsx`, `taskItem.tsx`, `taskInput.tsx`, `DailyBriefing.tsx`, `PrioritySuggestion.tsx`, `ChatPanel.tsx`, `app/lib/api.ts` (typed by developer) (shared types in `app/types.ts`)
- **In progress:** `app/lib/supabase.js` and `app/hooks/useSupabase.js` are next. Migration work is not committed (developer's choice).
- **Remaining:** `app/components/omptimizedcode.jsx`, `app/hooks/useSupabase.js`, `app/lib/*`, `app/api/*/route.js`, sign-in and sign-up pages, `app/layout.js`, `app/page.js`, `middleware.js`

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
| Optional properties, narrowing | Learning |
| Component props, events, hooks | Learning |
| Function types and `void` | Learning |
| Discriminated unions | Not started |
| Generics | Learning |
| Utility types (`Record`, `Pick`) | Practicing |
| `unknown` vs. `any`, type guards | Not started |
| `useMemo` / `useCallback` / `memo` and React Compiler (after migration) | Not started |

## C. Claude Code skills

- Practiced: CLI install, `/status`, `CLAUDE.md` and `@` imports, working on a safe branch, committing in small steps, reading diffs.
- Not yet: Plan Mode, context management commands, skills, subagents, hooks.

## D. Weak areas

- `useState(fn)` vs. `useState(value)`: had it reversed. The function runs only on the first render.
- Reading object spread: find the `task`/`tasks` bug.
- Mixed `string` and `number` ids.
- Choosing a type from what the code does with the data (`string[]` vs. `Task[]`).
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

### Component props

- **Accomplished:** `board` and `column` are `.tsx`; `tsc` passes.
- **Concepts introduced:** props types, function types, `void`, hover popups vs. errors, extra-prop errors.
- **Understood well:** wrote `ColumnProps`; spotted the unused `columns` prop.
- **Needs practice:** deriving types from data flow.
- **Noted for later:** `addSubtasks` does not save to Supabase.
- **Next task:** convert `taskList`.

### Board components finished

- **Accomplished:** `taskList` and `taskItem` are `.tsx`; the four board components type-check.
- **Concepts introduced:** optional props, `Record`, `useState<string | null>`, `CSSProperties`, utility types.
- **Understood well:** chose `Pick<Task, 'priority'>` correctly.
- **Needs practice:** generics, annotating an array to narrow its element type.
- **Noted for later:** `handleSubtasks` in `taskItem` returns early on cooldown while still loading.
- **Next task:** convert `taskInput`.

### Remaining components and `api.ts` (2026-12-02)

- **Accomplished:** `taskInput`, `DailyBriefing`, `PrioritySuggestion`, `ChatPanel` and `app/lib/api.ts` are TypeScript; `tsc` passes.
- **Concepts introduced:** `SubmitEvent`, `instanceof Error` narrowing, `useRef<HTMLDivElement>`, object literal widening (`role: string`), annotating a variable to check a literal, `Promise<T>` return types, API data typed from the route code (`ParsedTask`, `string[]`).
- **Understood well:** found the `id: number` for chat messages from the code; read the API route to get the response shape.
- **Needs practice:** types do not validate external data (Gemini may not return a valid `Priority`).
- **Noted for later:** `ChatPanel` never calls `setLoading(true)`; `res.json()` is still `any` inside `api.ts`.
- **Next task:** `app/lib/supabase.js`, then `useSupabase.js`.
