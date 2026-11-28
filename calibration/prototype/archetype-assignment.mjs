// F3.6 RC1: read-only, conditional identity evidence; no publication.
export function fitInterval(row, attributes, weights) {
 let lower=0,upper=0,coverage=0;
 for(const [group,w] of Object.entries(weights)){
  const codes=row.groups[group];
  for(const c of codes){const v=attributes[c],p=w/codes.length;
   if(v==null){upper+=99*p;continue;}
   if(typeof v!=="number"||!Number.isFinite(v)||v<0||v>99)throw Error("INVALID_ATTRIBUTE:"+c);
   lower+=v*p;upper+=v*p;coverage+=p;
  }
 }
 return {lower,upper,coverage,point:Math.abs(coverage-1)<1e-12?lower:null};
}
export function assignArchetype(positionResult,profile,expert,deps){
 const {config,fit,comparison}=deps;
 const out={version:config.version,status:"REVIEW_REQUIRED",family:null,positionStatus:null,candidates:[],computational:{state:"ABSTAIN",candidate:null,reasons:[]},expert:{state:"NOT_REQUESTED",candidate:null,reasons:[]},comparison:null,research:[],errors:[],publication:{allowed:false,bulkAllowed:false},ratificationRequired:true};
 const txt=x=>typeof x==="string"&&x.trim().length>0;
 const pf=positionResult?.f3;
 const fail=(reason)=>{out.computational.reasons.push(reason);if(expert)out.expert={state:"BLOCKED_PROPOSAL",candidate:null,reasons:[reason]};return out;};
 if(!pf||!["APPROVED_POSITION_FIELD_ONLY","PROVISIONAL_BRANCH_ONLY"].includes(pf.state)||!(pf.state==="APPROVED_POSITION_FIELD_ONLY"?positionResult.status==="PROTECTED_FIELD_RETAINED":["EXPERT_PENDING_RATIFICATION","COMPUTATIONAL_CANDIDATE"].includes(positionResult.status)))return fail("POSITION_GATE");
 const family=pf.positions?.[0];if(!["BA","ES","AL","AP","P"].includes(family)||pf.archetypePrefixes?.[0]!==family+"-")return fail("POSITION_CONTRACT");
 // F2 owns physical restrictions and exceptional-position ratification. Never override them here.
 out.family=family;out.positionStatus=pf.state;
 const scope=profile?.identity, posIdentity=positionResult.identity;
 if(!scope||!posIdentity||!txt(scope.name)||!["name","season","teamStage","playerId","membershipId","caseId"].every(k=>Object.hasOwn(scope,k)&&Object.hasOwn(posIdentity,k)&&scope[k]===posIdentity[k])||!txt(scope.season)||!txt(scope.teamStage))return fail("IDENTITY_SCOPE");
 const rows=config.identities.filter(r=>r.position===family),selectors=new Map(rows.flatMap(r=>r.conditions.map(c=>[c.id,r.id]))),records=profile.evidenceRecords??[],attrs=profile.attributes??{};
 if(!Array.isArray(records)||!attrs||typeof attrs!=="object"||Array.isArray(attrs))return fail("INPUT_CONTRACT");
 for(const [k,v] of Object.entries(attrs))if(!config.attributes.includes(k)||v!=null&&(typeof v!=="number"||!Number.isFinite(v)||v<0||v>99))out.errors.push("INVALID_ATTRIBUTE:"+k);
 if(profile.mode!==undefined&&!["SYNTHETIC_TEST","REAL_REVIEW"].includes(profile.mode))return fail("INPUT_MODE");
 const byId=new Map(),groupEpisode=new Map(),episodeGroup=new Map(),sourceEpisode=new Map(),usable=[];
 for(const r of records){
  if(!r||!txt(r.id)||!selectors.has(r.selector)||!txt(r.groupId)||!txt(r.episodeId)||!txt(r.sourceId)||!txt(r.sourceLocator)||r.season!==scope.season||r.teamStage!==scope.teamStage||!txt(r.observation)||!txt(r.sampleScope)||!["SUPPORTS","CONTRADICTS","NEUTRAL"].includes(r.polarity)||!["HIGH","MEDIUM","LOW","UNKNOWN"].includes(r.confidence)||!["ADEQUATE","INADEQUATE","UNKNOWN"].includes(r.opportunity)||!["OBSERVATION","SYNTHETIC","AUDIT_ONLY"].includes(r.kind)||!r.translation||!["zone","mechanism","responsibility","transfer","counterEvidence"].every(k=>txt(r.translation[k]))){out.errors.push("EVIDENCE_CONTRACT:"+String(r?.id));continue;}
  if(byId.has(r.id)){if(JSON.stringify(byId.get(r.id))!==JSON.stringify(r))out.errors.push("DUPLICATE_CONFLICT:"+r.id);continue;}
  byId.set(r.id,r);
  const sourceKey=r.sourceId+"|"+r.sourceLocator;
  if(groupEpisode.has(r.groupId)&&groupEpisode.get(r.groupId)!==r.episodeId||episodeGroup.has(r.episodeId)&&episodeGroup.get(r.episodeId)!==r.groupId||sourceEpisode.has(sourceKey)&&sourceEpisode.get(sourceKey)!==r.episodeId){out.errors.push("INDEPENDENCE_CONFLICT:"+r.id);continue;}
  groupEpisode.set(r.groupId,r.episodeId);episodeGroup.set(r.episodeId,r.groupId);sourceEpisode.set(sourceKey,r.episodeId);
  if(r.kind==="AUDIT_ONLY"||r.kind==="SYNTHETIC"&&profile.mode!=="SYNTHETIC_TEST"||r.kind==="OBSERVATION"&&profile.mode==="SYNTHETIC_TEST")continue;
  if(["HIGH","MEDIUM"].includes(r.confidence)&&r.opportunity==="ADEQUATE")usable.push(r);
 }
 if(out.errors.length){out.status="INPUT_REVIEW_REQUIRED";return fail("INVALID_EVIDENCE_OR_ATTRIBUTES");}
 for(const row of rows){
  const conditions=row.conditions.map(c=>{
   const ev=usable.filter(r=>r.selector===c.id);
   const positive=ev.filter(r=>r.polarity==="SUPPORTS"),negative=ev.filter(r=>r.polarity==="CONTRADICTS");
   const independent=x=>new Set(x.map(r=>r.episodeId)).size>=config.policy.minimumIndependentEpisodes&&new Set(x.map(r=>r.groupId)).size>=config.policy.minimumIndependentGroups;
   const state=positive.length&&negative.length?"CONFLICT":independent(positive)?"SUPPORTED":independent(negative)?"CONTRADICTED":"UNKNOWN";
   return {id:c.id,state,positive:positive.map(r=>r.id),negative:negative.map(r=>r.id)};
  });
  const state=conditions.some(c=>c.state==="CONFLICT")?"CONFLICT":conditions.some(c=>c.state==="CONTRADICTED")?"CONTRADICTED":conditions.every(c=>c.state==="SUPPORTED")?"SUPPORTED":"UNRESOLVED";
  const fitRow=fit.rows.find(r=>r.id===row.id),vector=comparison.rows.find(r=>r.id===row.id);
  out.candidates.push({id:row.id,mechanism:row.mechanism,state,conditions,fit:fitInterval(fitRow,attrs,config.policy.fitWeights),comparativeVector:vector.cells.map(c=>c.grade),priorityRival:row.priorityRival});
  if(state==="UNRESOLVED"||state==="CONFLICT")out.research.push({id:row.id,selectors:conditions.filter(c=>["UNKNOWN","CONFLICT"].includes(c.state)).map(c=>c.id),priorityRival:row.priorityRival});
 }
 const supported=out.candidates.filter(c=>c.state==="SUPPORTED");
 const unresolved=out.candidates.filter(c=>["UNRESOLVED","CONFLICT"].includes(c.state));
 if(supported.length===1&&!unresolved.length){out.computational={state:"IDENTITY_CANDIDATE",candidate:supported[0].id,reasons:[]};out.status=pf.state==="PROVISIONAL_BRANCH_ONLY"?"PROVISIONAL_CANDIDATE":"CANDIDATE_PENDING_RATIFICATION";}
 else out.computational.reasons.push(supported.length>1?"MULTIPLE_SUPPORTED":supported.length===0?"NO_SUPPORTED_IDENTITY":"RIVALS_UNRESOLVED");
 // Fit ordering is diagnostic only; overlapping intervals are not tie-breakers.
 out.fitDiagnostic=out.candidates.map(c=>({id:c.id,...c.fit})).sort((a,b)=>b.lower-a.lower||a.id.localeCompare(b.id));
 out.fitDiagnostic.forEach(c=>{c.robustLeader=out.fitDiagnostic.every(o=>o.id===c.id||c.lower>o.upper+config.policy.fitTieTolerance)});
 if(expert){
  const c=out.candidates.find(x=>x.id===expert.id),reasons=[];
  if(!c){out.expert={state:"BLOCKED_PROPOSAL",candidate:null,reasons:["OUTSIDE_PRIMARY_FAMILY"]};}
  else{
   if(!txt(expert.author)||!txt(expert.rationale)||!txt(expert.counterEvidence)||!Array.isArray(expert.evidenceIds))reasons.push("EXPERT_CONTRACT");
   if(c.state!=="SUPPORTED")reasons.push("CORE_UNRESOLVED");
   const links=new Set(Array.isArray(expert.evidenceIds)?expert.evidenceIds:[]);
   if(!c.conditions.every(x=>x.positive.length>=2&&x.positive.every(id=>links.has(id)))||[...links].some(id=>!byId.has(id)||selectors.get(byId.get(id).selector)!==c.id||!usable.some(r=>r.id===id)))reasons.push("EXPERT_EVIDENCE_LINK");
   out.expert={state:reasons.length?"INCOMPLETE_PROPOSAL":"PENDING_RATIFICATION",candidate:c.id,reasons};
  }
 }
 out.comparison=out.expert.state==="NOT_REQUESTED"?"NOT_REQUESTED":out.expert.state==="BLOCKED_PROPOSAL"?"EXPERT_BLOCKED":out.expert.state!=="PENDING_RATIFICATION"?(out.computational.candidate&&out.expert.candidate!==out.computational.candidate?"UNRESOLVED_EXPERT_DISAGREEMENT":"EXPERT_INCOMPLETE"):!out.computational.candidate?"COMPUTATIONAL_ABSTENTION":out.expert.candidate===out.computational.candidate?"AGREE":"DISAGREE";
 if(["DISAGREE","UNRESOLVED_EXPERT_DISAGREEMENT"].includes(out.comparison))out.status="CHANNEL_DISAGREEMENT";
 if(profile.mode==="SYNTHETIC_TEST")out.synthetic=true;
 return out;
}
