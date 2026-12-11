# ADR-002: Initial sign-in methods

- **Status:** Accepted
- **Date:** 2026-11-14

## Context

The MVP needs a persistent account for taste signals and recommendation feedback. The product owner chose Google sign-in as the primary option and email magic link as an alternative. Supabase Auth supports both for the web client.

## Decision

Use Supabase Auth with Google OAuth as the primary sign-in method and email magic link as a secondary option. Both methods create or access the same Supabase Auth user model. Do not request Google API scopes beyond basic sign-in identity unless a later product need is approved.

## Consequences

Google OAuth requires a Google Cloud OAuth web client and configuration in Supabase. Magic links require allowed redirect URLs and deliverable email. The application can expose only the Supabase project URL and publishable key; the Google OAuth client secret stays in Supabase's provider settings. User-owned database tables still require row-level security policies keyed to the authenticated user before they are created or queried.

## Alternatives considered

- **Email/password:** deferred to keep the initial sign-in UI focused.
- **Anonymous sessions:** deferred because the chosen MVP account flow begins with explicit sign-in.
