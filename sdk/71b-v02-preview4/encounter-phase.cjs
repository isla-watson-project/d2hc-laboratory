/* 71B.1 — declared time windows only, not verified encounter timings. */
const Encounter71B=(()=>{'use strict';
const ok=(x,m)=>{if(!x)throw Error(m)}, eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function validate(base,c,l){
 ok(l?.version==='0.2.0-preview.4','wrong extension version');
 const counts=base.validate(c,{...l,version:'0.1.0'});
 ok(Array.isArray(l.phaseProfiles)&&l.phaseProfiles.length===l.encounters.length,'missing phase profiles');
 const seen=new Set();
 for(const p of l.phaseProfiles){const e=l.encounters.find(x=>x.id===p.encounterId);ok(e&&!seen.has(p.encounterId),'unknown/duplicate profile');seen.add(p.encounterId);ok(eq(p.candidateActivityHashes,e.candidateActivityHashes)&&eq(p.sourceClaims,e.claims),'profile linkage mismatch');for(const k of ['liveActivityHash','phaseHash','clientPatch','difficulty','feats','fireteamSize','fullPhaseSeconds','vulnerableIntervals','usableFireIntervals','precisionIntervals','setupSeconds','health','champions','equipmentLocked'])ok(p[k]===null,`unverified profile field ${k}`);ok(p.status==='UNRESOLVED_CURRENT'&&p.liveVerified===false,'unsupported promotion');}
 return {...counts,phaseProfiles:seen.size};
}
function context(base,c,l,id){validate(base,c,l);const r=base.researchContext(c,{...l,version:'0.1.0'},id);return {...r,phaseProfile:structuredClone(l.phaseProfiles.find(p=>p.encounterId===id))};}
// integer milliseconds, half-open intervals, overlap and adjacency merged.
function normalize(a,limit){if(a===null)return null;ok(Array.isArray(a)&&a.length<=10000,'invalid interval collection');const sorted=a.map(x=>{ok(Array.isArray(x)&&x.length===2&&x.every(Number.isSafeInteger)&&x[0]>=0&&x[0]<x[1]&&x[1]<=limit,'interval outside phase');return x.slice()}).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const out=[];for(const x of sorted){const y=out.at(-1);if(y&&x[0]<=y[1])y[1]=Math.max(y[1],x[1]);else out.push(x)}return out;}
const duration=a=>a===null?null:a.reduce((n,x)=>n+x[1]-x[0],0);
function contained(a,b){return a===null||b===null||a.every(x=>b.some(y=>y[0]<=x[0]&&x[1]<=y[1]));}
function scenario(base,c,l,id,x){const ctx=context(base,c,l,id);ok(x?.basis==='HYPOTHETICAL_DECLARED','explicit hypothetical basis required');ok(ctx.encounter.candidateActivityHashes.includes(x.activityHash),'invalid activity candidate');ok(Number.isSafeInteger(x.fullPhaseMs)&&x.fullPhaseMs>0&&x.fullPhaseMs<=3600000,'declare finite phase length');ok([true,false,null].includes(x.equipmentLocked),'declare lock or null');ok(x.setupMs===null||(Number.isSafeInteger(x.setupMs)&&x.setupMs>=0),'invalid setup time');const v=normalize(x.vulnerableIntervals,x.fullPhaseMs),f=normalize(x.usableFireIntervals,x.fullPhaseMs),p=normalize(x.precisionIntervals,x.fullPhaseMs);ok(contained(f,v),'usable fire outside vulnerability');ok(contained(p,f),'precision outside usable fire');ok(contained(p,v),'precision outside vulnerability');const unknown=[];if(v===null)unknown.push('vulnerability');if(f===null)unknown.push('usable firing time');if(p===null)unknown.push('precision opportunity');if(x.equipmentLocked===null)unknown.push('equipment lock');if(x.setupMs===null)unknown.push('setup time');return {schema:'D2HC_ENCOUNTER_PHASE_SCENARIO_V1',basis:x.basis,encounterId:id,activityHash:x.activityHash,fullPhaseMs:x.fullPhaseMs,setupMs:x.setupMs,vulnerableMs:duration(v),usableFireMs:v===null?null:duration(f),precisionMs:v===null||f===null?null:duration(p),vulnerableIntervals:v,usableFireIntervals:f,precisionIntervals:p,unknown,swapAdvice:x.equipmentLocked===true?'BLOCKED':x.equipmentLocked===null?'UNRESOLVED':'DECLARED_ONLY',liveVerified:false,readyForLiveRanking:false};}
return Object.freeze({validate,context,scenario,normalize});})();
if(typeof module!=='undefined'&&module.exports)module.exports=Encounter71B;
