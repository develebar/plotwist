# Proposed architecture

## Status

Initial direction from the project brief; detailed implementation choices remain proposals until validated. Keep the MVP a modular application rather than splitting it into services.

## Shape

- **Web client:** React + TypeScript + Vite. Tailwind CSS for styling and Motion for purposeful interface animation.
- **Application services:** Supabase for PostgreSQL-backed persistence and Supabase Auth. The initial sign-in methods are Google OAuth and email magic link (see ADR-002). Keep provider access and recommendation logic behind clear interfaces so the UI does not depend on TMDB or ranking implementation details.
- **Catalog integration:** TMDB as the initial external catalog source. Normalize provider responses at the boundary and retain provider identifiers for traceability.
- **Recommendation path:** profile signals and catalog metadata feed a versioned, explainable ranking module. Begin with transparent rules; add vector search only if evaluation demonstrates value.
- **Tests:** Vitest and React Testing Library for client and module behavior. Add integration coverage around persistence/provider boundaries as those are implemented.

## Suggested module boundaries

`features/onboarding`, `features/discovery`, `features/roulette`, `features/feedback`; shared `catalog`, `profile`, and `recommendations` domain modules; infrastructure adapters for Supabase and TMDB. These are logical boundaries, not a requirement for a specific directory layout.

## Security and operations

Keep privileged provider or database credentials server-side. Use Supabase row-level security for user-owned records if Supabase Auth is selected; define policies before exposing tables to clients. Never put secrets in the client bundle. Decide environment configuration, logging, backups, deployment, and privacy/data-retention practices before launch.

## Not decided

Whether to use Supabase Edge Functions or another server-side boundary, hosting/deployment target, catalog sync/cache strategy, observability provider, and privacy/retention requirements. Resolve only when needed by a concrete MVP flow.
