export function assignPosition(profile,expert,deps){
 const {sc,ph,vc,contract,policy,supplement,debt,scorePosition,recommendVersatility,evidencePriorities}=deps;
 const positions=["BA","ES","AL","AP","P"],errors=[],warnings=[],text=v=>typeof v==="string"&&v.trim().length>0,nullableText=v=>v===null||text(v),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),identity=profile.identity??{},assessments=profile.assessments??[],records=profile.evidenceRecords??[];
 const out={version:contract.version,identity:{...identity},status:"REVIEW_REQUIRED",errors,warnings,exploratory:null,computational:{state:"NO_DIAGNOSTIC",diagnostic:null},expert:{state:"NOT_REQUESTED",positions:[],reasons:[],ratificationRequired:[]},protectedField:null,comparison:null,research:null,publication:{allowed:false,bulkAllowed:false,openDebts:(debt.debts??[]).filter(d=>d.status!=="RESOLVED").map(d=>d.id),reason:"READ_ONLY_F2_7; F6/F7_AND_DEBT_GATE"},f3:{state:"NO_POSITION_INPUT",positions:[],archetypePrefixes:[]}};
 if(!text(identity.name)||!text(identity.season)||!text(identity.teamStage)||!["playerId","membershipId","caseId"].every(k=>nullableText(identity[k])))errors.push("IDENTITY_CONTRACT");
 if(!["ELIGIBLE","EXCLUDED","REVIEW_REQUIRED"].includes(profile.eligibility))errors.push("ELIGIBILITY_CONTRACT");
 const forbidden=["positions","approvedPositions","legacyPositions","ovr","pot","expected","archetype","attributes","teamNeeds","approved","ratification","override"];
 // Reject direct conversion-label inputs; team needs cannot influence a result.
 if(forbidden.some(k=>Object.prototype.hasOwnProperty.call(profile,k)))errors.push("FORBIDDEN_CONVERSION_INPUT");
 if(!Array.isArray(assessments)||!Array.isArray(records)){errors.push("ARRAY_CONTRACT");return out;}
 const selectors=new Set(sc.routes.flatMap(r=>[...r.core,...r.support])),byId=new Map(),byKey=new Map(),groupEpisode=new Map(),positive=new Map();
 for(const r of records){
  if(!r||!text(r.id)||!text(r.groupId)||!selectors.has(r.primaryKey)||!text(r.sourceId)||!text(r.sourceLocator)||r.season!==identity.season||r.teamStage!==identity.teamStage||!text(r.observation)||!text(r.sampleScope)||!["SUPPORTS","CONTRADICTS","NEUTRAL"].includes(r.polarity)||!["HIGH","MEDIUM","LOW","UNKNOWN"].includes(r.confidence)||!nullableText(r.episodeId)||!["ADEQUATE","INADEQUATE","UNKNOWN"].includes(r.opportunity)||!r.translation||!Object.keys(contract.input.translation).every(k=>Object.prototype.hasOwnProperty.call(r.translation,k)&&nullableText(r.translation[k]))){errors.push("EVIDENCE_CONTRACT:"+String(r?.id));continue;}
  if(byId.has(r.id)&&!same(byId.get(r.id),r)){errors.push("DUPLICATE_EVIDENCE_CONFLICT:"+r.id);continue;}
  byId.set(r.id,r);
  if(r.episodeId&&groupEpisode.has(r.groupId)&&groupEpisode.get(r.groupId)!==r.episodeId)errors.push("GROUP_EPISODE_CONFLICT:"+r.groupId);
  if(r.episodeId)groupEpisode.set(r.groupId,r.episodeId);
 }
 const roleLower=a=>!a||a.role==null||!contract.exploratory.confidence.includes(a.confidence)?null:Math.max(0,a.role-(a.confidence==="MEDIUM"?1:0));
 const confidenceRank={UNKNOWN:0,LOW:1,MEDIUM:2,HIGH:3};
 for(const a of assessments){
  if(!a||!selectors.has(a.key)||!(a.role===null||Number.isInteger(a.role)&&a.role>=0&&a.role<=4)||!(a.confidence in confidenceRank)||!Array.isArray(a.evidence)){errors.push("ASSESSMENT_CONTRACT:"+String(a?.key));continue;}
  const ev=[];
  for(const e of a.evidence){const r=byId.get(e.id);if(!r||r.primaryKey!==a.key||e.primaryKey!==a.key||r.groupId!==e.groupId||r.episodeId!==(e.episodeId??null)||r.opportunity!==e.opportunity){errors.push("EVIDENCE_LINK:"+a.key+":"+String(e.id));continue;}ev.push(r);}
  const adequatelyTranslated=r=>text(r.translation.mechanism)&&text(r.translation.responsibility)&&text(r.translation.transfer);
  const supported=ev.filter(r=>r.polarity==="SUPPORTS"&&adequatelyTranslated(r));
  if(a.role>0&&!supported.length)errors.push("POSITIVE_ROLE_WITHOUT_TRANSLATED_EVIDENCE:"+a.key);
  if(a.role===0&&!ev.some(r=>r.polarity==="CONTRADICTS"&&r.opportunity==="ADEQUATE"&&text(r.translation.mechanism)&&text(r.translation.responsibility)&&text(r.translation.counterEvidence)))errors.push("ABSENCE_WITHOUT_OPPORTUNITY:"+a.key);
  const backing=a.role===0?ev.filter(r=>r.polarity==="CONTRADICTS"&&r.opportunity==="ADEQUATE"):supported;
  if(a.role!==null&&backing.length&&Math.max(...backing.map(r=>confidenceRank[r.confidence]))<confidenceRank[a.confidence])errors.push("ASSESSMENT_CONFIDENCE_EXCEEDS_EVIDENCE:"+a.key);
  // Contradictory evidences require explicit review rather than silently selecting one.
  if(a.role>0&&ev.some(r=>r.polarity==="CONTRADICTS"&&r.opportunity==="ADEQUATE"))warnings.push("COUNTEREVIDENCE_REVIEW:"+a.key);
  const old=byKey.get(a.key);
  if(old&&!same([old.role,old.confidence,old.capacity??null,old.execution??null],[a.role,a.confidence,a.capacity??null,a.execution??null]))errors.push("CONFLICTING_ASSESSMENT:"+a.key);
  if(!old)byKey.set(a.key,a);
  positive.set(a.key,[...new Map([...(positive.get(a.key)??[]),...supported].map(r=>[r.id,r])).values()]);
 }
 const references=[...(policy.allowlist??[]).filter(x=>x.field==="positions"&&x.playerId&&x.membershipId&&identity.playerId===x.playerId&&identity.membershipId===x.membershipId&&identity.season===x.season&&identity.name===x.name),...(supplement.entries??[]).filter(x=>x.field==="positions"&&x.status==="APPROVED_USER_POSITION_FIELD"&&identity.caseId===x.caseId&&identity.name===x.name&&identity.season===x.season&&identity.teamStage===x.team&&identity.playerId===null&&identity.membershipId===null)];
 if(references.length){if(references.some(x=>!same(x.value,references[0].value)))errors.push("APPROVED_REFERENCE_CONFLICT");else out.protectedField={positions:references[0].value,decisionIds:references.map(x=>x.decisionId),scope:"POSITIONS_ONLY",linkStatus:references[0].linkStatus??"CANONICAL_IDS_MATCH",note:"Read-only approved label, not a model result; no inheritance to other fields."};}
 if(errors.length){out.status="INPUT_REVIEW_REQUIRED";return out;}
 const clean={eligibility:profile.eligibility,heightRealCm:profile.heightRealCm,assessments,materialConflict:profile.materialConflict===true||warnings.some(x=>x.startsWith("COUNTEREVIDENCE_REVIEW:"))};
 const v=recommendVersatility(clean,sc,ph,vc,scorePosition),s=v.scoring;
 let state=s.status==="EXCLUDED"?"EXCLUDED":v.complete?"COMPLETE_CANDIDATE":v.reasons.includes("THIRD_REQUIRES_RATIFICATION")?"TERTIARY_PENDING":s.recommendation?"PRIMARY_CANDIDATE":"REVIEW_REQUIRED";
 out.computational={state,diagnostic:v};
 if(s.status==="EXCLUDED"){out.status="EXCLUDED";if(out.protectedField)out.status="PROTECTED_FIELD_CONFLICT";if(expert)out.expert={state:"BLOCKED_PROPOSAL",positions:expert.positions??[],reasons:["INELIGIBLE"],ratificationRequired:[]};return out;}
 const ranked=s.candidates.filter(c=>c.grade!=="X"),top=Math.max(...ranked.map(c=>c.lower)),leaders=ranked.filter(c=>top>0&&c.lower===top);
 function qualifyingCore(route){return route?.core.filter(k=>roleLower(byKey.get(k))>=contract.exploratory.minimumCoreRoleLower&&(positive.get(k)??[]).length>0)??[];}
 if(s.errors.length||s.conflicts.length){out.status="INPUT_REVIEW_REQUIRED";out.errors.push(...s.errors,...s.conflicts.map(x=>"SCORING_CONFLICT:"+x));return out;}
 if(leaders.length===1){const c=leaders[0],r=sc.routes.find(x=>x.id===c.leadingRoute);const core=qualifyingCore(r);if(core.length&&!clean.materialConflict)out.exploratory={position:c.position,route:r.id,coreSelectors:core,lower:c.lower,upper:c.upper,grade:c.grade,status:"NON_BINDING_SIGNAL",physicalReview:["E","R","U"].includes(c.grade)};}
 out.research=evidencePriorities(clean,v,sc);out.research.presentationSignal=out.exploratory?.position??null;
 if(expert){
  const list=expert.positions??[],e={state:"INCOMPLETE_PROPOSAL",positions:list,reasons:[],ratificationRequired:["EXPERT_POSITION_FIELD"],author:expert.author??null,rationale:expert.rationale??null,arguments:expert.positionArguments??[]};out.expert=e;
  if(!Array.isArray(list)||list.length<1||list.length>3||new Set(list).size!==list.length||!list.every(p=>positions.includes(p))){e.state="BLOCKED_PROPOSAL";e.reasons.push("INVALID_POSITION_LIST");}
  else if(profile.eligibility!=="ELIGIBLE"){e.state="BLOCKED_PROPOSAL";e.reasons.push("ELIGIBILITY_UNRESOLVED");}
  else {
   const used=new Set();
   if(!text(expert.author)||!text(expert.rationale)||!Array.isArray(expert.positionArguments)||expert.positionArguments.length!==list.length)e.reasons.push("ARGUMENT_CONTRACT");
   if(clean.materialConflict)e.reasons.push("MATERIAL_CONFLICT");
   // Expert route evidence can be non-numeric and incomplete, but cannot certify a list.
   for(let i=0;i<list.length;i++){
    const p=list[i],c=s.candidates.find(x=>x.position===p),a=Array.isArray(expert.positionArguments)?expert.positionArguments.find(x=>x.position===p):null,r=sc.routes.find(x=>x.id===a?.routeId&&x.position===p);
    if(c.grade==="X"){e.state="BLOCKED_PROPOSAL";e.reasons.push("PHYSICAL_EXCLUSION:"+p);}
    if(c.grade==="U")e.reasons.push("HEIGHT_UNCERTAINTY:"+p);
    if(["E","R"].includes(c.grade)){e.ratificationRequired.push("PHYSICAL_EXCEPTION:"+p);}
    if(i===2)e.ratificationRequired.push("THIRD_POSITION:"+p);
    if(!a||!r||!text(a.rationale)||!text(a.sustainability)||!text(a.physicalRationale)||!text(a.counterEvidence)||!Array.isArray(a.evidenceIds)){e.reasons.push("POSITION_ARGUMENT:"+p);continue;}
    const ev=a.evidenceIds.map(id=>byId.get(id));if(ev.some(x=>!x)){e.reasons.push("UNKNOWN_EXPERT_EVIDENCE:"+p);continue;}
    const allKeys=new Set([...r.core,...r.support]),admissible=ev.filter(x=>allKeys.has(x.primaryKey)&&x.polarity==="SUPPORTS"&&(positive.get(x.primaryKey)??[]).some(z=>z.id===x.id)&&roleLower(byKey.get(x.primaryKey))>=2);
    const fresh=admissible.filter(x=>!used.has(x.groupId));
    if(!fresh.some(x=>r.core.includes(x.primaryKey)))e.reasons.push("EXPERT_CORE_OR_INDEPENDENCE_MISSING:"+p);
    if(i>0){const rule=i===1?vc.secondary:vc.tertiary,usable=fresh.filter(x=>x.episodeId&&x.opportunity==="ADEQUATE"&&byKey.get(x.primaryKey)?.capacity>=vc.minimumCapacity&&byKey.get(x.primaryKey)?.execution>=vc.minimumExecution);
     let witness=null;const unique=[...new Map(usable.map(x=>[x.id,x])).values()].sort((a,b)=>a.id.localeCompare(b.id));function find(start,chosen){if(witness)return;if(chosen.length===rule.minimumGroups){if(new Set(chosen.map(x=>x.episodeId)).size>=rule.minimumEpisodes&&new Set(chosen.map(x=>x.primaryKey)).size>=rule.minimumSelectors&&chosen.some(x=>r.core.includes(x.primaryKey))&&(i!==2||chosen.some(x=>r.support.includes(x.primaryKey))))witness=chosen;return;}for(let k=start;k<unique.length;k++){if(chosen.some(x=>x.groupId===unique[k].groupId))continue;find(k+1,[...chosen,unique[k]]);if(witness)return;}}find(0,[]);if(!witness)e.reasons.push("EXPERT_SUSTAINABILITY_UNRESOLVED:"+p);
    }
    for(const x of admissible)used.add(x.groupId);
   }
   if(e.state!=="BLOCKED_PROPOSAL"&&!e.reasons.length)e.state="PENDING_RATIFICATION";
  }
 }
 const proposed=Array.isArray(out.expert.positions)?out.expert.positions:[],comp=v.proposedPositions;
 out.comparison={expertVsComputational:!expert?"NOT_REQUESTED":!comp.length?"COMPUTATIONAL_ABSTENTION":v.complete?(same(proposed,comp)?"AGREE_COMPLETE":"DISAGREE_COMPLETE"):(same(proposed.slice(0,comp.length),comp)?"AGREE_PREFIX":"DISAGREE_PREFIX"),protectedVsExpert:!out.protectedField||!expert?"NOT_COMPARABLE":same(out.protectedField.positions,proposed)?"MATCH":"CONFLICT",protectedVsComputational:!out.protectedField||!comp.length?"NOT_COMPARABLE":v.complete?(same(out.protectedField.positions,comp)?"MATCH":"CONFLICT"):(same(out.protectedField.positions.slice(0,comp.length),comp)?"MATCH_PREFIX":"CONFLICT")};
 if(out.protectedField){const invalid=out.protectedField.positions.some(p=>s.candidates.find(c=>c.position===p)?.grade==="X");out.status=invalid||Object.values(out.comparison).includes("CONFLICT")?"PROTECTED_FIELD_CONFLICT":"PROTECTED_FIELD_RETAINED";if(out.status!=="PROTECTED_FIELD_CONFLICT")out.f3={state:"APPROVED_POSITION_FIELD_ONLY",positions:out.protectedField.positions,archetypePrefixes:[out.protectedField.positions[0]+"-"]};}
 else if(out.comparison.expertVsComputational.startsWith("DISAGREE"))out.status="CHANNEL_DISAGREEMENT";
 else if(out.expert.state==="BLOCKED_PROPOSAL")out.status="REVIEW_REQUIRED";
 else if(out.expert.state==="PENDING_RATIFICATION"){out.status="EXPERT_PENDING_RATIFICATION";out.f3={state:"PROVISIONAL_BRANCH_ONLY",positions:proposed,archetypePrefixes:[proposed[0]+"-"]};}
 else if(v.complete){out.status="COMPUTATIONAL_CANDIDATE";out.f3={state:"PROVISIONAL_BRANCH_ONLY",positions:comp,archetypePrefixes:[comp[0]+"-"]};}
 else out.status="REVIEW_REQUIRED";
 return out;
}
