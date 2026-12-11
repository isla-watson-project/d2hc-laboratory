# D2HC Laboratory public SDK — v0.6.0

Research-only, dependency-free CommonJS engine for Node.js (tested on Node 22.16.0). This is an importable extraction of the public Laboratory, not a production D2HC integration or a live-game certification. The original research evidence, full regression fixtures and archive are retained privately by the project owner. No credentials, private archive links, inventory or account data belong here.

## Run and import

From the repository root:

```sh
node sdk/smoke-test.cjs
```

```js
const { Lab, loadData, version } = require('./sdk/index.cjs');
const data = loadData();
const result = Lab.buildReview(data.integration.presets[0].input, data.integration);
console.log(result.status, result.warnings);
```

`core.cjs` contains 25 exported calculation functions. `index.cjs` reads the same public data embedded in the deployed `index.html`, without evaluating HTML scripts. It fails if the engine text or data structure has drifted. The website and SDK must be updated as one coherent release. This avoids a second hand-maintained data copy; a future build step may export JSON and generate the website from canonical sources. The public HTML remains independently usable.

## Integration rules

- Preserve exact Bungie hashes and data source identifiers, scope and uncertainty. `CONDITIONAL_MODEL` is not a live result; `BLOCKED` is not zero. Invalid input may throw. Inputs must be explicit, finite, and in their declared units. Do not treat presets as actual owned equipment.
- Separate static legality, ownership/acquisition, effect triggering, stacking and measured damage. Do not automatically apply effects just because equipment is selected.
- `Lab.buildReview(input, data.integration)` validates static configurations. `Lab.buildDamage` is an explicit eligible event model, not automatic DPS ranking. `Lab.artifactPlan` and `Lab.acquisitionBudget` take the full `data` object. `Lab.metrics`, `Lab.passive`, `Lab.active` and `Lab.weaponFactor` accept scalar arguments; inspect core and archived API contracts before using other functions.
- Do not substitute the simplified public adapter for the private source archive. Production code must be inspected and accepted separately; use a typed adapter or a parity-tested port. Preserve prior functionality and keep secrets server-side. No live inventory writes or production modification are authorized here.
- Source baseline 2026-12-11; original LAB-006 full suite: 38,291 assertions rerun successfully; public SDK smoke test: 847 assertions. These are source-model and structural checks, not PS5 tests. Previous browser verification belongs to the unchanged website release. No new native Safari test is claimed here.

## Release workflow

Develop and review research privately; publish only reviewed public code/data. Run full source fixtures and SDK tests, verify engine parity, then publish versioned website and SDK together. Retain the evidence archive and original release. Codex should use a specific Git commit and obtain the corresponding private archive from the owner before accepting a production integration. Do not blindly replace the production recommender or database.
