export function recommendVersatility(profile,scoringConfig,physical,config,scorePosition){
 const primary=scorePosition(profile,scoringConfig,physical),result={status:"REVIEW_REQUIRED",primaryStatus:primary.status,primary:primary.recommendation,proposedPositions:[],complete:false,alternatives:[],reasons:[],scoring:primary};
 if(primary.status==="EXCLUDED"){result.status="EXCLUDED";return result;}
 if(primary.status!=="PRIMARY_CANDIDATE"){result.reasons=["PRIMARY_UNRESOLVED"];return result;}
 const lead=primary.candidates.find(c=>c.position===primary.recommendation),byKey=new Map(),groupsMeta=new Map(),evidenceMeta=new Map(),bad=new Set();
 for(const a of profile.assessments??[]){
  if(!byKey.has(a.key))byKey.set(a.key,{...a,evidence:[]});
  const rec=byKey.get(a.key);
  for(const e of a.evidence??[]){if(e.primaryKey!==a.key||typeof e.id!=="string"||!e.id)continue;const g=e.groupId??e.id;if(typeof g!=="string"||!g)continue;
   if(e.episodeId&&groupsMeta.has(g)&&groupsMeta.get(g)!==e.episodeId)bad.add(g);
   if(e.episodeId)groupsMeta.set(g,e.episodeId);
   const meta=JSON.stringify([a.key,g,e.episodeId??null,e.opportunity??null,typeof e.groupId==='string'&&!!e.groupId]);if(evidenceMeta.has(e.id)&&evidenceMeta.get(e.id)!==meta)bad.add(g);evidenceMeta.set(e.id,meta);
   if(!rec.evidence.some(x=>x.id===e.id))rec.evidence.push({...e,groupId:g,explicitGroup:typeof e.groupId==='string'&&!!e.groupId});
  }
 }
 if(bad.size){result.reasons=["GROUP_EPISODE_CONFLICT"];return result;}
 const roleLower=a=>!a||a.role==null||!config.confidence.includes(a.confidence)?null:Math.max(0,a.role-(a.confidence==="MEDIUM"?1:0));
 const good=a=>roleLower(a)!==null&&roleLower(a)>=config.minimumRoleLower&&a.capacity!=null&&a.capacity>=config.minimumCapacity&&a.execution!=null&&a.execution>=config.minimumExecution;
 const reserve=new Set();
 const lr=lead.routes.find(r=>r.id===lead.leadingRoute);
 for(const key of [lr.bestLowerPair.core,lr.bestLowerPair.support]){const a=byKey.get(key);if(a&&roleLower(a)>0)for(const e of a.evidence)reserve.add(e.groupId);}
 const groupRecords=(key,used)=>{const a=byKey.get(key);if(!good(a))return [];return a.evidence.filter(e=>e.explicitGroup&&typeof e.episodeId==="string"&&e.episodeId&&e.opportunity===config.contextEvidence.opportunity&&!used.has(e.groupId)).map(e=>({group:e.groupId,episode:e.episodeId,key}));};
 const choose=(records,requiredKeys,rule)=>{const list=[...new Map(records.map(x=>[x.group+"|"+x.key,x])).values()].sort((a,b)=>(a.group+"|"+a.key).localeCompare(b.group+"|"+b.key));let found=null;
  function walk(start,chosen){if(found)return;if(chosen.length===rule.minimumGroups){if(new Set(chosen.map(x=>x.episode)).size>=rule.minimumEpisodes&&new Set(chosen.map(x=>x.key)).size>=rule.minimumSelectors&&requiredKeys.every(k=>chosen.some(x=>x.key===k)))found=chosen;return;}for(let i=start;i<list.length;i++){if(chosen.some(x=>x.group===list[i].group))continue;walk(i+1,[...chosen,list[i]]);if(found)return;}}walk(0,[]);return found;};
 function assess(c,level,used){
  const rule=config[level],base={position:c.position,grade:c.grade,lower:c.lower,upper:c.upper,level,route:null,witness:[],reasons:[]};
  if(c.grade==="X")return {...base,state:"EXCLUDED",reasons:["PHYSICAL_EXCLUSION"]};
  const routes=scoringConfig.routes.filter(r=>r.position===c.position),cores=routes.flatMap(r=>r.core),known=cores.map(k=>roleLower(byKey.get(k))),situational=known.every(v=>v!==null&&v<2)&&known.some(v=>v===1);
  if(c.upper<rule.minimumLower||lead.lower-c.upper>rule.maximumGap)return {...base,state:situational?"SITUATIONAL":"NOT_SUPPORTED",reasons:[situational?"DOCUMENTED_OCCASIONAL_CORE":"UPPER_BOUND_OR_GAP_BELOW_REQUIREMENT"]};
  if(c.lower<rule.minimumLower||lead.upper-c.lower>rule.maximumGap)return {...base,state:"REVIEW_REQUIRED",reasons:["UNCERTAIN_SCORE_OR_GAP"]};
  if(["E","R","U"].includes(c.grade))return {...base,state:"REVIEW_REQUIRED",reasons:["PHYSICAL_REVIEW"]};
  let bestWitness=null;
  for(const r of routes){
   const rr=c.routes.find(x=>x.id===r.id),pen=scoringConfig.physicalPenalty[c.grade],routeLower=Math.max(0,rr.lower-pen);
   if(routeLower<rule.minimumLower||lead.upper-routeLower>rule.maximumGap)continue;
   // Only use qualifying evidence on the same route; require qualifying score-bearing pair, not unrelated route.
   for(const core of r.core){const a=byKey.get(core);if(!good(a))continue;
    const ar=scoringConfig.roleMap[roleLower(a)];
    for(const support of [...r.support,null]){const b=byKey.get(support);if(support&&!good(b))continue;
     const br=support?scoringConfig.roleMap[roleLower(b)]:0;
     if(support&&a.evidence.some(x=>b.evidence.some(y=>x.groupId===y.groupId)))continue;
     const witnessScore=Math.max(0,scoringConfig.coreWeight*ar+scoringConfig.supportWeight*br-pen);
     if(witnessScore<rule.minimumLower||lead.upper-witnessScore>rule.maximumGap)continue;
     const records=[...groupRecords(core,used),...(support?groupRecords(support,used):[])];
     // At least one admissible group must support each nonzero score-bearing selector.
     const witness=choose(records,support?[core,support]:[core],rule);
     if(!witness||!witness.some(x=>x.key===core)||(support&&!witness.some(x=>x.key===support)))continue;
     const candidate={...base,state:level==="tertiary"?"TERTIARY_REVIEW":"SUSTAINABLE",route:r.id,witness,witnessScore,reasons:level==="tertiary"?["THIRD_REQUIRES_RATIFICATION"]:[]};
     if(!bestWitness||candidate.witnessScore>bestWitness.witnessScore)bestWitness=candidate;
    }
   }
  }
  return bestWitness??{...base,state:"REVIEW_REQUIRED",reasons:["SUSTAINABILITY_OR_INDEPENDENCE_NOT_ESTABLISHED"]};
 }
 result.proposedPositions=[lead.position];
 const others=primary.candidates.filter(c=>c.position!==lead.position);
 const sec=others.map(c=>assess(c,"secondary",reserve));
 const supported=sec.filter(a=>a.state==="SUSTAINABLE").sort((a,b)=>b.witnessScore-a.witnessScore||b.upper-a.upper||a.position.localeCompare(b.position));
 const pending=sec.filter(a=>a.state==="REVIEW_REQUIRED");
 result.alternatives=sec;
 if(!supported.length){result.complete=pending.length===0;result.status=result.complete?"SPECIALIST_CANDIDATE":"REVIEW_REQUIRED";if(pending.length)result.reasons.push("ALTERNATIVE_PENDING");return result;}
 const second=supported[0];
 if([...supported.slice(1),...pending].some(a=>a.upper>=second.witnessScore)){
  result.reasons.push("SECONDARY_ORDER_UNRESOLVED");return result;
 }
 result.proposedPositions.push(second.position);second.witness.forEach(w=>reserve.add(w.group));
 const remain=others.filter(c=>c.position!==second.position);
 const third=remain.map(c=>assess(c,"tertiary",reserve));
 result.tertiaryAssessments=third;
 const eligible=third.filter(a=>a.state==="TERTIARY_REVIEW").sort((a,b)=>b.witnessScore-a.witnessScore||b.upper-a.upper||a.position.localeCompare(b.position));
 const tPending=third.filter(a=>a.state==="REVIEW_REQUIRED");
 if(!eligible.length){
  // A secondary-qualified but not third-qualified position is not automatically a third.
  result.complete=!tPending.length;
  result.status=result.complete?"DUAL_CANDIDATE":"REVIEW_REQUIRED";
  if(tPending.length)result.reasons.push("TERTIARY_PENDING");
  return result;
 }
 const t=eligible[0];
 if([...eligible.slice(1),...tPending].some(a=>a.upper>=t.witnessScore)){result.reasons.push("TERTIARY_ORDER_UNRESOLVED");return result;}
 result.proposedPositions.push(t.position);result.status="REVIEW_REQUIRED";result.reasons.push("THIRD_REQUIRES_RATIFICATION");
 if(eligible.length>1)result.reasons.push("OVERFLOW_ALTERNATIVES");
 if(tPending.length)result.reasons.push("TERTIARY_PENDING");
 return result;
}
