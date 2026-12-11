# MVP scope

## Outcome

Deliver a usable end-to-end loop that gathers a small amount of preference data, presents personalized movie and series recommendations with explanations, and learns from user feedback.

## Priorities

### P0 — required for the first usable release

- Onboarding that captures favorite titles and swipe-based positive/negative reactions.
- Optional conversational questions that supplement, but do not block, onboarding.
- A basic taste profile based on explicit user signals.
- Personalized movie and TV series recommendations with concise explanations.
- Feedback on recommendations that is persisted and can affect subsequent results.
- A quick decision tool (Smart Roulette) using eligible recommendations or catalog items.
- Account/session handling through Supabase Auth (Google OAuth and email magic link) and persistence.
- Clear loading, empty, and error states; usable responsive interface.

### P1 — after the core loop is working

- Refine ranking using observed interaction history and viewing habits where the product can collect them reliably.
- Improve preference controls and recommendation diversity.
- Operational monitoring and recommendation quality evaluation.

## Explicit non-goals for MVP

- Social graph, following, sharing feeds, or collaborative lists.
- Advanced AI chat or an AI-led discovery interface.
- Microservices or a separate recommendation platform.
- Sophisticated vector/embedding infrastructure before a measured need.
- Broad catalog ingestion independent of the initial provider.

## Assumptions and open decisions

The initial catalog provider is TMDB (technical direction), but permitted use, attribution, image handling, and refresh strategy need verification before launch. Whether onboarding supports anonymous users and migrates their profile, watchlist/history scope, availability data, supported regions, and Smart Roulette eligibility/controls are unresolved. Google OAuth and magic link are the accepted account methods (ADR-002).

## MVP acceptance signals

Agree on measurable success criteria before release. Candidate measures include onboarding completion, time to first recommendation, meaningful recommendation feedback, return usage, and user-reported usefulness. No thresholds are set yet.
