// R3 mechanism selector. No ratings, no automatic inference from identity or fit.
const text=x=>typeof x==="string"&&x.trim().length>0;
export function operationalArchetype(vector,position,proposal,config){
 const errors=[],fail=()=>({status:"REVIEW_REQUIRED",selected:null,proposed:null,errors,publication:false});
 if(!vector||!position||position.errors?.length||!position.proposed||!proposal||proposal.caseId!==vector.identity?.caseId)return {...fail(),errors:["POSITION_OR_IDENTITY_GATE"]};
 for(const k of ["authority","approved","override","publication","selected","legacy","ovr","pot","fit"])if(Object.hasOwn(proposal,k))errors.push("FORBIDDEN_INPUT:"+k);
 const family=config.identities.filter(a=>a.position===position.proposed.position),a=family.find(a=>a.id===proposal.archetypeId);
 if(!a||!Array.isArray(proposal.conditions)||!Array.isArray(proposal.rivals)||![proposal.rationale,proposal.adjudicator,proposal.counterEvidence].every(text))return {...fail(),errors:["ARCHETYPE_CONTRACT"]};
 const sig=new Map();for(const i of vector.indicatorVector)for(const s of i.signals??[]){const v=sig.get(s.observationId)??[];v.push({...s,indicator:i.id});sig.set(s.observationId,v);}
 const ids=a.conditions.map(c=>c.id);
 if(proposal.conditions.length!==ids.length||new Set(proposal.conditions.map(c=>c.id)).size!==ids.length||proposal.conditions.some(c=>!ids.includes(c.id)||!config.policy.conditionStates.includes(c.state)||!text(c.rationale)||!Array.isArray(c.evidenceIds)||c.evidenceIds.some(id=>!sig.has(id))))errors.push("CONDITION_CONTRACT");
 const linked=c=>c.evidenceIds.some(id=>sig.get(id)?.some(s=>s.kind==="PRIMARY"&&s.polarity==="SUPPORTS"&&["E1","E2"].includes(s.documentaryTier)));
 if(proposal.conditions.some(c=>["SUPPORTED_TRANSFER","PLAUSIBLE_TRANSFER"].includes(c.state)&&!linked(c)))errors.push("CONDITION_EVIDENCE_REQUIRED");
 if(!proposal.rivals.length||new Set(proposal.rivals.map(r=>r.id)).size!==proposal.rivals.length||proposal.rivals.some(r=>r.id===a.id||!family.some(x=>x.id===r.id)||!text(r.rationale)))errors.push("RIVAL_CONTRAST");
 if(errors.length)return fail();
 const supported=proposal.conditions.filter(c=>c.state==="SUPPORTED_TRANSFER").length,contradicted=proposal.conditions.some(c=>c.state==="CONTRADICTED"),reasons=[];
 if(!supported)reasons.push("NO_SUPPORTED_DEFINING_MECHANISM");
 if(contradicted)reasons.push("CONTRADICTED_DEFINING_MECHANISM");
 if(position.selected[0]!==a.position)reasons.push("POSITION_NOT_SELECTED");
 const selected=reasons.length?null:a.id;
 return {status:selected?"PROVISIONAL_ARCHETYPE":position.status==="CONDITIONAL_POSITION"?"CONDITIONAL_ARCHETYPE":"REVIEW_REQUIRED",selected,proposed:a.id,mechanism:a.mechanism,confidence:proposal.conditions.every(c=>c.state==="SUPPORTED_TRANSFER")&&position.proposed.confidence==="MEDIUM"?"MEDIUM":"LOW",conditions:proposal.conditions,rivals:proposal.rivals,familyReview:family.map(x=>({id:x.id,state:x.id===a.id?"PROPOSED":proposal.rivals.some(r=>r.id===x.id)?"COMPARED":"NOT_REVIEWED"})),fit:null,reasons,errors:[],publication:false};
}
