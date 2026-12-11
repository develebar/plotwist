# MVP todo

Ordered by dependency. `[ ]` means pending, `[x]` means done. Product choices are marked **Decision** so implementation does not quietly settle them.

## 0. Foundation

- [x] Initialize React, TypeScript, Vite, Tailwind, Motion, Supabase JS, and Vitest tooling with pnpm.
- [x] Add local Supabase environment variable names and a lazy client adapter; keep credentials out of source control.
- [x] **You:** Create a Supabase development project and add its URL and publishable key to `.env.local` (see `README.md`).
- [x] **Decision:** Use Google OAuth as the primary sign-in method and email magic link as an alternative (see `docs/decisions/ADR-002-authentication.md`).
- [x] Add the first sign-in screen with Google OAuth and magic-link entry.
- [ ] **You:** Remove the unused `DB_PWD` entry from `.env.local`; keep the database password only in your password manager. The browser app needs only the Project URL and publishable key.
- [x] **You:** Configure Google OAuth and allowed redirects in Supabase.
- [x] **You:** Verify Google OAuth and email magic-link sign-in.
- [ ] **Decision:** Agree a privacy/data-retention baseline and initial launch audience/region before storing real user data.
- [ ] Create the first database migration only after the account and signal model decisions; enable and verify row-level security for every user-owned table.
- [ ] **You:** Confirm the TMDB account/API access and review its current attribution, image, and usage requirements before integration.

## 1. Catalog foundation

- [ ] Define the normalized movie/series catalog item fields and provider ID contract.
- [ ] Add a TMDB adapter behind the catalog boundary; keep TMDB credentials server-side if the selected API access method requires a secret.
- [ ] Define cache/refresh behavior and avoid storing fields not needed by the MVP.
- [ ] Agree initial catalog eligibility (including region/availability behavior).

## 2. Taste profile and onboarding

- [ ] Finalize onboarding signals: favorites, swipe reactions, optional question answers, and skip behavior.
- [ ] Build favorite selection and swipe feedback for movies and series.
- [ ] Persist timestamped preference events and associate them safely with the selected account/session model.
- [ ] Build optional questions and a clear onboarding completion/skip path.

## 3. First recommendation loop

- [ ] Implement a versioned, transparent baseline ranker using explicit signals and catalog metadata.
- [ ] Generate explanations only from evidence the profile actually contains.
- [ ] Display personalized mixed-format recommendations with loading, empty, and error states.
- [ ] Record recommendation impressions and feedback; ensure new feedback changes later results.
- [ ] Define a repeat and explicit-dislike policy and add a diversity adjustment.

## 4. Smart Roulette and MVP validation

- [ ] Decide Smart Roulette's candidate pool, media filters, reroll behavior, and repeat policy.
- [ ] Build roulette using the agreed recommendation/catalog pool and show a reason for the result.
- [ ] Agree MVP acceptance targets for onboarding completion, time to first recommendation, useful feedback, and perceived value.
- [ ] Validate core flows and relevant tests; review privacy, access controls, catalog attribution, and operational readiness before release.

## Deferred beyond MVP

- Social graph, shared feeds, and collaborative lists.
- Advanced AI chat or vector-first recommendations.
- Watch history/availability features unless the product owner chooses them for MVP.
- Additional catalog providers and service decomposition.
