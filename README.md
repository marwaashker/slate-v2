# Slate

A weekly planner with AI features. Plan your tasks across the next seven days, drag them between days, and ask Gemini for help.

## Features

- A board with one column per day, starting today
- Add, complete, delete and prioritise tasks (low, medium, high)
- Drag and drop to reorder tasks or move them to another day
- Add tasks in natural language, such as "call Ali tomorrow, urgent"
- AI daily briefing and priority suggestion
- AI subtask breakdown
- AI chat about your tasks
- Sign in and sign up with Clerk, with tasks stored in Supabase

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) and React 19, with the React Compiler
- TypeScript in strict mode
- [Clerk](https://clerk.com) for authentication
- [Supabase](https://supabase.com) for the database
- [Google Gemini](https://ai.google.dev) (`gemini-2.5-flash`) for the AI features
- [dnd kit](https://dndkit.com) for drag and drop
- react-toastify for notifications
- Plain CSS

## Getting started

### Requirements

- Node.js 20.9 or later
- A Clerk application, with a JWT template named `supabase`
- A Supabase project with a `tasks` table (`id`, `user_id`, `column_id`, `label`, `priority`, `done`, `position`)
- A [Gemini API key](https://aistudio.google.com/apikey)

### Setup

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file in the project root:

   ```
   GEMINI_API_KEY=
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
   CLERK_SECRET_KEY=
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=
   ```

   This file is ignored by git. Never commit your keys.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check the types |

## Project structure

```
app/
  page.tsx          Main page: board state and drag and drop
  layout.tsx        Root layout
  types.ts          Shared TypeScript types
  components/       UI components
  hooks/            useSupabase
  lib/              Supabase client and AI request helpers
  api/              Gemini route handlers
  sign-in, sign-up  Clerk pages
utils/              buildWeeks (creates the seven day columns)
middleware.ts       Protects every route except sign-in and sign-up
```

## Deployment

The app is deployed on Vercel. Add the same environment variables in the Vercel project settings, for both Production and Preview.

## Known limitations

- Generated subtasks are not saved to the database, so they disappear on reload.
