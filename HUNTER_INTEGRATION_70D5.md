# Hunter buildcraft integration — 70D.5 v0.5.0

Research software only. This release joins the prior tested 70D.1–4 engines behind a local Node session contract. It is not permission to change the production application or authenticate to an account. The existing browser workspace continues to run its previously integrated engines; the Node facade is intended for a future application adapter, not an assertion that the browser has been rewritten around it.

## Start here for Codex

1. Obtain the exact versioned private research archive from the D2HC Research Register; verify its SHA-256 and all indexed files before extraction/use. Do not obtain any companion, cinema or other project files. Preserve the original archive. Do not put its private evidence/inputs into a public repository.
2. In a disposable directory with Node 22 or compatible runtime, run `node verify-runtime.cjs`, then `node test-integration-70d5.cjs`. No dependencies, network, account or environment tokens are required. The archive includes the exact prior runtime tables and engines. The runtime manifest checks local integrity, not publisher identity or live sandbox correctness.
3. Run the existing nine Node suites listed in `VALIDATION-70D5.md` and use the browser or offline HTML for user review. The standalone `sdk/70d-v04/index.cjs` contract is retained; the archive now also has the expected adjacent `practical.cjs`, copied byte-for-byte from its pinned path. Do not silently substitute newer tables or engines.
4. Prototype a separate adapter and establish tests before integrating into the production D2HC application. Use the public `sdk/70d-v05/integration.cjs` with explicitly supplied trusted `data`, `engines` and v0.4 SDK. Use the private `integration-loader.cjs` example to see the exact wiring. No copied production inventory or changes to production scoring are authorized.

## Local session API

```js
// In extracted private research archive only:
const makeSession = require('./integration-loader.cjs');
const s = makeSession();
s.selectExample(); // explicitly synthetic Solar example
const view = s.review({});
const a = s.advise({purpose: 'mission', facts: {}, search: {limit: 20}});
// Render a.cards first; keep a.packet and a.ticket in trusted local state.
// The optional external integration can transmit a.packet, never the local ticket,
// raw snapshot or credentials. No external model is called here.
const abstain = {packetId: a.packet.packetId, choices: a.packet.cards.map(c =>
  ({role:c.role,candidateId:null,reasonIds:[]}))};
const checked = s.validateAnalysis(a.ticket, abstain);
console.log(checked.accepted);
```

- `selectExample(index|'solar')`, `setBuild(build)`, `getBuild()`, `clear()`: explicit selection, source-model replay, local copies. Invalid replacement clears old selection/analysis. `setBuild` is a **trusted host/user action**, not an automatic application of search results or an AI-supplied build. Before production use, the host must preserve locks/preferences and obtain approval for any intentional change. Guarded Relativism can be inspected, but incomplete stats cannot produce full advice.
- `review(facts)`: exact composer + typed conditional synergy. `searchArmour(query)`, `searchWeapons(query)`, `searchMods(query,facts)`, `searchArtifacts(query,facts)`, `searchCombined(query)`, `discover(query)`: independent, read-only proposals; all requests use the archived per-module contracts. Search limits and conditional statuses remain visible; do not select a result automatically. A search over the selected armour snapshot is not a search over the entire vault.
- `importDeclared(raw,weaponIds,lockedWeapons)`: validates a `D2HC_READ_ONLY_V1` snapshot and opens a new declared search context. `searchImportedArmour(query)` returns exact candidate builds; explicit `setBuild(candidate.build)` selects one. No invented base stat or relabelled synthetic ownership. No raw DIM conversion; reject unsupported or combined-stat input as appropriate. See existing `synthetic-declared-snapshot.json` for schema fixture, never real user equipment.
- `advise(config)`: mission/solo/boss, explicit tri-state facts, phase gates, and optional bounded search settings. Returns cards, trusted local analysis packet copy, session ticket. Keep `complete`/scope and qualifications; no unsupported ranking. The host must rerun on any context change. `bindCandidate(ticket,id,slot)` returns exact local profile binding. `compareCandidates(ticket,query)` reruns the finite firing/pressure model with a common declared window, exact active roll, declared final components, ammo, eligibility and transition gates. See `test-integration-70d5.cjs` for complete request example. Returns new ticket/packet. No live damage claims.
- `bindPhase(slot)` / `comparePhase(binding,query)` compare same selected weapon's legal isolated ordinary Surge and healing alternatives with explicit charge duration, preparation and finite ammo. Preserve healing lock and activity guards. New result invalidates prior analysis ticket.
- `validateAnalysis(ticket,response)` checks the response against the **internally retained** packet, not the caller's potentially altered packet copy. Local ticket binds a session, revision, analysis serial, kind and packet ID; stale/cross-session requests fail. Response selects allowed IDs and exact reason sets or abstains. Free text/unsupported claims are rejected by the existing engine. This is not a security boundary against hostile code in the same process. Host must validate input size, isolate untrusted inputs and use trusted pinned dependencies. No external model execution, no auto-equip. Do not expose local request/snapshot/ticket as an AI packet.

## Integration contract and unresolved work

Exact game arithmetic, energy, hard floors, locks and set thresholds remain deterministic. Permanent and conditional stat bounds are distinct. Archived effects are possibilities, not runtime proc simulation, and the same weapon retained across a phase is different from replacement by another instance. Numerical comparisons use declared final components; never add a speculative second buff or infer damage, uptime, acquisition or ownership. Recommendations are within the finite supplied candidate pool, not global optima. Practical ease/accessibility may remain unranked where evidence is missing. No external AI provider or credentials are part of this package. Native iPad/PS5, live gameplay and exact current patch reconciliation remain outstanding. Live inventory/API and safe actual source conversion are Stage 74; activity-specific encounters and multiweapon rotations Stage 71; activity/reward paths 72–73. Relativism stat handling, Incandescent typed rule, Microcosm interactions, stacking/ordering and Champion coverage remain explicitly guarded. Preserve the five archived design policies and original source pins.
