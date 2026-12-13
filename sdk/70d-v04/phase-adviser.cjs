/* 70D.4 finite, isolated ordinary Surge comparison; no live damage or ownership authority. */
const PhaseAdviser70D=(()=>{'use strict';
const need=(v,m)=>{if(!v)throw Error(m)},cp=x=>JSON.parse(JSON.stringify(x)),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),tri=x=>[true,false,null].includes(x),nat=x=>Number.isSafeInteger(x)&&x>=0&&x<=1e9,own=(o,k)=>Object.hasOwn(o,k);
const digest=x=>{let h=14695981039346656037n;for(const c of JSON.stringify(x))h=BigInt.asUintN(64,(h^BigInt(c.codePointAt(0)))*1099511628211n);return h.toString(16)};
const roles=['reliable','damage','alternative'];
const evidence=['68F / DDC Armor Mods M15: archived ordinary matching Surge curve','70C.3 finite discharge, impact and ammunition accountant','70B.4 phase transition and comparison','70D.3 complete source-model replay'];
function compare(d,e,B,J,D,P,x,q){
 need(q?.basis==='DECLARED_ISOLATED_PHASE_V1'&&['Kinetic Weapons','Energy Weapons','Power Weapons'].includes(q.slot),'Choose a declared isolated weapon phase');
 need(q.profile&&q.profile.basis==='DECLARED_HYPOTHETICAL','Explicit hypothetical firing profile required');
 need(nat(q.lostMs)&&nat(q.profile.window_ms)&&q.profile.window_ms>0&&q.lostMs<=q.profile.window_ms,'Explicit preparation duration within phase');
 need(q.charge&&['keep','changed'].every(k=>q.charge[k]===null||nat(q.charge[k])&&q.charge[k]<=q.profile.window_ms),'Explicit charge coverage from phase start (milliseconds) or unknown');
 need(tri(q.matchingElement)&&tri(q.otherBuffsExcluded)&&tri(q.targetSuitable)&&tri(q.currentSurvivalAcceptable)&&tri(q.healingLossAcceptable)&&tri(q.sameAmmoAfterModChange),'Explicit scenario gates');
 need(q.gates&&Object.keys(q.gates).length===5&&['equipmentUnlocked','swapPermitted','stateVerified','safePreparation','survivalAcceptable'].every(k=>own(q.gates,k)&&tri(q.gates[k])),'Explicit transition gates');
 need(typeof q.relativeLoss==='number'&&q.relativeLoss>=0&&q.relativeLoss<=1,'Explicit sensitivity tolerance');
 const baseline=B.review(d,e,x);const hard=r=>!r.issues.length&&r.stats&&r.armour.every(a=>a.computed&&a.computed.energy<=a.capacity)&&J.retained(e,x,r).length===0&&Object.entries(x.targets??{}).every(([k,v])=>r.stats.activeBounds[k]?.min>=v)&&Object.entries(x.sets??{}).every(([h,n])=>(r.setCounts[h]??0)>=n);
 need(hard(baseline),'Current configuration does not establish the retained requirements');
 const weapon=baseline.weapons.find(w=>w.slot===q.slot);need(weapon?.review==='DECLARED_PARTIAL_MATCH','Selected weapon has no resolved archived active-roll binding');
 const def=d.F.weapons[weapon.hash];need(def&&['Solar','Arc','Void','Stasis','Strand','Kinetic'].includes(def.element),'Unsupported or unresolved weapon element');
 const binding=x.weaponSnapshot.items.find(i=>i.id===weapon.instance);need(binding&&q.binding===digest([x.weaponSnapshot.snapshotId,binding]),'Stale or mismatched exact weapon roll binding');
 const leg=baseline.armour.find(a=>a.slot==='Leg Armor'),original=x.armour.find(a=>a.instance===leg.instance),matches=m=>m.family==='Weapon Surge'&&m.element===def.element;
 const recup=m=>m.name==='Recuperation'&&m.family==='Recuperation';const slots=leg.mods.filter(m=>matches(m)||recup(m));
 need(slots.length>0&&slots.length<=3&&slots.every(m=>m.socket!=='0'),'No supported matching Surge/Recuperation socket group');
 const surge=slots.find(matches);need(surge,'Start with an ordinary matching Surge equipped');
 need(slots.filter(matches).every(m=>m.hash===surge.hash),'Mixed Surge variants require separate eligibility review');
 const heal=slots.find(recup);need(heal,'Start with Recuperation alongside the matching Surge for this comparison');
 need(slots.filter(recup).length===1,'Multiple healing copies not modelled');
 const curve=d.M.mechanics.find(m=>m.family==='Weapon Surge'&&m.cell==='M15')?.parameters?.pve_bonus;
 need(eq(curve,[.10,.17,.22,.25]),'Archived Surge curve changed; reconcile source before reuse');
 const beforeCopies=slots.filter(matches).length,keys=slots.map(m=>m.socket),locks=new Set(x.selectionLocks?.mods??[]),records=[],rejected=[];
 // Only ordinary matching copies and one existing healing socket are varied. All other equipment and rolls are identical.
 const plans=[{...original.mods}];
 for(let mask=0;mask<3**keys.length;mask++){let n=mask,m={...original.mods},counts=[0,0];for(const k of keys){const v=n%3;n=Math.floor(n/3);delete m[k];if(v===1){m[k]=surge.hash;counts[0]++;}if(v===2){m[k]=heal.hash;counts[1]++;}}if(counts[0]>0&&counts[1]<=1&&!plans.some(p=>eq(Object.entries(p).sort(),Object.entries(m).sort())))plans.push(m);}
 const seen=new Set();
 for(const mods of plans){const same=eq(Object.entries(mods).sort(),Object.entries(original.mods).sort());if(keys.some(k=>locks.has(leg.instance+':'+k)&&(mods[k]??null)!==(original.mods[k]??null))){rejected.push('Locked leg modification retained');continue;}
  const b=cp(x);b.armour.find(a=>a.instance===leg.instance).mods=mods;let review;try{review=B.review(d,e,b);if(!hard(review)){rejected.push('Retained requirements or energy not established');continue;}}catch(err){rejected.push('Archived socket replay rejected');continue;}
  const l=review.armour.find(a=>a.instance===leg.instance),copies=l.mods.filter(matches).length,healing=l.mods.some(recup),signature=JSON.stringify([copies,healing]);
  // Retain distinct effect counts, first current plan then deterministic legal placement. Do not collapse a locked invalid permutation into a valid one.
  if(seen.has(signature))continue;seen.add(signature);
  const wmap=Object.fromEntries([['kinetic','Kinetic Weapons'],['energy','Energy Weapons'],['power','Power Weapons']].map(([k,s])=>[k,baseline.weapons.find(w=>w.slot===s).instance]));
  const t=P.transition({before:{weapons:wmap,abilityConfig:'same-abilities',armourConfig:digest(original.mods)},after:{weapons:wmap,abilityConfig:'same-abilities',armourConfig:digest(mods)},gates:q.gates});
  const charged=q.charge[same?'keep':'changed'];const prep=same?0:q.lostMs;
  const sim=D.simulate({...q.profile,first_ms:q.profile.first_ms+prep});
  // Apply archived multiplier only to declared matching, charged impacts. Other multipliers/stacking explicitly excluded.
  const eligible=q.matchingElement===true&&q.otherBuffsExcluded===true&&charged!==null;
  const outcome=eligible?D.account(sim.impacts.map(v=>({...v,damage:v.damage*(v.time_ms<charged?1+(curve[copies-1]??0):1)})),{end:q.profile.window_ms,boundary:'half_open'}).damage:null;
  const gates={staticReplay:true,matchingElement:q.matchingElement,isolatedMultipliers:q.otherBuffsExcluded,targetSuitable:q.targetSuitable,chargeKnown:charged===null?null:true,transition:t.status==='BLOCKED'?false:t.status==='CONDITIONAL'?null:true,ammoAfterChange:same?true:q.sameAmmoAfterModChange,survival:q.currentSurvivalAcceptable,healingTradeoff:healing?true:q.healingLossAcceptable};
  records.push({id:'phase-'+(records.length+1),same,copies,healing,build:b,weapon:{name:weapon.name,slot:weapon.slot,active:weapon.active.map(p=>p.name),element:def.element},mods:l.mods.map(m=>({socket:m.socket,name:m.name,energy:m.energy})),energy:l.computed.energy,capacity:l.capacity,permanentBounds:review.stats.unchargedBounds,transition:t.status,prep,charged,shots:sim.shotsInWindow,roundsLeft:sim.atEnd.mag+sim.atEnd.reserve,outcome,gates,unknown:['Declared isolated weapon damage only; no live performance, ownership, full rotation, healing amount or uptime verified.','Other buffs excluded by assumption; charge interval is supplied, not predicted.']});
 }
 need(records.some(r=>r.same),'Current plan was not retained');
 const contextId='phase-'+digest([x,q,records.map(r=>[r.id,r.copies,r.healing,r.mods])]);const comp=P.compare(records.map(r=>({id:r.id,contextId,metric:'declared isolated phase damage',outcome:r.outcome,gates:r.gates,preferences:{healing:Number(r.healing),retained:Number(r.same)},evidence,stats:{},explanations:[]})),{contextId,metric:'declared isolated phase damage',complete:true,relativeLoss:q.relativeLoss,preferences:[{key:'healing',direction:'max'},{key:'retained',direction:'max'}]});
 // Highest supported damage among the finite explicit eligible comparisons, no universal claim. Preserve ties and conditional cases.
 const current=records.find(r=>r.same),eligible=comp.rows.filter(r=>r.status==='ELIGIBLE'),best=comp.mathematicalWinners.length===1?records.find(r=>r.id===comp.mathematicalWinners[0]):null,practical=comp.practicalFinalists.length===1?records.find(r=>r.id===comp.practicalFinalists[0]):null;
 const cards=[],allowed={reliable:[],damage:[],alternative:[]},reasonMap={};const publicRows=records.map(r=>{const status=comp.rows.find(c=>c.id===r.id).status;const reasons=[{id:'finite',text:r.outcome===null?'Damage unknown under these assumptions':`Declared finite phase damage ${r.outcome.toFixed(2)}; ${r.shots} discharges; ${r.roundsLeft} rounds remaining.`,evidence},{id:'tradeoff',text:`${r.copies} matching Surge(s), ${r.healing?'Recuperation retained':'Recuperation removed'}; ${r.energy}/${r.capacity} leg energy.`,evidence},{id:'guard',text:'Isolated hypothetical profile, not measured weapon DPS; no verified survival, unlocks or live legality.',evidence}];return {id:r.id,weapon:r.weapon,mods:r.mods,permanentBounds:r.permanentBounds,energy:r.energy,capacity:r.capacity,status,reasons,unknown:r.unknown};});
 const add=(role,r,text)=>{if(r&&cards.some(c=>c.candidateId===r.id))r=null;const ids=r?publicRows.find(z=>z.id===r.id).reasons.map(z=>z.id):[];cards.push({role,candidateId:r?.id??null,reasonIds:ids,text:r?text:'No distinct sufficiently supported option for this role.'});if(r){allowed[role]=[r.id];reasonMap[r.id]=ids;}};
 // A surviving healing configuration is a conditional starting point, not measured ease. Preserve mathematically best separately.
 add('reliable',practical?.healing?practical:null,'Near-best within the explicitly chosen tolerance; preserves the existing healing feature.');add('damage',best,'Highest damage among eligible supplied isolated configurations.');add('alternative',eligible.some(r=>r.id===current.id)?current:null,'Keep the current exact weapon and armour configuration.');
 const body={schema:'D2HC_PHASE_ADVICE_PACKET_V1',scope:'ISOLATED_DECLARED_PHASE_ONLY',contextId,cards,allowed,reasonMap,candidates:publicRows,notes:['Local candidate aliases; no private item IDs.','Only select allowed role and exact reason IDs, or abstain. No free text.','No live damage or actual ownership verified.']};const packet={...body,packetId:'phase-advice-'+digest([body,q.binding])};
 return {records,comparison:comp,cards,packet,rejected:[...new Set(rejected)],beforeCopies,scope:'Finite matching ordinary Surge/Recuperation socket group only. All other equipment unchanged.',liveVerified:false};
}
function bind(x,slot,d){const i=x.weaponSnapshot.items.find(i=>x.weapons.includes(i.id)&&d.F.weapons[i.hash]?.slot===slot);need(i,'No selected weapon in slot');return digest([x.weaponSnapshot.snapshotId,i]);}
return {compare,bind};})();if(typeof module!=='undefined')module.exports=PhaseAdviser70D;
