---
name: exhaustion-verification
description: Enforce complete, exhaustive item enumeration and ground-truth validation against authoritative counts rather than accepting sampled approximations.
source sessions: 2026-05-09 mobile-games research
---
## when to use
Use when auditing schemas, scraping API endpoints, cataloging assets, or building domain models where missing entities degrade the reliability of downstream agents or analysis.

## procedure
1. Establish the total universe size: scrape or query the authoritative index/registry (e.g. game wiki total item count, API total count header) before extracting individual entities.
2. Extract items systematically and compare total collected count against the known total count.
3. Reject partial or curated subsets when exhaustive enumeration is requested: explicitly report discrepancies (e.g. "scraped 42/58 relics, 16 missing").
4. Repeat queries or paginations until the collection matches the known boundary, or record the explicit delta and reasons for any omissions.

## gotchas
- Do not let LLM pattern-completion hallucinate missing items when web fetches fail; always verify against raw source tables.

## example
From `mobile-games`: when compiling mechanics for *Peglin* and *Spincraft*, scraped and cross-referenced complete counts of all relics, orbs, and symbols against fandom wikis to ensure zero omissions.
