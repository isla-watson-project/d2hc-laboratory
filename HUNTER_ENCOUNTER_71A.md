# Stage 71A — Encounter evidence foundation v0.1.0

13 December 2026 · Research only · Hunter PvE. The 70D.5 buildcraft release is not altered. This is a separate evidence explorer and reusable read-only contract, not an encounter simulator or a live damage recommendation engine.

## Contract

- `activity-catalogue.json`: 138 exact typed activity-definition projections from the pinned English Manifest snapshot (`4cb61ea5896949005e95c255e7369197`, raw DB SHA-256 `6ff15d1bc9fbc81ceb514663e549fdbda63f7d39ed962ba32c5e9a5e9f25e2dd`). Manifest API/client versions unknown. 91 Raid type and 47 Dungeon type rows, 873 insertion references, 51 rows with graph references, 3 unnamed rows, 2 Crota's End type/mode conflicts retained. Neither counts nor graph presence establish launchability. Exact names and mode data preserved, including a named Prophecy Explorer (Matchmade) record whose raw matchmaking flag is false; this is not a live matchmaking conclusion.
- `encounter-evidence.json`: 17 references, 18 scoped claims, two pilot boss records, four explicit disagreements/scope gaps. The six Prophecy activity hashes are identity candidates only, not six verified encounter variants. Boss-definition and insertion-phase mappings are null.
- `encounter-evidence.cjs`: validation, `researchContext(catalogue, library, encounterId)`, and `hypotheticalScenario(catalogue, library, encounterId, input)`. The latter requires an explicit finite window, activity candidate and tri-state lock/rally/vulnerability/precision assumptions. It never promotes a hypothetical scenario into a live profile. Unknown locks abstain; a declared locked scenario blocks swap advice. No automatic damage ranking or account action.
- `encounter-evidence.html`: offline searchable catalogue and two encounter review cards. Source status and uncertainty displayed in plain language. This page does not call a live API and is not yet wired to 70D.5; Stage 71F is the integration milestone.

## Evidence method

Different sources are authoritative for different questions. Official definitions identify records; official patch text establishes dated rules; community testing is scoped to its measurement conditions; guide narratives establish practical leads and historical mechanics; metadata-only or unavailable bodies are not proof of mechanics. Two pages from the same source family are not two independent tests. Even two separate guide origins may share research; cross-source agreement is not a current independent gameplay test. Source IDs, URLs, source type, access level, retrieval date, published date when known, scope and notes are preserved in the ledger. The 9.7.0.6 official body was inaccessible; a November 19 update and 9.7.0.7 client label are leads, not reconciled patch authority. No current numeric encounter claim has been certified. Do not resolve disagreement by averaging or by treating the latest crawl as latest measurement.

## Pilot findings

**Phalanx Echo:** old guide narratives agree broadly on pillar-based vulnerability. Two Destinypedia pages disagree on 30 vs 50 seconds, and 5 vs 8 motes. Aegis Bosses row 44, column U records 50 in its Phase field, but the row does not establish date, difficulty, or field units. Keep the records separate; do not hard-code 50 seconds or a mote count. Review knockback, enemy shielding, add clearance, target access and recovery.

**Kell Echo:** guide narratives agree on preparation and moving-platform damage with proximity hazard and sniper/displacement pressure. A historical Shacknews guide describes roughly 20 seconds at the final platform, not total damage time. Aegis Bosses row 45 records 105 in the Phase column, units/context unverified, and warns about wipe-screen damage. The different scope is not a direct contradiction. Alternate variant mechanics require exact mode mapping. Review movement and survival before estimating usable firing time.

## Acceptance and boundaries

Stage 71A validates identity extraction and evidence plumbing, not individual live encounters. 71B expands encounter-specific mechanics, difficulty variants, measured damage windows, immunity and phase mapping. 71C rotations; 71D survivability/preparation; 71E practical recommendations; 71F integration. Broader activity acquisition/Triumphs and authentication remain 72–74. Unknown live eligibility, Champions, locks, ammo, rally, charge, and phase are not passed by defaults. No new production or other project changes.

## Reproduction

Node 22: `node test-encounter-evidence.cjs`; Python: `python extract_catalogue.py /path/to/pinned/raw.sqlite activity-catalogue.json`; `python test_catalogue.py /path/to/pinned/raw.sqlite /path/to/70D5_archive.zip`; `python build_evidence.py`; `python build_explorer.py`; `python browser-check.py` (Playwright, system Chromium path). Tests require the private archive/source inputs for extraction parity; public viewer is standalone. Counts and statuses are scoped to these tests.
