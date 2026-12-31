# React + Vite

## SPA routes

The app uses React Router for client-side navigation. After signing in, use the
navigation bar or open these routes directly:

- `/` — feed and saved/popular views
- `/create` — create a post
- `/map` — choose or share a location
- `/profile` — profile
- `/about` — app information
- `/post/:postId` — post details

Run `npm install` and `npm run dev` from this directory. Vite serves direct
route requests during development.

The GitHub Pages build uses `/letters-social/` as its base path and includes a
fallback for direct loads of nested routes.

The theme menu includes Tết, Noel, Tình yêu, Sáng, and Tối. Festive themes add
falling red envelopes, snow, or hearts; decorative motion is disabled when the
system requests reduced motion.

## Map and live location sharing

Create a public access token in the Mapbox account dashboard, copy `.env.example`
to `.env.local`, and replace `VITE_MAPBOX_ACCESS_TOKEN`. Use a public (`pk.`)
token restricted to this app's allowed URLs. Never use a secret (`sk.`) token
in the browser.

Live sharing needs a Supabase project:

1. Run `supabase/migrations/20261229100000_create_live_locations.sql` in the
   Supabase SQL Editor.
2. Link the Supabase project with `supabase link --project-ref <project-ref>`,
   then deploy with `supabase functions deploy live-location`. The function
   uses `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` server-side; never put the
   service-role key in a `VITE_*` variable.
3. Set `VITE_SUPABASE_FUNCTION_URL` in `.env.local` to
   `https://<project-ref>.supabase.co/functions/v1/live-location`.
4. Restart Vite. Deploy the app to a public HTTPS URL before sharing links with
   other devices; `localhost` links are only reachable on the same machine.

The sender's write token stays in memory and is never placed in the share URL.
Anyone with the unguessable share link can read the live location, so only share
it with trusted recipients. A session is deleted when sharing is stopped and
expires after one hour without updates. Closing or leaving the map stops the
sender's location watcher.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
