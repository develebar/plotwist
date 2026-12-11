# ADR-001: Initial application stack

- **Status:** Initial direction confirmed by project brief; implementation details remain open
- **Date:** 2026-11-14

## Context

Plotwist needs a web experience for personalized movie and series discovery. The project is at initialization, and the goal is to establish a practical foundation without adding unnecessary complexity. The brief proposes React, TypeScript, Vite, Tailwind CSS, Motion, Supabase, PostgreSQL, optional pgvector, TMDB, Vitest, and React Testing Library.

## Decision

Use the proposed stack as the starting direction: React + TypeScript + Vite for the client, Tailwind CSS and Motion for UI, Supabase with PostgreSQL for the initial backend/data platform, TMDB as the first catalog provider, and Vitest + React Testing Library for tests. Treat pgvector as conditional on a demonstrated recommendation need. Keep the system modular and deployable as one application; do not introduce microservices for the MVP.

## Alternatives considered

- **Other UI frameworks/build tools:** not selected because the brief names React and Vite as the initial direction; no comparative evaluation has been requested.
- **Custom backend and database hosting:** deferred in favor of the proposed Supabase/PostgreSQL direction to reduce initial platform work. The exact Supabase capabilities to use remain open.
- **Vector-first recommendations:** deferred because explainable rule-based ranking can establish a baseline without embedding complexity.
- **Multiple catalog providers:** deferred; begin with TMDB and revisit if coverage, terms, or reliability require it.

## Consequences

The team can begin with a conventional typed web client and relational model. Provider and platform boundaries should remain isolated to preserve options. Authentication methods are recorded separately in ADR-002. Before production, resolve server-side secret handling/provider access, deployment, TMDB terms/attribution, and privacy/retention. This ADR does not settle those questions or imply dependencies are installed.
