# Plotwist

Plotwist is a personalized movie and TV series discovery platform. It aims to help each user find their next obsession by learning their narrative preferences, viewing habits, interests, and feedback. Recommendations should be explainable, and each interaction should progressively improve the user's taste profile.

## Product direction

The planned experience combines onboarding (favorite selection, swipe feedback, and optional conversational questions) with personalized recommendations and quick decision tools such as Smart Roulette. The MVP prioritizes a working, explainable recommendation experience over social features or advanced AI chat. See [Product Vision](docs/product/PRODUCT_VISION.md), [MVP Scope](docs/product/MVP_SCOPE.md), and [User Flows](docs/product/USER_FLOWS.md).

## Initial technical direction

React, TypeScript, Vite, Tailwind CSS, Motion, Supabase/PostgreSQL, TMDB, and Vitest/React Testing Library are the initial stack direction. pgvector is conditional on a demonstrated need. The repository now contains the starter app and a Google/magic-link sign-in screen. Google provider setup in Supabase, discovery features, database tables, and TMDB integration are not complete.

See [Architecture](docs/technical/ARCHITECTURE.md), [Database](docs/technical/DATABASE.md), [Recommendation Engine](docs/technical/RECOMMENDATION_ENGINE.md), and [ADR-001](docs/decisions/ADR-001-initial-stack.md).

## Development setup

Requires Node.js 22.12 or newer and pnpm 11. Install dependencies and start the local server:

```sh
pnpm install
pnpm dev
```

Create a production build with `pnpm build` and preview it with `pnpm preview`. Run the test runner with `pnpm test` (no project tests have been added yet). No environment variables are required by the starter screen. Never commit secrets; when integrations are introduced, document variable names without values and keep local environment files out of version control.

### Supabase development project

For the planned managed PostgreSQL setup, create a development project in the Supabase Dashboard; a separate PostgreSQL server is not needed. Choose a region close to the expected first users and review data-location requirements before entering real user data. In the project's **Connect** panel, copy the Project URL and publishable key into a local `.env.local` file using the names in `.env.example`. Use the project root as the URL, such as `https://<project-ref>.supabase.co`; do not append `/rest/v1`. The publishable key is intended for the browser; never use a `secret` or `service_role` key in a `VITE_` variable or commit any key. Keep the database password in a password manager and do not send it in chat; the frontend does not need the database password, so do not keep it in `.env.local`. The app's `getSupabaseClient()` adapter is ready.

The initial sign-in screen offers Google and email magic link. To enable them:

1. In Google Cloud, create an OAuth client ID for a **Web application**. Add `http://localhost:5173` as an authorized JavaScript origin. For the authorized redirect URI, use the callback URL shown on the Google provider setup page in your Supabase Dashboard (it is the Supabase Auth callback, not the app's localhost URL).
2. In Supabase, open **Authentication → Sign In / Providers → Google**, enable the provider, and enter the Google client ID and client secret. Keep the secret in Supabase; never add it to `.env.local` or frontend code.
3. In Supabase **Authentication → URL Configuration**, set the local Site URL to `http://localhost:5173` and add `http://localhost:5173/**` to allowed redirect URLs. For production, add its real origin after a domain is chosen.
4. Make sure the Email provider is enabled, then run `pnpm dev` and try each method. Magic-link email delivery and callback behavior must be verified before relying on it.

The Google provider needs a Google Cloud project and OAuth web client, while Supabase supplies the callback URL to register with Google. Supabase Auth supports both Google sign-in and magic links; see the official [Google sign-in guide](https://supabase.com/docs/guides/auth/social-sign-in/auth-google), [React Auth quickstart](https://supabase.com/docs/guides/auth/quickstarts/react), [redirect URL guide](https://supabase.com/docs/guides/auth/redirect-urls), and [API key guide](https://supabase.com/docs/guides/getting-started/api-keys). Do not create user-owned tables until their row-level security policies are defined.

## Project planning

See [PLANS.md](PLANS.md) for proposed phases and milestones, [TODO.md](TODO.md) for the actionable MVP checklist, and [ADR-002](docs/decisions/ADR-002-authentication.md) for the initial sign-in decision.
