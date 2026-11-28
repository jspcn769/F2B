import fs from 'node:fs';
import assert from 'node:assert/strict';
import {scorePosition} from './position-scoring.mjs';
const read=n=>JSON.parse(fs.readFileSync(new URL('../'+n,import.meta.url),'utf8'));
function runSuite(score,config,physical,fixture){
 const run=(p,c=config)=>score(p,c,physical), proj=o=>o.candidates.map(c=>[c.position,c.grade,c.functionalLower,c.functionalUpper,c.lower,c.upper,c.score]), signature=o=>JSON.stringify(proj(o));
 const get=id=>fixture.cases.find(x=>x.profile.id===id).profile;
 const base=get("T01"), mk=(id,h,v,complete=true)=>{const keys=[...new Set(config.routes.flatMap(r=>[...r.core,...r.support]))];return {id,type:"SYNTHETIC",eligibility:"ELIGIBLE",heightRealCm:h,assessments:(complete?keys:Object.keys(v)).map(key=>({key,role:v[key]??0,confidence:"HIGH",capacity:v[key]>0?2:null,execution:v[key]>0?2:null,evidence:[{id:id+":"+key,groupId:id+":"+key,primaryKey:key}]}))}};
 const clone=x=>JSON.parse(JSON.stringify(x)), b=run(base), find=(o,p)=>o.candidates.find(x=>x.position===p);
 const dup={...base,assessments:[...base.assessments,base.assessments[0]]};
 const low=clone(base);for(const a of low.assessments)if(a.role>0){a.capacity=1;a.execution=1;}
 const noCap=clone(base);for(const a of noCap.assessments)if(a.role>0)a.capacity=0;
 const mono=clone(base);mono.assessments.find(a=>a.key==="I02@INIT").role=4;
 const missing={...base,assessments:base.assessments.filter(a=>a.key!=="I05@EXEC")};
 const conflict={...base,assessments:[...base.assessments,{...base.assessments[0],role:1}]};
 const medium=clone(base);for(const a of medium.assessments)if(a.role>0)a.confidence="MEDIUM";
 const lowConf=clone(base);for(const a of lowConf.assessments)if(a.role>0)a.confidence="LOW";
 const dep=mk("dep",175,{"I01@INIT":4,"I02@INIT":4});dep.assessments.find(a=>a.key==="I02@INIT").evidence[0].groupId=dep.assessments.find(a=>a.key==="I01@INIT").evidence[0].groupId;
 const ind=mk("ind",175,{"I01@INIT":4,"I02@INIT":4});
 const reused=clone(ind);reused.assessments.find(a=>a.key==="I02@INIT").evidence[0].id=reused.assessments.find(a=>a.key==="I01@INIT").evidence[0].id;
 const empty=run(mk("empty",175,{},false)), boundary=[179.999,180,182,182.001,185].map(h=>find(run(mk("h",h,{})),"P").grade).join(",");
 const equalRoutes=mk("equal",181,{"I01@INIT":4,"I02@INIT":4,"I13@WIDE":4,"I15@WIDE":4});
 const context=mk("ctx",181,{"I05@WIDE":4,"I13@WIDE":4,"I16@WIDE":3});
 const caseResults=fixture.cases.map(c=>{const out=run(c.profile),actual=out.recommendation??out.status;return {id:c.profile.id,expected:c.expected,actual,pass:actual===c.expected,leading:out.leadingCandidate,margin:out.margin,reasons:out.reasons,scores:out.candidates.map(x=>[x.position,x.grade,x.lower,x.upper])}});
 const tests=[
 ["duplicate_invariance",signature(b)===signature(run(dup))],
 ["dependent_group_not_bonus",find(run(dep),"BA").functionalLower===75&&find(run(ind),"BA").functionalLower===100],
 ["quality_invariance",signature(b)===signature(run(low))&&b.recommendation===run(low).recommendation],
 ["capacity_zero_review",run(noCap).reasons.includes("CORE_CAPACITY_CONCERN")&&signature(b)===signature(run(noCap))],
 ["monotonic_core_support",find(run(mono),"BA").lower>=find(b,"BA").lower],
 ["missing_not_zero",find(run(missing),"ES").upper>find(b,"ES").upper&&find(run(missing),"ES").score===null],
 ["conflict_abstains",run(conflict).status==="REVIEW_REQUIRED"],
 ["reused_evidence_conflict",run(reused).status==="REVIEW_REQUIRED"&&run(reused).errors.some(e=>e.startsWith("EVIDENCE_CONFLICT"))],
 ["physical_boundaries",boundary==="X,E,E,V,N"],
 ["height_interval_crosses",run({...base,heightRealCm:[179,181]}).status==="REVIEW_REQUIRED"],
 ["unknown_height",run({...base,heightRealCm:null}).status==="REVIEW_REQUIRED"],
 ["ineligible",run({...base,eligibility:"EXCLUDED"}).status==="EXCLUDED"],
 ["unknown_eligibility",run({...base,eligibility:"REVIEW_REQUIRED"}).status==="REVIEW_REQUIRED"],
 ["no_evidence",empty.status==="REVIEW_REQUIRED"&&empty.leadingCandidate===null],
 ["medium_interval",find(run(medium),"BA").lower<find(b,"BA").lower&&find(run(medium),"BA").upper>=find(b,"BA").upper],
 ["low_confidence_interval",run(lowConf).status==="REVIEW_REQUIRED"&&find(run(lowConf),"BA").score===null],
 ["no_transversal_scoring",config.routes.flatMap(r=>[...r.core,...r.support]).every(k=>Number(k.slice(1,3))<=32)],
 ["permutation_invariance",signature(b)===signature(run({...base,assessments:[...base.assessments].reverse()}))],
 ["range_invariants",caseResults.every(r=>r.scores.every(([pos,g,l,u])=>g==="X"?l===null&&u===null:l>=0&&u<=100&&l<=u))],
 ["equal_route_ceiling",find(run(equalRoutes),"BA").functionalLower===100&&find(run(equalRoutes),"AL").functionalLower===100],
 ["context_not_transfer",find(run(context),"ES").functionalLower===0&&find(run(context),"AL").functionalLower>=75],
 ["route_max_not_sum",find(b,"BA").functionalLower===95],
 ["no_automatic_secondary",caseResults.every(r=>!Array.isArray(r.actual))]
 ].map(([id,pass])=>({id,pass}));
 const sensitivity=[.70,.75,.80].flatMap(w=>[-1,0,1].map(delta=>{const c={...config,coreWeight:w,supportWeight:1-w,physicalPenalty:{N:0,V:3+delta,E:7+delta,R:12+delta}};const xs=fixture.cases.map(x=>{const o=run(x.profile,c);return o.recommendation??o.status});return {coreWeight:w,penalties:c.physicalPenalty,sameAsBaseline:xs.filter((x,i)=>x===caseResults[i].actual).length,total:xs.length,changed:xs.map((x,i)=>x===caseResults[i].actual?null:{id:caseResults[i].id,actual:x}).filter(Boolean)}}));
 return {caseResults,propertyTests:tests,sensitivity};
}
const results=runSuite(scorePosition,read('position-scoring.json'),read('physical-matrix.json'),read('phase-02-4-cases.json'));
for(const c of results.caseResults)assert.equal(c.pass,true,c.id+': '+c.actual+' vs '+c.expected);
for(const t of results.propertyTests)assert.equal(t.pass,true,t.id);
console.log(JSON.stringify(results,null,2));
