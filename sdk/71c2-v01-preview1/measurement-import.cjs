/* Evidence intake contract; completeness is not truth or live certification. */
'use strict';
const need=(x,m)=>{if(!x)throw Error(m)}, nonempty=x=>typeof x==='string'&&x.trim().length>0, uint=x=>Number.isSafeInteger(x)&&x>=0&&x<=4294967295, iso=x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString().replace('.000Z','Z')===x.replace('.000Z','Z');
function validate(x){
 need(x?.schema==='D2HC_71C_MEASUREMENT_V1','Measurement schema required');need(['OBSERVED_DIRECT','ARCHIVED_AGGREGATE','SYNTHETIC_TEST'].includes(x.basis),'Explicit measurement basis');
 const missing=[];const check=(v,test,name)=>{if(v===null||v===undefined||v===''){missing.push(name);return;}need(test(v),'Invalid '+name)};
 check(x.source?.url,v=>{try{return new URL(v).protocol==='https:'}catch{return false}},'source URL');check(x.source?.locator,nonempty,'source locator');check(x.source?.retrievedAt,iso,'retrieval timestamp');check(x.observedAt,iso,'observation timestamp');check(x.patch,v=>/^\d+\.\d+\.\d+(?:\.\d+)?$/.test(v),'game patch');
 check(x.context?.activityHash,uint,'activity hash');check(x.context?.mode,nonempty,'mode');check(x.context?.target,nonempty,'target');check(x.context?.difficulty,nonempty,'difficulty');check(x.context?.platform,nonempty,'platform');check(x.context?.conditions,nonempty,'conditions');
 check(x.loadout?.instanceId,nonempty,'exact instance ID');check(x.loadout?.definitionHash,uint,'definition hash');check(x.loadout?.activePerks,v=>Array.isArray(v)&&v.length>0&&v.every(p=>uint(p.socket)&&uint(p.hash))&&new Set(v.map(p=>p.socket)).size===v.length,'exact selected perks');
 check(x.loadout?.completeRoll===false?null:x.loadout?.completeRoll,v=>v===true,'complete roll');check(x.loadout?.loadoutSnapshotRef,nonempty,'loadout snapshot reference');
 check(x.metric,v=>['ready','stow','reload','fire','cast','impact','damage','rotationTotal'].includes(v),'metric');check(x.unit,v=>['ms','s','damage'].includes(v),'unit');check(x.samples,v=>Array.isArray(v)&&v.length>0&&v.length<=10000&&v.every(n=>typeof n==='number'&&Number.isFinite(n)&&n>=0),'samples');check(x.method,nonempty,'method');
 if(x.metric&&x.unit)need((['damage','rotationTotal'].includes(x.metric))===(x.unit==='damage'),'Metric/unit mismatch');
 if(x.observedAt&&x.source?.retrievedAt)need(Date.parse(x.observedAt)<=Date.parse(x.source.retrievedAt),'Observation after retrieval');
 const eligible=x.basis==='OBSERVED_DIRECT'&&!missing.length;
 return {schema:'D2HC_71C_MEASUREMENT_REVIEW_V1',status:eligible?'COMPLETE_PENDING_EVIDENCE_REVIEW':x.basis==='SYNTHETIC_TEST'?'SYNTHETIC_ONLY':'QUARANTINED',missing,record:structuredClone(x),mayReview:eligible,liveVerified:false,readyForLiveRanking:false,automaticImport:false,simulationInput:null};
}
module.exports={validate};
