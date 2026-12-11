# Initial data model

This is a conceptual starting model, not a finalized schema. PostgreSQL is the initial direction. Names and cardinalities should be validated against authentication, privacy, and product decisions before migrations are written.

## Entities

- **User** — Supabase Auth identity; reference its stable user ID and avoid duplicating credentials. Whether anonymous onboarding is allowed and how it migrates to an account remains open.
- **TasteProfile** — user-level profile metadata and optional derived profile version/timestamp.
- **CatalogItem** — normalized movie or series identity, with media type, title, descriptive metadata, and provider reference (provider + external ID). Keep provider-specific payloads at the integration boundary where possible.
- **Favorite** — explicit user selection linking a user/profile to a catalog item.
- **PreferenceSignal** — timestamped signal such as onboarding swipe or recommendation feedback, with source, value, and optional context. Preserve events rather than only overwriting a score.
- **RecommendationImpression** — user, catalog item, time, rank/context, explanation data or explanation inputs, and ranking version; supports feedback attribution and evaluation.
- **WatchActivity (optional)** — watched or viewing activity only if the MVP explicitly collects it.

## Relationships

- A user has one current taste profile and many favorites and preference signals.
- A catalog item can be referenced by many users' favorites, signals, and recommendation impressions.
- A recommendation impression belongs to a user and catalog item; later feedback should reference the impression when possible.
- A user's feedback history is append-oriented so profile updates can be recomputed or audited.

## Data and indexing guidance

Use stable internal IDs and a uniqueness constraint on `(provider, external_id)` for imported catalog records. Index user/time access paths for signals and impressions, and lookup paths for catalog type/title. Store only catalog fields needed for product behavior and display. Consider `pgvector` only after defining an embedding use case, evaluation, and update strategy.

## Unresolved before schema implementation

Anonymous onboarding and profile migration; retention/deletion/export obligations; watched history and watchlist scope; exact signal taxonomy and weight/version strategy; catalog refresh and TMDB attribution fields; whether explanations are stored or generated from stored inputs. Apply user-scoped access controls and validate policies with tests before client access.
