# D2HC 71B Batch 8 — Encounter evidence preview 0.2.0-preview.8
Research retrieval: 13 December 2026. Parent H017/S017; Git 4726619c59281710f1e91f46c819536b335a65bf. Hunter Laboratory research only.

## Evidence and constraints
117 source references (+12), 291 scoped claims (+62), 62 profiles (+14), 78 conflict/scope records (+16). Five parent arrays preserved append-only; 138 archived activity definitions unchanged. All claims carry source IDs, scope, status, notes, and patch/difficulty/unit fields. Source register preserves actual URLs, retrieval/publication dates and source limitations. No current availability, health, precise phase mapping, or damage values are certified. Aegis Bosses A9:W9 and A34:W52 direct read, columns B/C/M/Q/U/W. Exact test date, mode/role and Phase units unverified; original sheet untouched. Candidate activities are archived identities, not current availability or exact encounter mappings.

| New profile | Raw Aegis Phase field | Important distinction |
|---|---|---|
| Duality Gahlran | U48 60 | Nightmare collapse includes preparation and exit; Unstable Essence M48 +50% observation not applied |
| Duality Vault | U49 N/A | Three targets; M49 excludes elemental shield; no numeric phase assumed |
| Duality Caiatl | U50 36 | Three possible bell stuns, historical 10s each; Waking Resonance and positioning; M50 90% resistance without buff, 1.5x crit observation not applied |
| Akelous | U51 27.817 | Eye destruction is part of Phase per Q51; moving precision target and knockback |
| Persys | U52 22.967 | Reactor purge, shield removal and firing window separated |
| Phry’zhia | U46 30 | Riches deposit and historical ten-stack Super refresh; verify before reliance |
| Avarokk | U47 28 | Historical guide reports 30s; no equivalence assumed |
| Vorgeth | U41 30 | Historical 45s Petitioner’s Mark timer is setup, not firing |
| Dûl Incaru | U42 45 | M42 reports elite scaling and 5.19x/10.38x/20.76x Finite Thought; stack baseline/eligibility unresolved |
| Zulmak | U43 50 | Relic-gated setup, central damage area, safe exit |
| Crypt Security | U9 Variable | Six ordered fuse targets; M9 proxy notes, not universal modifier model |
| Pantheon Argos | U34 38.6 | Cranium sequence and part trigger uncertainty; patched bypass not recommended |
| Pantheon Gahlran | U36 29.183 | Blessing and hand interruption; not Duality Nightmare; challenge crystals extract only |
| Pantheon Calus | U38 69.133 | Skull-dependent buff and plate transitions; M38 head impact/101-stack observations not applied |

## Dated official findings
S37, 9.7.0.2 (23 June 2026), lines 105–110: Argos Joining Allies skip corrected; Calus challenge teleport points and post-Last-Stand Phase Race/Fading Light wipe corrections. S38, 9.7.0.3 (7 July 2026), lines 125–127: Master Duality availability issue corrected in that patch. These bodies reopened; source IDs retained rather than duplicating them. S113 10 June 2026 translated Pantheon guide reports mechanics; author specifically leaves Argos part trigger unresolved. S114/S116 extracts are not body-read; S115 recording metadata only, not measured. S117 October patch body unavailable; November change reconciliation still unresolved. All new source and claim records in JSON; dated mechanics not current certification. No old gear, artifact or Champion advice promoted. Source sheet literal N/A and Variable are not zero or a timer.

## Validation
Parent ZIP SHA256 6cd5a3ce5509f7bff3203861cfd342320f819adeb37e6f91e3e344a3f1e0d230; CRC and 44 indexed hashes verified; standalone parent register byte-identical. Five private design policies reopened/read; not published. All eight Node suites PASS: 496 new assertions; 2,111 inherited/extended (496+114+167+245+363+309+417). Browser initial check exposed missing raw-source suffix on nonnumeric Phase fields; corrected rendering to distinguish literal N/A and Variable and reran. 808 Chromium assertions at widths 390/810/1024/1440; no page exceptions/overflow in tested cases, 810 screenshot visually inspected. Native Safari, PS5, live Pages deployment and gameplay not tested. Earlier 70D engines not rerun or changed. No production changes.

## Next controlled task
Coverage and acceptance audit of 71B: map all Aegis source rows against profiles (Pantheon Warpriest U35 and Morgeth U39 not yet attached; preserve prior records and add scoped evidence rather than silently changing them). Check missing boss/variant and nonboss objective coverage against catalogue, clarify role and timing gaps, seek dated footage or direct measurements and late patch reconciliation. Separate software acceptance from live evidence; do not certify current gameplay or start 71C until bounded 71B acceptance. Maintain player-first, inventory-first, outcome-first, practical gameplay and phase-transition safeguards. No production, external spreadsheet, inventory or other-project modifications.
