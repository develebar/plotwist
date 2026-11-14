# Recommendation engine: initial design

## Principles

- Make useful recommendations from explicit, understandable signals first.
- Explain results using evidence the system actually has; explanations must not claim inferred facts as user statements.
- Treat feedback as incremental evidence and keep raw events so profile logic can evolve.
- Balance relevance with enough variety to avoid repeatedly returning near-identical titles.
- Support both movies and series and make ranking behavior inspectable and versioned.

## MVP approach

1. Normalize TMDB catalog metadata into a small set of useful attributes (for example genres, themes when available, release period, and format), verifying provider terms and field quality.
2. Build a starter profile from favorites, swipe reactions, and optional answers. Missing signals remain unknown rather than being treated as dislikes.
3. Score eligible items with transparent weighted matches and exclusions. Keep weights and rule version explicit; avoid claiming the initial heuristic is an AI model.
4. Add a diversity adjustment and deduplicate items already shown or explicitly rejected according to product rules.
5. Produce an explanation from the strongest matching signals, such as a shared genre or story attribute, with a fallback when evidence is weak.
6. Record impressions and subsequent feedback. Use the new events in later profile/ranking calculations and evaluate changes against agreed quality measures.

## Boundaries and evolution

Keep ranking behind a module/interface that accepts profile signals and candidate metadata and returns scored items plus explanation evidence and a version. A simple in-process module is sufficient initially; no separate service is proposed. pgvector is optional future work if semantic similarity solves a measured gap and can be evaluated against the simpler baseline.

## Decisions still needed

Signal taxonomy and weights, candidate eligibility and availability, treatment of repeats and explicit dislikes, diversity definition, catalog metadata quality, explanation UX, online versus batch ranking, and evaluation dataset/metrics. Do not introduce embeddings or conversational model calls until privacy, cost, quality, and measurable benefit are established.
