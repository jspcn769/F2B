// R4 operational estimator. Human/AI semantic proposals, deterministic validation and aggregation.
const txt=x=>typeof x==="string"&&x.trim().length>0;
const arr=Array.isArray;
const integer=x=>Number.isInteger(x)&&x>=0&&x<=99;
const half=x=>Math.floor(x+0.5);
const rank={E0:0,E1:1,E2:2,E3:3};
export function estimateOperationalAttributes(input,config,r1,context){
 const errors=[],fail=()=>({status:"REVIEW_REQUIRED",attributes:[],m1:null,m2:null,errors,publication:false});
 if(!input||!context||input.caseId!==context.caseId||!arr(input.estimates)||!arr(input.definingFields)||!txt(input.adjudicator)||!txt(input.definingRationale))return {...fail(),errors:["INPUT_CONTRACT"]};
 if(!["R3_PROVISIONAL_READY","R3_CONDITIONAL_REVIEW"].includes(context.r3Status)||!["ELIGIBLE","REVIEW_REQUIRED"].includes(context.eligibility))return {...fail(),errors:["ELIGIBILITY_OR_HANDOFF"]};
 for(const k of ["ovr","pot","m2","legacy","authority","publication","override","selected","canonicalWrite"])if(Object.hasOwn(input,k))errors.push("FORBIDDEN_INPUT:"+k);
 const catalog=new Map(config.fields.map(a=>[a.id,a])),obs=new Map(context.observations.filter(o=>o.lane==="CURRENT_STAGE").map(o=>[o.id,o]));
 const components=config.m1.components,expected=[...catalog.keys()].filter(k=>k!=="M1").concat(components.map(c=>"M1:"+c)),def=new Set(input.definingFields);
 if(!def.size||def.size!==input.definingFields.length||[...def].some(k=>!expected.includes(k)))errors.push("DEFINING_CONTRACT");
 if(input.estimates.length!==expected.length||new Set(input.estimates.map(e=>e.fieldId)).size!==expected.length||input.estimates.some(e=>!expected.includes(e.fieldId)))errors.push("FIELD_COVERAGE");
 const rows=[];
 for(const e of input.estimates){
  const field=catalog.get(e.fieldId.split(":")[0]);if(!field)continue;
  const tier=r1.levels.find(t=>t.id===e.supportTier);
  if(!txt(e.rationale)||!txt(e.counterEvidence)||!txt(e.methodVersion)||!arr(e.evidenceIds)||!arr(e.dependencies)||!["DEFINING","COMPLEMENTARY","RESIDUAL"].includes(e.fieldClass)||def.has(e.fieldId)!==(e.fieldClass==="DEFINING")){errors.push(e.fieldId+":FIELD_CONTRACT");continue;}
  if(e.evidenceIds.some(id=>!obs.has(id))||e.dependencies.some(id=>!obs.has(id))||new Set(e.evidenceIds).size!==e.evidenceIds.length||new Set(e.dependencies).size!==e.dependencies.length)errors.push(e.fieldId+":SOURCE_LINK");
  if(e.value===null){if(e.lower!==null||e.upper!==null||e.supportTier!==null||e.confidence!=="UNKNOWN"||e.status!=="REVIEW_REQUIRED")errors.push(e.fieldId+":UNKNOWN_CONTRACT");rows.push({...e,anchorBracket:null});continue;}
  if(!tier||e.supportTier==="E3"||!tier.permitted.includes(e.fieldClass)||!tier.confidence.includes(e.confidence))errors.push(e.fieldId+":TIER_CLASS_CONFIDENCE");
  if(![e.value,e.lower,e.upper].every(integer)||e.value===0||e.value===99||e.lower>e.value||e.upper<e.value||e.status!=="PROVISIONAL_ESTIMATE")errors.push(e.fieldId+":POINT_RANGE");
  if(tier&&e.upper-e.lower<r1.bounds["minimumWidth"+tier.id])errors.push(e.fieldId+":NARROW_RANGE");
  if(e.supportTier==="E0"&&(e.evidenceIds.length!==0||!e.dependencies.length||e.inferenceType!=="MODEL_ASSUMPTION")||e.supportTier==="E1"&&(!e.evidenceIds.length||e.inferenceType!=="FUNCTIONAL_INFERENCE")||e.supportTier==="E2"&&(!e.evidenceIds.length||e.inferenceType!=="DOCUMENTED_CONTEXT"))errors.push(e.fieldId+":PROVENANCE_TYPE");
  const as=e.fieldId.startsWith("M1:")?config.m1.componentAnchors[e.fieldId.split(":")[1]]:field.anchors,lo=[...as].reverse().find(a=>a.value<=e.value)??null,hi=as.find(a=>a.value>=e.value)??null;
  rows.push({...e,anchorBracket:{lower:lo,upper:hi},trace:[...new Set([...e.evidenceIds,...e.dependencies])].map(id=>{const o=obs.get(id);return o?{observationId:id,sourceId:o.sourceId,lane:o.lane,window:o.window,episodeId:o.episodeId??null,limitation:o.limitation}:null}).filter(Boolean)});
 }
 if(errors.length)return fail();
 const m=components.map(c=>rows.find(r=>r.fieldId==="M1:"+c)),completeM=m.every(x=>x?.value!==null&&x?.value!==undefined);
 const m1={fieldId:"M1",diagnosticBounds:[half(m.reduce((s,x)=>s+(x?.lower??0),0)/3),half(m.reduce((s,x)=>s+(x?.upper??99),0)/3)],value:completeM?half(m.reduce((s,x)=>s+x.value,0)/3):null,lower:completeM?half(m.reduce((s,x)=>s+x.lower,0)/3):null,upper:completeM?half(m.reduce((s,x)=>s+x.upper,0)/3):null,supportTier:completeM?[...m].sort((a,b)=>rank[a.supportTier]-rank[b.supportTier])[0].supportTier:null,confidence:completeM?(m.some(x=>x.confidence==="LOW")?"LOW":"MEDIUM"):"UNKNOWN",status:completeM?"PROVISIONAL_ESTIMATE":"REVIEW_REQUIRED",derived:true,components:m};
 const attributes=[...rows.filter(x=>!x.fieldId.startsWith("M1:")),m1],byId=new Map(attributes.map(x=>[x.fieldId,x]));
 const pairs=[["C1","C4"],["C4","C5"],["A1","C3"],["C2","C3"],["A4","F2"],["A4","F3"],["R1","R2"],["D3","D5"],["D7","A6"],["S6","A5"]];
 const flags=pairs.filter(([a,b])=>byId.get(a)?.value!==null&&byId.get(b)?.value!==null&&Math.abs(byId.get(a).value-byId.get(b).value)>=25).map(([a,b])=>({fields:[a,b],difference:Math.abs(byId.get(a).value-byId.get(b).value),status:"REVIEW_DIFFERENCE_NOT_ERROR"}));
 const complete=attributes.every(a=>a.value!==null),conditional=context.r3Status!=="R3_PROVISIONAL_READY"||context.eligibility!=="ELIGIBLE";
 return {caseId:input.caseId,status:conditional?"CONDITIONAL_ATTRIBUTE_VECTOR":complete?"PROVISIONAL_ATTRIBUTE_VECTOR":"PARTIAL_ATTRIBUTE_VECTOR",attributes,m1,m2:null,complete,eligibleComplete:complete&&!conditional,definingFields:input.definingFields,coherenceFlags:flags,coverage:{points:attributes.filter(x=>x.value!==null).length,tiers:Object.fromEntries(["E0","E1","E2","E3"].map(t=>[t,attributes.filter(x=>x.supportTier===t).length]))},ovr:null,pot:null,errors:[],publication:false};
}
