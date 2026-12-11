'use strict';
const assert = require('node:assert/strict');
const { Lab, loadData, version } = require('./index.cjs');
const data = loadData();
let checks = 0;
function eq(a,b) { assert.deepEqual(a,b); checks++; }
function near(a,b) { assert.ok(Math.abs(a-b) < 1e-8*Math.max(1,Math.abs(b)), `${a} != ${b}`); checks++; }
eq(version,'0.6.0');
eq(Object.keys(Lab).length,25);
eq(data.sources.length,27);
eq(data.artifacts.length,7);
eq(data.acquisition.length,226);
eq(data.pairs.length,64);
eq(data.cooldown.length,61);
eq(data.integration.presets.length,18);
eq(data.integration.production_approved,false);
for(let s=0;s<=200;s++) {
  near(Lab.weaponFactor(s,'heavy','boss'),1+0.001*Math.max(s-100,0));
  near(Lab.weaponFactor(s,'primary_special','minor_elite'),1+0.0015*Math.min(s,100));
}
near(Lab.active(100),2.25);
near(Lab.passive(100,'Class'),2.42);
near(Lab.passive(100,'Grenade'),2.75);
eq(Lab.energy({eligible:true,kind:'Super',stat:100,grant:10,scalar:1,baseline:'modern_zero'}).status,'BLOCKED');
eq(Lab.timeline({confirmed:false}).status,'BLOCKED');
eq(Lab.chargeComparison({confirmed:false}).status,'BLOCKED');
for(const a of data.artifacts) {
  const ids=[...a.tiers[0].slice(0,2),...a.tiers[1].slice(0,3),...a.tiers[2].slice(0,2)];
  eq(Lab.artifactPlan({artifact_hash:a.hash,ids,slots:ids},data).full,true);
  eq(Lab.artifactPlan({artifact_hash:a.hash,ids:[ids[0],ids[0]]},data).status,'BLOCKED');
}
for(const f of data.integration.presets) {
  const r=Lab.buildReview(f.input,data.integration);
  eq(r.status,'CONDITIONAL_MODEL');eq(r.weapons.length,3);eq(r.armour.length,5);eq(r.artifact_perks.length,7);eq(r.damage_prediction,null);eq(r.production_approved,false);
  eq(Lab.buildReview({...f.input,subclass:0},data.integration).status,'BLOCKED');
}
for(const p of data.pairs) eq(Lab.relativism(p,data).pair.id,p.id);
for(const a of data.acquisition) eq(Lab.acquisitionBudget({subclass:a.subclass,ids:[a.id,a.id]},data).selected.length,1);
console.log(JSON.stringify({version,checks,scope:'public SDK smoke tests; no gameplay or production certification'},null,2));
