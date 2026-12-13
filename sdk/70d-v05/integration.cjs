/* 70D.5 local research integration facade. All engine and data dependencies must
   come from the pinned research release, not from an AI response or user file.
   No network, filesystem, authentication, account actions or production approval. */
'use strict';
const need=(v,m)=>{if(!v)throw Error(m)};
const copy=x=>structuredClone(x);
const {randomUUID}=require('node:crypto');
const caps=Object.freeze({release:'70D.5 v0.5.0',sourceModel:'70D.4 v0.4.0',liveVerified:false,ownershipVerified:false,productionApproved:false,externalAI:false,automaticEquip:false,scope:'Frozen research models and explicitly declared scenarios; finite search only.'});
function createSession({data,engines,sdk}){
  // Trust boundary: host supplies SHA-verified dependencies. Static audits below
  // check source joins; they are not a substitute for archive hash verification.
  const d=copy(data),e=engines,{composer:B,synergy:S,armourSearch:T,equipmentSearch:Q,jointSearch:J,autoSearch:A,adviser:V,phaseAdviser:H,candidatePerformance:C,damage:D,weaponPractical:W,practical:P}=sdk;
  need(d.S&&B.audit(d).status==='EXACT_SOURCE_JOIN'&&S.audit(d.S).status==='ARCHIVED_LINKS_VALID','Pinned source identity audit failed');
  const sessionId=randomUUID();
  let revision=0,serial=0,x=null,plan=null,packet=null,context=null,ticket=null;
  const reset=()=>{revision++;plan=null;packet=null;ticket=null;context=null;};
  const invalidate=()=>{plan=null;packet=null;ticket=null;};
  const ready=()=>need(x,'Select an explicit build first');
  const active=t=>need(ticket&&t&&t.sessionId===sessionId&&t.revision===ticket.revision&&t.serial===ticket.serial&&t.kind===ticket.kind&&t.packetId===ticket.packetId,'Stale local analysis ticket');
  function accept(next){reset();x=null;const b=copy(next),r=B.review(d,e,b);const failed=[...r.issues,...J.retained(e,b,r)];need(!failed.length,'Build rejected: '+failed.join('; '));x=b;return {revision,review:copy(r),capabilities:copy(caps)};}
  function publish(p,kind){packet=copy(p);ticket={sessionId,revision,serial:++serial,kind,packetId:p.packetId};return {ticket:copy(ticket),packet:copy(packet),capabilities:copy(caps)};}
  function startAdvice(config){ready();invalidate();const next=V.buildPlan(d,e,B,S,P,Q,J,A,T,x,copy(config));plan=next;return {...publish(next.packet,'advice'),cards:copy(next.cards),searchScope:copy(next.scope??null),complete:next.complete===true};}
  return Object.freeze({
    capabilities:()=>copy(caps), audit:()=>copy({assembly:B.audit(d),synergy:S.audit(d.S)}),
    selectExample(index='solar'){try{return accept(index==='solar'?B.demo(d,e):B.preset(d,e,index));}catch(err){reset();x=null;throw err;}},
    setBuild:accept,
    getBuild(){ready();return copy(x);},
    review(facts={}){ready();return copy({revision,assembly:B.review(d,e,x),synergy:S.review(d,e,B,d.S,x,copy(facts))});},
    searchArmour(query={}){ready();return copy(T.search(d,e,B,x,x.armourSnapshot,copy(query)));},
    searchWeapons(query={}){ready();return copy(Q.weapons(d,e,copy(query),{weaponSnapshot:x.weaponSnapshot}));},
    searchMods(query,facts={}){ready();return copy(Q.mods(d,e,B,x,copy(query),copy(facts)));},
    searchArtifacts(query={},facts={}){ready();return copy(Q.artifacts(d,e,B,x,copy(query),copy(facts)));},
    searchCombined(query={}){ready();return copy(J.combined(d,e,B,x,copy(query)));},
    discover(query={}){ready();return copy(A.discover(d,e,B,Q,J,T,x,copy(query)));},
    // Import is an explicit new selection workflow. It never claims ownership
    // or supplies a missing base stat, and never changes any game account.
    importDeclared(raw,weaponIds,lockedWeapons=[]){ready();const template=x;reset();x=null;const s=Q.importSnapshot(d,e,copy(raw));context=J.context(d,e,B,Q,template,s,copy(weaponIds),copy(lockedWeapons));return {revision,scope:context.scope,omitted:copy(context.pool.omitted),ownershipVerified:false};},
    searchImportedArmour(query={}){need(context,'No imported armour context');return copy(T.search(d,e,B,context.build,context.pool,copy(query)));},
    advise(config={}){return startAdvice(config);},
    bindCandidate(t,id,slot){active(t);need(plan&&ticket.kind==='advice','Run current adviser before binding profiles');return copy(C.bind(d,e,B,plan,id,slot));},
    compareCandidates(t,query){active(t);need(plan&&ticket.kind==='advice','Run current adviser before comparing profiles');need(query?.packetId===packet.packetId,'Profile packet mismatch');const old=plan;invalidate();const result=C.compare(d,e,B,J,D,P,W,V,old,x,copy(query));return {...publish(result.packet,'finite'),cards:copy(result.cards),comparison:copy(result.finiteComparison),complete:false};},
    bindPhase(slot){ready();return {sessionId,revision,binding:H.bind(x,slot,d)};},
    comparePhase(binding,query){ready();need(binding?.sessionId===sessionId&&binding.revision===revision&&binding.binding===H.bind(x,query.slot,d)&&query.binding===binding.binding,'Stale phase binding');invalidate();const result=H.compare(d,e,B,J,D,P,x,copy(query));return {...publish(result.packet,'phase'),comparison:copy(result.comparison),records:copy(result.records.map(({build,...r})=>r)),complete:false};},
    validateAnalysis(t,response){active(t);return copy(V.validateAnalysis(packet,copy(response)));},
    clear(){reset();x=null;return {revision};}
  });
}
module.exports={createSession,capabilities:caps};
