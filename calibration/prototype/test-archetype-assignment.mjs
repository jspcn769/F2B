import {readFileSync} from "node:fs";
import {assignArchetype} from "./archetype-assignment.mjs";
function runSuite(assignArchetype,deps,cases){
 const {config}=deps, results=[];
 const identity={name:"Synthetic",season:"2008/09",teamStage:"TEST",playerId:null,membershipId:null,caseId:"TEST"};
 const position=(family,provisional=false)=>({identity:{...identity},status:provisional?"COMPUTATIONAL_CANDIDATE":"PROTECTED_FIELD_RETAINED",f3:{state:provisional?"PROVISIONAL_BRANCH_ONLY":"APPROVED_POSITION_FIELD_ONLY",positions:[family],archetypePrefixes:[family+"-"]}});
 const profile=(records=[],attributes={})=>({identity:{...identity},mode:"SYNTHETIC_TEST",evidenceRecords:records,attributes});
 const record=(selector,polarity,i,extra={})=>({id:selector+":"+polarity+":"+i,selector,groupId:selector+":"+polarity+":"+i,episodeId:selector+":"+polarity+":"+i,sourceId:"SYN",sourceLocator:selector+":"+polarity+":"+i,season:identity.season,teamStage:identity.teamStage,observation:"Synthetic stipulated observation",sampleScope:"Synthetic representative opportunity",polarity,confidence:"HIGH",opportunity:"ADEQUATE",kind:"SYNTHETIC",translation:{zone:"Synthetic zone",mechanism:"Stipulated mechanism",responsibility:"Stipulated responsibility",transfer:"Conditional transfer",counterEvidence:"Synthetic contrast"},...extra});
 const row=id=>config.identities.find(x=>x.id===id);
 const evidence=(id,polarity="SUPPORTS",n=2)=>row(id).conditions.flatMap(c=>Array.from({length:n},(_,i)=>record(c.id,polarity,i)));
 const full=(id,n=2)=>[...evidence(id,"SUPPORTS",n),...config.identities.filter(r=>r.position===row(id).position&&r.id!==id).flatMap(r=>evidence(r.id,"CONTRADICTS",n))];
 const run=(id,rs=[],attrs={},p=position(row(id).position),expert=null,alter={})=>assignArchetype(p,{...profile(rs,attrs),...alter},expert,deps);
 const add=(id,category,pass,actual)=>results.push({id,category,pass:!!pass,actual});
 for(const c of cases){
  if(c.expected.candidate){const id=c.expected.candidate,o=run(id,full(id));add(c.id,"conditional-positive",o.computational.candidate===id&&!o.publication.allowed,o.computational.candidate);}
  else if(c.expected.doNotCertify){const id=c.expected.doNotCertify,o=run(id,evidence(id,"CONTRADICTS"));add(c.id,"conditional-counterexample",o.computational.candidate===null&&o.candidates.find(x=>x.id===id).state==="CONTRADICTED",o.computational.state);}
  else {
   const id=c.id;let o,ok;
   if(id==="F33-GATE-01"||id==="F33-GATE-02"||id==="F33-GATE-03"||id==="F33-GATE-07"||id==="F32-GATE-01"){o=run("P-11",[],{}, {identity,status:id==="F33-GATE-01"?"EXCLUDED":id.endsWith("07")?"CHANNEL_DISAGREEMENT":"REVIEW_REQUIRED",f3:{state:"NO_POSITION_INPUT",positions:[],archetypePrefixes:[]}});ok=o.computational.reasons.includes("POSITION_GATE");}
   else if(id==="F33-GATE-06"||id==="F32-GATE-02"){const target=id==="F33-GATE-06"?"AP-14":"ES-03";o=run(target,full(target),{},position(row(target).position,true));ok=o.status==="PROVISIONAL_CANDIDATE";}
   else {o=run(id.includes("F33")?"P-11":"BA-05");ok=o.computational.candidate===null;}
   add(id,"adapted-gate-or-abstention",ok,o.status);
  }
 }
 const target="BA-01",rs=full(target),p=position("BA"),all=v=>Object.fromEntries(config.attributes.map(c=>[c,v])),base=run(target,rs),check=(id,fn)=>{try{add(id,"adversarial",fn(),null)}catch(e){add(id,"adversarial",false,String(e))}};
 check("T01-quality-invariance",()=>[0,50,99].every(v=>run(target,rs,all(v)).computational.candidate===target));
 check("T02-fit-alone",()=>run(target,[],all(99)).computational.candidate===null);
 check("T03-unknown-rivals",()=>run(target,evidence(target)).computational.reasons.includes("RIVALS_UNRESOLVED"));
 check("T04-one-episode",()=>run(target,full(target,1)).computational.candidate===null);
 check("T05-duplicate",()=>run(target,[...rs,rs[0]]).computational.candidate===target);
 check("T06-conflicting-duplicate",()=>run(target,[...rs,{...rs[0],observation:"different"}]).status==="INPUT_REVIEW_REQUIRED");
 check("T07-same-source-relabel",()=>run(target,[...rs,record(row(target).conditions[0].id,"SUPPORTS",99,{sourceLocator:rs[0].sourceLocator})]).status==="INPUT_REVIEW_REQUIRED");
 check("T08-conflict",()=>run(target,[...rs,...evidence(target,"CONTRADICTS")]).computational.candidate===null);
 check("T09-low-confidence",()=>run(target,rs.map(r=>({...r,confidence:"LOW"}))).computational.candidate===null);
 check("T10-inadequate-opportunity",()=>run(target,rs.map(r=>({...r,opportunity:"INADEQUATE"}))).computational.candidate===null);
 check("T11-audit-only",()=>run(target,rs.map(r=>({...r,kind:"AUDIT_ONLY"}))).computational.candidate===null);
 check("T12-synthetic-real",()=>run(target,rs,{},p,null,{mode:"REAL_REVIEW"}).computational.candidate===null);
 check("T13-stage",()=>run(target,rs.map(r=>({...r,teamStage:"OTHER"}))).status==="INPUT_REVIEW_REQUIRED");
 check("T14-scope",()=>run(target,rs,{},p,null,{identity:{...identity,season:"other"}}).computational.reasons.includes("IDENTITY_SCOPE"));
 check("T15-invalid-attribute",()=>run(target,rs,{C1:100}).status==="INPUT_REVIEW_REQUIRED");
 check("T16-M2",()=>JSON.stringify(run(target,rs,{M2:0}).fitDiagnostic)===JSON.stringify(run(target,rs,{M2:99}).fitDiagnostic));
 check("T17-provisional",()=>run(target,rs,{},position("BA",true)).status==="PROVISIONAL_CANDIDATE");
 check("T18-cross-family",()=>run(target,rs,{},p,{id:"ES-01"}).expert.state==="BLOCKED_PROPOSAL");
 const exp=id=>({id,author:"Synthetic expert",rationale:"Synthetic rationale",counterEvidence:"Synthetic comparison",evidenceIds:evidence(id).map(r=>r.id)});
 check("T19-agree",()=>run(target,rs,{},p,exp(target)).comparison==="AGREE");
 check("T20-expert-abstention",()=>run(target,evidence(target),{},p,exp(target)).comparison==="COMPUTATIONAL_ABSTENTION");
 check("T21-expert-malformed",()=>run(target,rs,{},p,{...exp(target),evidenceIds:5}).expert.state==="INCOMPLETE_PROPOSAL");
 check("T22-disagreement",()=>run(target,rs,{},p,exp("BA-02")).status==="CHANNEL_DISAGREEMENT");
 check("T23-invalid-position-state",()=>run(target,rs,{}, {...p,status:"REVIEW_REQUIRED"}).computational.reasons.includes("POSITION_GATE"));
 check("T24-two-supported",()=>run(target,[...evidence(target),...evidence("BA-02")]).computational.reasons.includes("MULTIPLE_SUPPORTED"));
 check("T25-read-only",()=>!base.publication.allowed&&!base.publication.bulkAllowed&&base.ratificationRequired);
 check("T26-no-automatic-inheritance",()=>run(target).computational.candidate===null);
 check("T27-input-order",()=>run(target,[...rs].reverse()).computational.candidate===target);
 check("T28-invalid-mode",()=>run(target,rs,{},p,null,{mode:"BOGUS"}).computational.reasons.includes("INPUT_MODE"));
 const sensitivity=[];
 for(const threshold of [1,2,3])for(const supplied of [1,2,3]){
  const d={...deps,config:{...config,policy:{...config.policy,minimumIndependentEpisodes:threshold,minimumIndependentGroups:threshold}}};
  const n=config.identities.filter(r=>assignArchetype(position(r.position),profile(full(r.id,supplied)),null,d).computational.candidate===r.id).length;
  sensitivity.push({threshold,supplied,candidates:n,expected:supplied>=threshold?75:0,pass:n===(supplied>=threshold?75:0)});
 }
 return {results,sensitivity};
}
const load=p=>JSON.parse(readFileSync(new URL("../"+p,import.meta.url),"utf8"));
const deps={config:load("phase-03-6-config.json"),fit:load("phase-03-5-fit.json"),comparison:load("phase-03-4-comparison.json")};
const out=runSuite(assignArchetype,deps,[...load("phase-03-2-cases.json").cases,...load("phase-03-3-cases.json").cases]);
console.log(JSON.stringify(out,null,2));
if(out.results.some(r=>!r.pass)||out.sensitivity.some(r=>!r.pass))process.exitCode=1;
