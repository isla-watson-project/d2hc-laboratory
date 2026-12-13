/* 71C.2. Bounded search over an explicitly restricted action grammar. No live ranking. */
const Search71C=(()=>{'use strict';
const need=(x,m)=>{if(!x)throw Error(m)}, cp=x=>structuredClone(x), nat=(x,max)=>Number.isSafeInteger(x)&&x>=0&&x<=max;
const scoped=x=>({...x,basis:'DECLARED_HYPOTHETICAL',liveVerified:false,productionApproved:false,ownershipVerified:false,readyForLiveRanking:false,automaticEquipmentChange:false,practicalRecommendation:null});
const key=p=>JSON.stringify(p), cmp=(a,b)=>b.damage-a.damage||a.switches-b.switches||a.casts-b.casts||a.reloads-b.reloads||a.actions-b.actions||a.key.localeCompare(b.key);
const inside=(xs,t)=>xs.some(([a,b])=>a<=t&&t<b);
function search(R,D,ctx,binding,request,options){
 need(R&&typeof R.run==='function','Frozen replay required');
 const {maxEvaluations,maxDepth,beamWidth,maxSwitches,maxCasts,maxReloads,nearBestPercent,stressExtraMs,stressCandidateLimit=100,seedPlans=[]}=options;
 for(const [v,m] of [[maxEvaluations,10000],[maxDepth,100],[beamWidth,1000],[maxSwitches,100],[maxCasts,100],[maxReloads,100],[stressExtraMs,10000],[stressCandidateLimit,500]])need(nat(v,m),'Invalid search limit');
 need(maxEvaluations>=2&&maxDepth>0&&beamWidth>0&&stressCandidateLimit>0&&typeof nearBestPercent==='number'&&Number.isFinite(nearBestPercent)&&nearBestPercent>=0&&nearBestPercent<=100,'Invalid search options');
 need(request.basis==='DECLARED_HYPOTHETICAL','Hypothetical only');
 need(nat(request.execution?.extraActionMs,10000)&&request.execution.extraActionMs+stressExtraMs<=10000,'Combined execution delay exceeds replay limit');
 need(Array.isArray(seedPlans)&&seedPlans.length<=8,'At most eight supplied seed plans');
 const q=cp(request), s=ctx.declaredScenario, end=s?.fullPhaseMs;
 // Validate all common inputs before any candidate is generated. No implicit gate promotion.
 const idle={kind:'wait',ms:end};
 const evalPlan=(plan,stress=0)=>R.run(D,ctx,binding,{...cp(q),plan:cp(plan),execution:{...cp(q.execution),extraActionMs:q.execution.extraActionMs+stress}});
 const initial=evalPlan([idle]);
 if(initial.status!=='REPLAYED_DECLARED')return scoped({status:initial.status,reasons:initial.reasons,candidates:[],complete:false,baseline:null});
 const root={plan:[],elapsedMs:0,ammo:Object.fromEntries(q.profiles.map(w=>[w.instance,{mag:w.mag,reserve:w.reserve,consumed:0}])),abilityRemaining:Object.fromEntries(q.abilities.map(a=>[a.id,a.charges])),held:q.startWeapon,counts:{switch:0,cast:0,reload:0},damage:0};
 const boundaries=[...new Set([end,...s.usableFireIntervals.flat(),...s.precisionIntervals.flat(),...s.vulnerableIntervals.flat(),...q.execution.interruptions.flat(),...q.events.flatMap(e=>[e.timeMs,e.timeMs+(q.effects.find(x=>x.id===e.effectId)?.durationMs||0)])])].filter(t=>t>=0&&t<=end).sort((a,b)=>a-b);
 function actions(n,simple=false){const t=n.elapsedMs;if(t>=end)return [];const w=q.profiles.find(w=>w.instance===n.held),a=n.ammo[n.held],arr=[];
 if(inside(s.usableFireIntervals,t)&&a.mag>=w.cost){arr.push({kind:'fire',hit:inside(s.precisionIntervals,t)?'P':'B',target:'BOSS',kill:false});if(!simple&&inside(s.precisionIntervals,t))arr.push({kind:'fire',hit:'B',target:'BOSS',kill:false});}
 if(n.counts.reload<maxReloads&&a.mag<w.magCap&&a.reserve>0)arr.push({kind:'reload'});
 if(!simple&&n.counts.cast<maxCasts&&inside(s.usableFireIntervals,t))for(const ab of q.abilities)if(n.abilityRemaining[ab.id]>0)arr.push({kind:'cast',id:ab.id,hit:inside(s.precisionIntervals,t)?'P':'B'});
 if(!simple&&n.counts.switch<maxSwitches)for(const p of q.profiles)if(p.instance!==n.held&&n.ammo[p.instance].mag+n.ammo[p.instance].reserve>=p.cost)arr.push({kind:'switch',instance:p.instance});
 // Only wait to explicit supplied boundaries, not arbitrary fractional times or hypothetical kills.
 const next=boundaries.find(v=>v>t);if(next!==undefined)arr.push({kind:'wait',ms:next-t});
 return arr;
 }
 const counts={evaluated:0,feasible:0,blocked:0,clipped:0,beamPruned:0,depthPruned:0,budgetStopped:false,baselineEvaluated:0,seedEvaluated:0,seedExcluded:0};
 const rows=[];let base=null;const seen=new Set();
 function summarize(plan,r){return {key:key(plan),plan:cp(plan),damage:r.damage,switches:r.counts.switch,casts:r.counts.cast,reloads:r.counts.reload,actions:r.actionsProcessed,elapsedMs:r.elapsedMs,ammo:cp(r.ammo),abilityRemaining:cp(r.abilityRemaining),clipped:r.counts.clipped};}
 function attempt(plan,baseline=false){if(counts.evaluated>=maxEvaluations){counts.budgetStopped=true;return null;}counts.evaluated++;if(baseline)counts.baselineEvaluated++;const r=evalPlan(plan);if(r.status!=='REPLAYED_DECLARED'||r.counts.blocked){counts.blocked++;return null;}if(r.counts.switch>maxSwitches||r.counts.cast>maxCasts||r.counts.reload>maxReloads){counts.blocked++;return null;}counts.feasible++;counts.clipped+=r.counts.clipped;const a=summarize(plan,r);if(!seen.has(a.key)){seen.add(a.key);rows.push(a);}const held=r.trace.filter(t=>t.status==='DONE'&&t.kind==='switch').at(-1)?.instance||q.startWeapon;return {...r,held,plan,summary:a};}
 // Preserve a single-weapon, no-cast baseline first. Reserve at most half the search budget for it.
 let n=root;for(let i=0;i<maxDepth&&n.elapsedMs<end&&counts.evaluated<Math.max(1,Math.floor(maxEvaluations/2));i++){
 let next=null;for(const action of actions(n,true)){if(counts.evaluated>=Math.max(1,Math.floor(maxEvaluations/2)))break;const r=attempt([...n.plan,action],true);if(r){next=r;break;}}
 if(!next)break;n=next;if(!base||cmp(n.summary,base)<0)base=n.summary;
 }
 // Preserve known supplied plans if their declared operations fit this restricted search.
 for(const p of [q.plan,...seedPlans]){if(!Array.isArray(p)||!p.length||p.length>maxDepth||p.some(a=>!['fire','cast','reload','switch','wait','move'].includes(a.kind)||a.kind==='fire'&&(a.target!=='BOSS'||a.kill!==false))||['switch','cast','reload'].some((kind,i)=>p.filter(a=>a.kind===kind).length>[maxSwitches,maxCasts,maxReloads][i])){counts.seedExcluded++;continue;}if(counts.evaluated>=maxEvaluations){counts.budgetStopped=true;break;}counts.seedEvaluated++;attempt(p);}
 // Explicitly finite breadth-limited search; replay every prefix from the same initial state.
 let frontier=[root];for(let depth=0;depth<maxDepth&&frontier.length&&!counts.budgetStopped;depth++){
 const next=[];outer:for(const node of frontier){for(const action of actions(node)){
 if(counts.evaluated>=maxEvaluations){counts.budgetStopped=true;break outer;}
 const r=attempt([...node.plan,action]);if(r&&r.elapsedMs<end)next.push(r);
 }}
 next.sort((a,b)=>cmp(a.summary,b.summary));if(next.length>beamWidth)counts.beamPruned+=next.length-beamWidth;
 frontier=next.slice(0,beamWidth);
 if(depth===maxDepth-1)counts.depthPruned=frontier.length;
 }
 const sorted=rows.slice().sort(cmp),best=sorted[0]||null,threshold=best?best.damage*(1-nearBestPercent/100):null;
 const near=best?sorted.filter(x=>x.damage>=threshold):[];
 // Simplicity is an explicit lexicographic comparison, not a manufactured difficulty score.
 const easy=near.slice().sort((a,b)=>a.switches-b.switches||a.casts-b.casts||a.reloads-b.reloads||a.actions-b.actions||cmp(a,b))[0]||null;
 const heavy=q.profiles.find(p=>binding.weapons.find(w=>w.instance===p.instance)?.slot==='Power Weapons')?.instance;
 const resource=near.slice().sort((a,b)=>(a.ammo[heavy]?.consumed||0)-(b.ammo[heavy]?.consumed||0)||cmp(a,b))[0]||null;
 // Stress-test a bounded, explicitly disclosed subset of the near-best set, always including baseline.
 const stressCache=new Map();function stress(x){if(!stressCache.has(x.key)){const r=evalPlan(x.plan,stressExtraMs);stressCache.set(x.key,{status:r.status,damage:r.damage,blocked:r.counts?.blocked??null,ammo:r.ammo??null});}return stressCache.get(x.key);}
 // Include highest, simplest and conservation before filling by nominal damage; baseline outside near band is separate.
 const pool=[];for(const x of [best,easy,resource,...near])if(x&&!pool.some(y=>y.key===x.key)&&pool.length<stressCandidateLimit)pool.push(x);
 for(const x of pool)stress(x);
 const robust=pool.filter(x=>stress(x).status==='REPLAYED_DECLARED'&&stress(x).blocked===0).sort((a,b)=>stress(b).damage-stress(a).damage||a.switches-b.switches||a.casts-b.casts||a.reloads-b.reloads||a.actions-b.actions||cmp(a,b))[0]||null;
 // Non-dominated observed vectors (damage, action counts, per-instance ammo and per-ability charge use).
 const vector=x=>[-x.damage,x.switches,x.casts,x.reloads,x.actions,...q.profiles.map(w=>x.ammo[w.instance].consumed),...q.abilities.map(a=>a.charges-x.abilityRemaining[a.id])];
 const dominates=(a,b)=>a.every((v,i)=>v<=b[i])&&a.some((v,i)=>v<b[i]);
 const pareto=[];for(const x of sorted){const v=vector(x);const equal=pareto.find(y=>y.vector.every((n,i)=>n===v[i]));if(equal){equal.equivalentCount++;continue;}if(pareto.some(y=>dominates(y.vector,v)))continue;for(let i=pareto.length-1;i>=0;i--)if(dominates(v,pareto[i].vector))pareto.splice(i,1);pareto.push({vector:v,equivalentCount:1,row:x});}
 const selected=[];for(const [label,x] of [['Highest modelled damage',best],['Simple baseline',base],['Fewer actions near best',easy],['Heavy conservation near best',resource],['Highest under declared delay (sampled near-best)',robust]])if(x){let found=selected.find(y=>y.key===x.key);if(found)found.labels.push(label);else selected.push({...x,labels:[label]});}
 // Compare identical plans under identical stress conditions, not separately optimised scenarios.
 for(const x of selected){x.stress=stress(x);delete x.key;}
 const tied=best?sorted.filter(x=>x.damage===best.damage):[];
 const grammarExhausted=!counts.budgetStopped&&!counts.beamPruned&&!counts.depthPruned;
 return scoped({status:best?'BOUNDED_SEARCH_RESULT':'NO_FEASIBLE_PLAN',complete:false,grammarExhausted,counts,uniqueFeasible:rows.length,tieCount:tied.length,tieExamples:tied.slice(0,16).map(x=>({plan:x.plan,damage:x.damage,switches:x.switches,casts:x.casts,reloads:x.reloads})),tieExamplesTruncated:tied.length>16,paretoVectorCount:pareto.length,paretoExamples:pareto.slice(0,100).map(y=>({damage:y.row.damage,plan:y.row.plan,switches:y.row.switches,casts:y.row.casts,reloads:y.row.reloads,actions:y.row.actions,ammo:y.row.ammo,abilityRemaining:y.row.abilityRemaining,equivalentCount:y.equivalentCount})),paretoExamplesTruncated:pareto.length>100,nearBestCount:near.length,nearBestPercent,stressExtraMs,stressSampledNearBest:pool.length,stressEvaluations:stressCache.size,stressTruncated:pool.length<near.length,baseline:base?{damage:base.damage,plan:base.plan}:null,candidates:selected,scope:'Restricted generated grammar: boss shots, declared abilities, reload, equipped-instance switches and waits to declared boundaries. Supplied seeds may contain declared waits/movement. No generated add kills, arbitrary waits, automatic perks, animation cancels, or inventory replacement. Truncation and stress replay are explicit. No live or global optimum claim.'});
}
return Object.freeze({search});})();if(typeof module!=='undefined')module.exports=Search71C;
