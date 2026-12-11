# D2HC — research-to-software roadmap

Proposed continuation after Stage 69 closure, 2026-12-11. The following numbers are new planning labels, not a recovered previously approved numbered plan. Research-only; no production or live account writes.

## Established baseline

Stages 67 (weapons), 68 (armour), 69 (subclass and build integration) are complete within their defined source-model scopes. LAB-006 v0.6.0 provides 22 tools; the public SDK exposes the same 25 functions and public catalogue. The empirical validation queue remains open. The public website is a research harness, not the production UI.

## Proposed remaining work

| Stage | Deliverable | Acceptance boundary |
|---|---|---|
| 70A | Public SDK extraction, loader, smoke tests, integration notes | Exact public engine parity; existing website unchanged |
| 70B | Armour roll/tuning explorer and inventory-neutral optimiser | Reuse 68B/G/I/J; verify exact solver against archived/exhaustive cases; constraints and unknowns explicit |
| 70C | Weapon roll legality, performance, range, reload, ammo and Champion evaluator | Reuse 63/67; exact variants, legal rolls, measured versus hypothetical inputs, finite ammo/time; no unsupported damage rank |
| 70D | Practical Hunter loadout composer and comparison | Reuse 69L; six subclasses, three build approaches per applicable use case; explain constraints and tradeoffs; no global best claim |
| 71 | Boss and encounter damage intelligence | Encounter-specific windows, targets, roles, mechanics, ammo and controller execution; measured evidence or explicitly blocked values |
| 72 | Activities, walkthroughs, Triumphs and reward intelligence | Reconcile existing corpus first; ordered encounter steps, prerequisites, failure/recovery, exact IDs and current accessibility; do not modify existing production queues |
| 73 | Unified acquisition and farming atlas | Join 67D,68H,69J and activity records; distinguish known route, live availability and ownership; don't promise unobtainable rewards |
| 74 | Integration readiness and personalised planning contracts | Read-only synthetic/imported inventory adapter, typed contracts, source/test coverage, unresolved tests and Codex handoff; actual authenticated APIs/production work only after approval |

## Completion rule for each stage

Evidence archive -> structured records -> reusable pure engine/data adapter -> validation/negative fixtures -> public Laboratory interface when useful -> source-linked release/handoff. Reuse existing research rather than rewrite formulas. Make unknown results explicit. Maintain stable tool IDs and source hashes. Keep public releases separate from private source archives. Publish only public-safe content. Do not use this roadmap to authorize production changes.

## Production design later

The final D2HC application should reuse the existing codebase, preserve its working features, and implement the high-quality workspaces once. Codex must inspect real architecture, agree integration boundaries, port or import engines with parity tests, implement visual design and secure account/backend adapters, and validate end-to-end behavior. GitHub does not remove that engineering requirement. No production repository is modified by this roadmap.
