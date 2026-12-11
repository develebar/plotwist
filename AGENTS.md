# Plotwist contributor instructions

## Scope and product context

Plotwist helps people discover movies and TV series through recommendations shaped by narrative preferences, viewing habits, interests, and feedback. Keep the MVP focused on a useful recommendation loop and quick decisions; social features and advanced AI chat are out of scope unless the product owner changes that direction.

## Working rules

- Consult `docs/product/` before changing product behavior and `docs/technical/` before changing architecture or data contracts. Check `docs/decisions/` for recorded decisions.
- Treat confirmed decisions, proposals, assumptions, and open questions as distinct. Do not silently settle unresolved product or architectural choices; record material decisions in an ADR.
- Keep modules cohesive and the application deployable as a single application. Avoid premature microservices and unnecessary dependencies.
- Use TypeScript with clear types, small components, and accessible, responsive UI. Keep secrets out of source control; use documented environment variable names and never commit credentials.
- Add focused tests for behavior when implementing features. Use Vitest and React Testing Library as the initial testing direction; run relevant tests and report any not run. Do not claim a check passed unless it was run.
- Update the relevant documentation when behavior, setup, data, or architecture changes.

## Current project status

The repository has a Vite + React + TypeScript scaffold, initial Supabase Auth UI for Google and email magic links, and project documentation. Google provider configuration, data tables, catalog integration, and discovery features are not complete. Do not add product features unless requested; do not install dependencies unless the task calls for it.
