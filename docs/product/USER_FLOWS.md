# Main user flows

These flows describe intended MVP behavior, not finalized screen designs. Error handling and accessibility apply throughout.

## 1. Start and build a taste profile

1. User opens Plotwist and starts discovery.
2. User selects favorite movies and/or series.
3. User reacts to a set of titles with swipe-based positive or negative feedback.
4. User may answer optional conversational questions; skipping them does not block progress.
5. Plotwist confirms that a starter profile is ready and enters discovery.

**Open:** whether onboarding requires an account, how many signals are enough, and whether users can skip all onboarding signals.

## 2. Discover and refine

1. User views a personalized mix of movies and series.
2. Each recommendation gives a short explanation grounded in known profile signals.
3. User can give feedback (for example, interested or not interested); the exact feedback controls remain to be finalized.
4. Plotwist records feedback and uses it in subsequent recommendations.
5. User can return later and continue from the updated profile.

**Open:** watchlist and watched/not-interested distinctions, explanation format, recommendation refresh behavior, and whether the feed is mixed or filterable by format.

## 3. Make a quick choice with Smart Roulette

1. User opens Smart Roulette from discovery.
2. User starts a selection from an eligible recommendation/catalog set.
3. Plotwist presents a selected title and its recommendation reason.
4. User can accept the choice or try again.

**Open:** eligible pool, filters (including movie/series), repeat behavior, and whether a reroll consumes or changes the pool.

## 4. Return and improve

1. Returning user resumes their saved profile (subject to the account/session model).
2. New reactions and recommendation feedback are added to the profile signals.
3. Later recommendations reflect those signals while preserving variety.

**Open:** profile editing, data export/deletion, and history retention requirements.
