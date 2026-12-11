# Stage 70B advanced armour optimiser v0.2.0 (research preview)

[Open the v0.2 preview](https://isla-watson-project.github.io/d2hc-laboratory/armour-optimiser-v02.html). Prior v0.1 and the 22-tool v0.6.0 site remain unchanged.

New bounded exact branch-and-bound top-K search; explicit provisional status on work limit, automatic general stat mods preserving other supplied slots, distinct lineups, and 68J static weapon/mod scope review plus nine normalized synthetic scenarios. Source-model only. 333 modern armour definitions, 17,328 profiles, 2,208 weapon definitions, 85 scoped mod records. No actual owned equipment, live legality, real damage prediction or production approval.

Tests: 207 prior 70B assertions, 513 additional assertions, 25 original archived cases, 100 generated subsets, 32 distinct lineups, 9 archived 68J scenarios (506,880 pairs), 125 Chromium checks at 1440/810/390/320px, 38,291 baseline assertions. Repetitive synthetic stress test: 10 billion raw combinations, 501 nodes, not a general real-vault benchmark. Native Safari and PS5 untested. Full ordinary mod/Font/Artifact generation, dynamic stacking, varied vault stress, worker/cancellation, and final main Laboratory integration remain open.

```js
const {Engine,loadData}=require('./sdk/70b-v02/loader.cjs');
const d=loadData();
console.log(Engine.runJointScenario(d,'long_boss_charged').result.normalized_score);
```
