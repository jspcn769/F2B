// R3 RC1. Explicit expert choice, deterministic structural and physical validation.
const text=x=>typeof x==="string"&&x.trim().length>0;
const arr=Array.isArray;
export function physicalGrades(height,physical){
 const out={};const valid=height&&height.basis==="REPORTED"&&[height.value,height.lower,height.upper].every(x=>Number.isFinite(x)&&x>0)&&height.lower<=height.value&&height.value<=height.upper;
 for(const [p,rs] of Object.entries(physical.ranges)){
  if(!valid){out[p]={grades:["U"],point:"U",status:"REVIEW_REQUIRED"};continue;}
  const contains=(r,x)=>(r.minRealCm===null||x>r.minRealCm||x===r.minRealCm&&r.minInclusive)&&(r.maxRealCm===null||x<r.maxRealCm||x===r.maxRealCm&&r.maxInclusive);
  const hits=rs.filter(r=>{const lo=Math.max(height.lower,r.minRealCm??-Infinity),hi=Math.min(height.upper,r.maxRealCm??Infinity);return lo<hi||lo===hi&&contains(r,lo);});
  const grades=[...new Set(hits.map(r=>r.grade))],point=rs.find(r=>contains(r,height.value))?.grade??"U";
  out[p]={grades,point,status:grades.length!==1?"REVIEW_REQUIRED":grades[0]==="X"?"EXCLUDED":["N","V"].includes(grades[0])?"VIABLE":"REVIEW_REQUIRED"};
 }return out;
}
export function operationalPosition(vector,proposal,config,physical){
 const errors=[],fail=()=>({status:"REVIEW_REQUIRED",selected:[],proposed:null,errors,publication:false});
 if(!vector||!proposal||!["BRIDGE_READY","CONDITIONAL_BRIDGE_READY"].includes(vector.status)||vector.errors?.length||proposal.caseId!==vector.identity?.caseId||!arr(vector.indicatorVector)||!arr(proposal.alternatives)||!proposal.primary)return {...fail(),errors:["INPUT_CONTRACT"]};
 for(const k of ["authority","approved","override","publication","selected","legacy","ovr","pot"])if(Object.hasOwn(proposal,k))errors.push("FORBIDDEN_INPUT:"+k);
 if(vector.eligibility==="EXCLUDED")return {status:"EXCLUDED",selected:[],proposed:null,errors:["EXCLUDED_NO_CONVERSION"],publication:false};
 if(!["ELIGIBLE","REVIEW_REQUIRED"].includes(vector.eligibility))return {...fail(),errors:["ELIGIBILITY_CONTRACT"]};
 const grades=physicalGrades(vector.physical?.height,physical),signals=new Map();
 for(const i of vector.indicatorVector)for(const s of i.signals??[]){const old=signals.get(s.observationId)??[];old.push({...s,indicator:i.id});signals.set(s.observationId,old);}
 const route=config.routes.find(r=>r.id===proposal.primary.routeId&&r.position===proposal.primary.position);
 const validLinks=(p,r)=>{if(!arr(p.evidenceIds)||!p.evidenceIds.length||new Set(p.evidenceIds).size!==p.evidenceIds.length||p.evidenceIds.some(id=>!signals.has(id)))return {core:[],support:[],valid:false};
 const matching=(keys)=>p.evidenceIds.filter(id=>signals.get(id).some(s=>s.kind==="PRIMARY"&&s.polarity==="SUPPORTS"&&["E1","E2"].includes(s.documentaryTier)&&keys.some(k=>k.split("@")[0]===s.indicator)));
 return {core:matching(r.core),support:matching(r.support),valid:true};};
 const p=proposal.primary;
 if(!route||![p.rationale,p.sustainability,p.physicalRationale,p.contextRationale,p.counterEvidence,proposal.adjudicator].every(text)||!["STRUCTURAL_CANDIDATE","RECURRENT_CANDIDATE","SITUATIONAL","UNKNOWN"].includes(p.centrality)||!["LOW","MEDIUM"].includes(p.confidence))errors.push("PRIMARY_CONTRACT");
 const link=route?validLinks(p,route):{core:[],support:[],valid:false};
 if(!link.valid||!link.core.length&&!link.support.length)errors.push("ROUTE_EVIDENCE_REQUIRED");
 if(!grades[p.position]||grades[p.position].status==="EXCLUDED")errors.push("PHYSICAL_EXCLUSION");
 if(!proposal.alternatives.length||new Set(proposal.alternatives.map(a=>a.position)).size!==proposal.alternatives.length||proposal.alternatives.some(a=>a.position===p.position||!grades[a.position]||!text(a.rationale)||!["PLAUSIBLE","SITUATIONAL","UNSUPPORTED","PHYSICALLY_RESTRICTED"].includes(a.state)))errors.push("RIVAL_CONTRAST");
 if(errors.length)return fail();
 const selected=[],reasons=[];
 if(vector.eligibility!=="ELIGIBLE")reasons.push("ELIGIBILITY_PENDING");
 if(grades[p.position].status!=="VIABLE")reasons.push("PHYSICAL_REVIEW_REQUIRED");
 if(!link.core.length)reasons.push("SUPPORT_ONLY_ROUTE");
 if(!["STRUCTURAL_CANDIDATE","RECURRENT_CANDIDATE"].includes(p.centrality))reasons.push("ROLE_NOT_SUSTAINABLE");
 if(!reasons.length)selected.push(p.position);
 const secondary=proposal.secondary??null;let secondaryStatus=secondary?"REVIEW_REQUIRED":"NOT_PROPOSED";
 if(secondary){
  const sr=config.routes.find(r=>r.id===secondary.routeId&&r.position===secondary.position);
  const sl=sr?validLinks(secondary,sr):{valid:false,core:[]};
  const ep=ids=>new Set(ids.flatMap(id=>(signals.get(id)??[]).map(s=>s.episodeId??("UNDATED:"+id))));
  const pg=ep(p.evidenceIds),sg=ep(secondary.evidenceIds??[]);
  const scopeEvidence=(secondary.evidenceIds??[]).some(id=>(signals.get(id)??[]).some(s=>s.scope?.precision==="SEASON"));
  const distinct=arr(secondary.evidenceIds)&&secondary.evidenceIds.every(id=>!p.evidenceIds.includes(id))&&[...sg].every(g=>!pg.has(g));
  if(selected.length&&secondary.position!==p.position&&grades[secondary.position]?.status==="VIABLE"&&sl.valid&&sl.core.length&&distinct&&(sg.size>=2||scopeEvidence)&&["STRUCTURAL_CANDIDATE","RECURRENT_CANDIDATE"].includes(secondary.centrality)&&["LOW","MEDIUM"].includes(secondary.confidence)&&[secondary.rationale,secondary.sustainability,secondary.physicalRationale,secondary.contextRationale,secondary.counterEvidence].every(text)){selected.push(secondary.position);secondaryStatus="PROVISIONAL_SECONDARY";}
 }
 return {status:selected.length?"PROVISIONAL_POSITION":vector.eligibility!=="ELIGIBLE"?"CONDITIONAL_POSITION":"REVIEW_REQUIRED",selected,proposed:p,routeEvidence:link,grades,alternatives:proposal.alternatives,secondaryStatus,reasons,errors:[],physicalF2B:{heightCm:vector.physical.height.value==null?null:vector.physical.height.value+15,heightRangeCm:[vector.physical.height.lower,vector.physical.height.upper].map(x=>x==null?null:x+15),weightKg:vector.physical.weight.value==null?null:vector.physical.weight.value+7,weightRangeKg:[vector.physical.weight.lower,vector.physical.weight.upper].map(x=>x==null?null:x+7)},publication:false};
}
