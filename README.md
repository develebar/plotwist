# Plotwist

Plotwist is a personalized movie and TV series discovery platform. It aims to help each user find their next obsession by learning their narrative preferences, viewing habits, interests, and feedback. Recommendations should be explainable, and each interaction should progressively improve the user's taste profile.

## Product direction

The planned experience combines onboarding (favorite selection, swipe feedback, and optional conversational questions) with personalized recommendations and quick decision tools such as Smart Roulette. The MVP prioritizes a working, explainable recommendation experience over social features or advanced AI chat. See [Product Vision](docs/product/PRODUCT_VISION.md), [MVP Scope](docs/product/MVP_SCOPE.md), and [User Flows](docs/product/USER_FLOWS.md).

## Initial technical direction

React, TypeScript, Vite, Tailwind CSS, Motion, Supabase/PostgreSQL, TMDB, and Vitest/React Testing Library are the initial stack direction. pgvector is conditional on a demonstrated need. The repository now contains a minimal Vite starter; discovery features, Supabase configuration, and TMDB integration are not implemented.

See [Architecture](docs/technical/ARCHITECTURE.md), [Database](docs/technical/DATABASE.md), [Recommendation Engine](docs/technical/RECOMMENDATION_ENGINE.md), and [ADR-001](docs/decisions/ADR-001-initial-stack.md).

## Development setup

Requires Node.js 22.12 or newer and pnpm 11. Install dependencies and start the local server:

```sh
pnpm install
pnpm dev
```

Create a production build with `pnpm build` and preview it with `pnpm preview`. Run the test runner with `pnpm test` (no project tests have been added yet). No environment variables are required by the starter screen. Never commit secrets; when integrations are introduced, document variable names without values and keep local environment files out of version control.

## Project planning

See [PLANS.md](PLANS.md) for proposed phases and milestones. Decisions requiring product or technical owner input are listed in the relevant documents and summarized in the initial ADR.
