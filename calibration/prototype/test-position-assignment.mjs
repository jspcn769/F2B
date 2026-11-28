import fs from 'node:fs';
import assert from 'node:assert/strict';
import {assignPosition} from './position-assignment.mjs';
import {scorePosition} from './position-scoring.mjs';
import {recommendVersatility} from './position-versatility.mjs';
import {evidencePriorities} from './evidence-priorities.mjs';
const read=n=>JSON.parse(fs.readFileSync(new URL('../'+n,import.meta.url),'utf8'));
function runSuite(assign,deps,scoringCases,versatilityCases){
 const clone=x=>JSON.parse(JSON.stringify(x)),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),base=id=>clone([...scoringCases.cases,...versatilityCases.cases].find(x=>x.profile.id===id).profile);
 function build(id){
  const p=base(id),identity={name:"Synthetic "+id,season:"SYNTHETIC",teamStage:"SYNTHETIC",playerId:null,membershipId:null,caseId:id};const evidenceRecords=[];
  for(const a of p.assessments)for(const e of a.evidence){e.groupId=e.groupId??e.id;e.episodeId=e.episodeId??null;e.opportunity=e.opportunity??"ADEQUATE";evidenceRecords.push({id:e.id,groupId:e.groupId,primaryKey:a.key,sourceId:"SYNTHETIC:"+e.id,sourceLocator:"Controlled test fixture "+id,season:identity.season,teamStage:identity.teamStage,observation:"Fictional documented role "+a.role+" for "+a.key,sampleScope:"Synthetic adequate sample",polarity:a.role===0?"CONTRADICTS":"SUPPORTS",confidence:a.confidence,episodeId:e.episodeId,opportunity:e.opportunity,translation:{zone:"Synthetic zone",mechanism:"Synthetic observed mechanism "+a.key,responsibility:"Synthetic role "+a.role,transfer:"Synthetic mapped context "+a.key,counterEvidence:a.role===0?"Controlled documented absence":"No competing observation in this synthetic sample"}});}
  return {identity,eligibility:p.eligibility,heightRealCm:p.heightRealCm,assessments:p.assessments,evidenceRecords};
 }
 function expert(p,list,routes){
  return {author:"SYNTHETIC_REVIEWER",positions:list,rationale:"Synthetic argument, not a real conversion",positionArguments:list.map((pos,i)=>{const r=deps.sc.routes.find(x=>x.id===routes[i]);return {position:pos,routeId:r.id,evidenceIds:p.evidenceRecords.filter(e=>[...r.core,...r.support].includes(e.primaryKey)&&e.polarity==="SUPPORTS").map(e=>e.id),rationale:"Synthetic differentiated role",sustainability:"Synthetic documented episodes if available",physicalRationale:"Synthetic physical viability subject to matrix",counterEvidence:"Synthetic alternatives considered"}})};
 }
 function prune(p,keys){p.assessments=p.assessments.filter(a=>keys.includes(a.key));p.evidenceRecords=p.evidenceRecords.filter(e=>keys.includes(e.primaryKey));return p;}
 const blank=(identity)=>({identity,eligibility:"REVIEW_REQUIRED",heightRealCm:null,assessments:[],evidenceRecords:[]});
 const ref=deps.supplement.entries[0],refId={name:ref.name,season:ref.season,teamStage:ref.team,playerId:null,membershipId:null,caseId:ref.caseId};
 const fixtures=[];
 function add(id,profile,request,expected,note,override=null){fixtures.push({id,profile,request,expected,note,override});}
 let p=build("T01");add("C01",p,null,{status:"COMPUTATIONAL_CANDIDATE",computational:"COMPLETE_CANDIDATE",signal:"BA",f3:"PROVISIONAL_BRANCH_ONLY"},"Complete synthetic principal; candidate is not an approval.");
 p=build("V02");add("C02",p,null,{status:"COMPUTATIONAL_CANDIDATE",computational:"COMPLETE_CANDIDATE",signal:"BA",computed:["BA","ES"]},"Complete synthetic dual.");
 p=build("V04");add("C03",p,null,{status:"REVIEW_REQUIRED",computational:"TERTIARY_PENDING",computed:["BA","ES","AL"]},"Third remains pending.");
 p=build("V04");add("C04",p,expert(p,["BA","ES","AL"],["BA-ORG","ES-CRE","AL-PRO"]),{status:"EXPERT_PENDING_RATIFICATION",expert:"PENDING_RATIFICATION",ratification:"THIRD_POSITION:AL"},"Third requires separate ratification even with expert.");
 p=build("T01");prune(p,deps.sc.routes.filter(r=>r.position==="BA").flatMap(r=>[...r.core,...r.support]));add("C05",p,expert(p,["BA"],["BA-ORG"]),{status:"EXPERT_PENDING_RATIFICATION",computational:"REVIEW_REQUIRED",signal:"BA",comparison:"COMPUTATIONAL_ABSTENTION"},"Expert can argue with partial rival coverage without changing score.");
 p=build("T22");add("C06",p,expert(p,["ES"],["ES-CRE"]),{status:"EXPERT_PENDING_RATIFICATION",computational:"REVIEW_REQUIRED",expert:"PENDING_RATIFICATION"},"Expert chooses alternative under uncertain computational margin.");
 p=build("T01");prune(p,["I04@INIT"]);p.assessments[0].role=4;add("C07",p,null,{status:"REVIEW_REQUIRED",signal:null},"Positive support only must not display meaningful signal.");
 p=build("V12");add("C08",p,null,{status:"REVIEW_REQUIRED",signal:null},"Exact leader tie not an exploratory label.");
 p=build("T01");let z=p.evidenceRecords.find(e=>e.polarity==="CONTRADICTS");z.opportunity="UNKNOWN";p.assessments.find(a=>a.key===z.primaryKey).evidence.find(e=>e.id===z.id).opportunity="UNKNOWN";add("C09",p,null,{status:"INPUT_REVIEW_REQUIRED",error:"ABSENCE_WITHOUT_OPPORTUNITY"},"No imputed negative evidence.");
 p=build("T01");p.evidenceRecords[0].season="OTHER";add("C10",p,null,{status:"INPUT_REVIEW_REQUIRED",error:"EVIDENCE_CONTRACT"},"Evidence must match stage.");
 p=build("T01");p.legacyPositions=["P"];add("C11",p,null,{status:"INPUT_REVIEW_REQUIRED",error:"FORBIDDEN_CONVERSION_INPUT"},"No legacy label inputs.");
 p=build("T01");p.assessments[0].evidence[0].groupId="FAKE";add("C12",p,null,{status:"INPUT_REVIEW_REQUIRED",error:"EVIDENCE_LINK"},"Evidence metadata must match.");
 p=build("V02");let es=p.assessments.find(a=>a.key==="I05@EXEC");es.execution=null;add("C13",p,expert(p,["BA","ES"],["BA-ORG","ES-CRE"]),{expert:"INCOMPLETE_PROPOSAL",expertReason:"EXPERT_SUSTAINABILITY_UNRESOLVED:ES"},"Second must be sustainable.");
 p=build("V09");add("C14",p,expert(p,["BA","P"],["BA-ORG","P-REF"]),{expert:"BLOCKED_PROPOSAL",expertReason:"PHYSICAL_EXCLUSION:P"},"Expert cannot bypass P restriction.");
 p=build("V10");add("C15",p,expert(p,["BA","P"],["BA-ORG","P-REF"]),{expert:"PENDING_RATIFICATION",ratification:"PHYSICAL_EXCEPTION:P"},"Exceptional P requires targeted review.");
 p=build("T01");p.heightRealCm=null;add("C16",p,expert(p,["BA"],["BA-ORG"]),{expert:"INCOMPLETE_PROPOSAL",expertReason:"HEIGHT_UNCERTAINTY:BA"},"Unknown height is not a resolved grade.");
 p=build("V02");add("C17",p,expert(p,["ES"],["ES-CRE"]),{status:"CHANNEL_DISAGREEMENT",comparison:"DISAGREE_COMPLETE",f3:"NO_POSITION_INPUT"},"Complete computational candidate conflicts with expert, no precedence by score.");
 add("C18",blank(refId),null,{status:"PROTECTED_FIELD_RETAINED",protected:["AP","P"],f3:"APPROVED_POSITION_FIELD_ONLY"},"Read-only exact dossier lookup; no synthetic football claim about the named person.");
 add("C19",blank({...refId,season:"OTHER"}),null,{status:"REVIEW_REQUIRED",protected:null},"Wrong season cannot inherit approval.");
 add("C20",blank(refId),{author:"SYNTHETIC_TEST",positions:["BA"],rationale:"Hypothetical conflicting request only",positionArguments:[]},{status:"PROTECTED_FIELD_CONFLICT",protected:["AP","P"],f3:"NO_POSITION_INPUT"},"Approved field protected, hypothetical conflict not a conversion.");
 p=build("T01");p.ratification={claimed:true};add("C21",p,null,{status:"INPUT_REVIEW_REQUIRED",error:"FORBIDDEN_CONVERSION_INPUT"},"Caller cannot grant its own authority.");
 p=build("T01");p.eligibility="EXCLUDED";add("C22",p,expert(p,["BA"],["BA-ORG"]),{status:"EXCLUDED",expert:"BLOCKED_PROPOSAL"},"Eligibility precedes expert proposal.");
 p=build("V02");let e0=p.evidenceRecords.find(e=>e.primaryKey==="I05@EXEC");e0.confidence="LOW";let e1=p.evidenceRecords.filter(e=>e.primaryKey==="I05@EXEC");for(const e of e1)e.confidence="LOW";add("C23",p,null,{status:"INPUT_REVIEW_REQUIRED",error:"ASSESSMENT_CONFIDENCE_EXCEEDS_EVIDENCE"},"Assessment cannot claim higher confidence than source evidence.");
 p=build("T01");p.evidenceRecords[0].translation.transfer=null;add("C24",p,null,{status:"INPUT_REVIEW_REQUIRED",error:"POSITIVE_ROLE_WITHOUT_TRANSLATED_EVIDENCE"},"Positive role needs actual transfer argument.");
 p=build("V04");add("C25",p,expert(p,["BA","BA"],["BA-ORG","BA-ORG"]),{expert:"BLOCKED_PROPOSAL",expertReason:"INVALID_POSITION_LIST"},"No duplicate positions.");
 p=build("V02");let x=p.evidenceRecords.find(e=>e.primaryKey==="I05@EXEC"),y=p.evidenceRecords.filter(e=>e.primaryKey==="I05@EXEC")[1];y.groupId=x.groupId;p.assessments.find(a=>a.key==="I05@EXEC").evidence.find(e=>e.id===y.id).groupId=x.groupId;add("C26",p,null,{status:"INPUT_REVIEW_REQUIRED",error:"GROUP_EPISODE_CONFLICT"},"No contradictory group episode identity.");
 p=build("T01");let pos=p.evidenceRecords.find(e=>e.polarity==="SUPPORTS");let negative={...clone(pos),id:pos.id+":counter",groupId:pos.groupId+":counter",polarity:"CONTRADICTS",opportunity:"ADEQUATE"};p.evidenceRecords.push(negative);p.assessments.find(a=>a.key===pos.primaryKey).evidence.push({id:negative.id,groupId:negative.groupId,primaryKey:negative.primaryKey,episodeId:negative.episodeId,opportunity:negative.opportunity});add("C27",p,null,{status:"REVIEW_REQUIRED",signal:null},"Material counterevidence prevents meaningful signal.");
 p=build("V04");add("C28",p,expert(p,["BA","ES","AL"],["BA-ORG","ES-CRE","AL-CRE"]),{status:"REVIEW_REQUIRED",expert:"INCOMPLETE_PROPOSAL",expertReason:"EXPERT_SUSTAINABILITY_UNRESOLVED:AL",ratification:"THIRD_POSITION:AL"},"Wrong route from initial C04: its support not accredited; do not certify third.");
 const cases=fixtures.map(f=>{let before=JSON.stringify(f.profile),out=assign(f.profile,f.request,f.override??deps);const actual={status:out.status,computational:out.computational.state,expert:out.expert.state,signal:out.exploratory?.position??null,computed:out.computational.diagnostic?.proposedPositions??[],comparison:out.comparison?.expertVsComputational??null,protected:out.protectedField?.positions??null,f3:out.f3.state,errors:out.errors,expertReasons:out.expert.reasons,ratificationRequired:out.expert.ratificationRequired,publication:out.publication,unchanged:before===JSON.stringify(f.profile)};const pass=Object.entries(f.expected).every(([k,v])=>k==="error"?actual.errors.some(x=>x.startsWith(v)):k==="expertReason"?actual.expertReasons.includes(v):k==="ratification"?actual.ratificationRequired.includes(v):eq(actual[k],v));return {id:f.id,note:f.note,expected:f.expected,actual,pass};});
 const allRef=[...deps.policy.allowlist.filter(x=>x.field==="positions"),...deps.supplement.entries].map(x=>{const identity={name:x.name,season:x.season,teamStage:x.team??"Scope lookup",playerId:x.playerId??null,membershipId:x.membershipId??null,caseId:x.caseId??null};const o=assign(blank(identity),null,deps);return {decision:x.decisionId,scope:x.name+" "+x.season,pass:eq(o.protectedField?.positions,x.value)&&!o.publication.allowed};});
 const full=build("T01"),partial=clone(full);prune(partial,deps.sc.routes.filter(r=>r.position==="BA").flatMap(r=>[...r.core,...r.support]));const fullout=assign(full,null,deps),partout=assign(partial,null,deps);
 const direct=deps.recommendVersatility({eligibility:full.eligibility,heightRealCm:full.heightRealCm,assessments:full.assessments,materialConflict:false},deps.sc,deps.ph,deps.vc,deps.scorePosition);
 const properties=[
 ["no_publication",cases.every(c=>!c.actual.publication.allowed&&!c.actual.publication.bulkAllowed)],
 ["all_six_debts",cases.every(c=>c.actual.publication.openDebts.length===6)],
 ["no_input_mutation",cases.every(c=>c.actual.unchanged)],
 ["all_eight_scoped_reference_lookups",allRef.length===8&&allRef.every(x=>x.pass)],
 ["frozen_diagnostic_exact",eq(fullout.computational.diagnostic,direct)],
 ["research_prioritizer",fullout.research.criticalRivalRoutes.length===0&&partout.research.criticalRivalRoutes.length>0&&partout.research.prioritySelectors.length>0],
 ["no_archetype_assignment",fixtures.every(f=>{const o=assign(f.profile,f.request,deps);return !("archetype" in o.f3)&&o.f3.archetypePrefixes.length<=1})],
 ["f3_scope_only",cases.every(c=>["NO_POSITION_INPUT","APPROVED_POSITION_FIELD_ONLY","PROVISIONAL_BRANCH_ONLY"].includes(c.actual.f3))]
 ].map(([id,pass])=>({id,pass}));
 return {cases,properties,referenceLookups:allRef};
}
const deps={sc:read('position-scoring.json'),ph:read('physical-matrix.json'),vc:read('position-versatility.json'),contract:read('position-assignment-contract.json'),policy:read('reference-policy.json'),supplement:read('phase-02-6b-user-labels.json'),debt:read('phase-02-validation-debt.json'),scorePosition,recommendVersatility,evidencePriorities};
const results=runSuite(assignPosition,deps,read('phase-02-4-cases.json'),read('phase-02-5-cases.json'));
for(const c of results.cases)assert.equal(c.pass,true,c.id+': '+JSON.stringify(c.actual));
for(const c of results.properties)assert.equal(c.pass,true,c.id);
console.log(JSON.stringify(results,null,2));
