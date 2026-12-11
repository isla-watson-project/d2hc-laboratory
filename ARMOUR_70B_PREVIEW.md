# Stage 70B — Advanced Armour Optimiser and Roll Explorer (preview v0.1.0)

[Open the separate Laboratory preview](https://isla-watson-project.github.io/d2hc-laboratory/armour-optimiser.html).

The 22-tool v0.6.0 Laboratory and its SDK remain unchanged. This additive research preview offers a bounded finite-pool optimiser and roll explorer. It uses 68I source-model mathematics, 17,328 roll profiles and 333 modern definitions (Relativism guarded). Examples are synthetic, not owned equipment. No login, production approval or live-game certification. Above 250,000 combinations it blocks instead of claiming optimality. Full-vault optimisation, advanced mod-plan authoring and 68J cross-equipment interaction parity remain outstanding.

```js
const {Engine,loadData}=require('./sdk/armour70b-loader.cjs');
const d=loadData();
const r=Engine.optimize(d,d.inventory.curated,d.presets[0].query);
console.log(r.status,r.feasible);
```

207 new engine assertions; all 25 archived cases and 999,216 combinations reproduced; 38,291 baseline assertions rerun; 81 Chromium checks at desktop/tablet/phone widths. No native Safari or PS5 validation.
