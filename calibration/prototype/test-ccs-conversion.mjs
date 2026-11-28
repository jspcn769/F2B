import fs from 'node:fs';
import {convertCCS} from './ccs-conversion.mjs';
import {loadCCS} from './ccs-load.mjs';
const j=p=>JSON.parse(fs.readFileSync(new URL('../'+p+'.json',import.meta.url),'utf8'));
export function runIntegration(convert,d,fixtures,bridge){
 const clone=x=>JSON.parse(JSON.stringify(x)),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),results=[],sensitivity=[];
 const add=(id,pass,actual=null)=>results.push({id,pass:!!pass,actual});
 const translation={zone:"Synthetic zone",mechanism:"Stipulated mechanism",responsibility:"Stipulated role",transfer:"Conditional transfer",counterEvidence:"Synthetic contrast"};
 const day="2009-06-30",stamp={publicationDate:"2009-06-01",observationDate:"2009-05-01"};
 function make(f,level=80,coverage="point",target=null){
 const p=clone(f.profile),identity={name:"Synthetic "+p.id,season:"SYNTHETIC",teamStage:"SYNTHETIC",playerId:null,membershipId:null,caseId:p.id,asOf:day};
 const evidenceRecords=[];for(const a of p.assessments??[])for(const e of a.evidence??[]){e.groupId=e.groupId??e.id;e.episodeId=e.episodeId??null;e.opportunity=e.opportunity??"ADEQUATE";evidenceRecords.push({identity,kind:"SYNTHETIC",...stamp,id:e.id,groupId:e.groupId,episodeId:e.episodeId,primaryKey:a.key,sourceId:"SYNTHETIC:"+e.id,sourceLocator:"Controlled test fixture "+p.id,season:identity.season,teamStage:identity.teamStage,observation:"Stipulated role",sampleScope:"Synthetic scope",polarity:a.role===0?"CONTRADICTS":"SUPPORTS",confidence:a.confidence,opportunity:e.opportunity,translation});}
 const keys=[...d.attributes.attributes.filter(x=>x.id!=="M1").map(x=>x.id),...["adaptability","adversityResponse","observableCoordination"].map(x=>"M1:"+x)];
 const ev=(attribute,comparison,anchor,i)=>({id:attribute+":"+comparison+":"+i,attribute,identity,...stamp,sourceId:"SYN",sourceLocator:attribute+":"+comparison+":"+i,sourceType:"fixture",observation:"Stipulated observation",sampleScope:"Synthetic scope",groupId:attribute+":"+comparison+":"+i,episodeId:attribute+":"+comparison+":"+i,kind:"SYNTHETIC",confidence:"HIGH",opportunity:"ADEQUATE",comparison,anchor,interpreter:"Synthetic evaluator",rationale:"Stipulated comparison",translation});
 const evidence=coverage==="unknown"?[]:keys.flatMap(k=>["LOWER","UPPER",...(coverage==="point"?["POINT"]:[])].flatMap(c=>[0,1].map(i=>ev(k,c,c==="LOWER"?70:c==="UPPER"?92:level,i))));
 const aev=target?d.archetype.config.identities.filter(r=>r.position===target.split("-")[0]).flatMap(r=>r.conditions.flatMap(c=>[0,1].map(i=>({identity,...stamp,id:c.id+":"+i,selector:c.id,groupId:c.id+":"+i,episodeId:c.id+":"+i,sourceId:"SYN",sourceLocator:c.id+":"+i,season:identity.season,teamStage:identity.teamStage,observation:"Stipulated selector",sampleScope:"Synthetic scope",polarity:r.id===target?"SUPPORTS":"CONTRADICTS",confidence:"HIGH",opportunity:"ADEQUATE",kind:"SYNTHETIC",translation})))):[];
 const pe=[1,2].map(i=>({id:"P"+i,identity,...stamp,groupId:"PG"+i,episodeId:"PE"+i,sourceId:"SYN",sourceLocator:"PL"+i,kind:"SYNTHETIC",confidence:"HIGH",mechanism:"Stipulated development",constraints:"Stipulated limits",counterEvidence:"Stipulated counterevidence",type:"DEVELOPMENT"}));
 const scenarios=d.pot.policy.scenarios.map((kind,i)=>({kind,complete:true,rationale:"Stipulated",constraints:"Stipulated",counterEvidence:"Stipulated",milestones:[{date:"2012-06-30",ovr:[86,89,92][i],sustainable:true,rationale:"Stipulated",evidenceIds:["P1","P2"]},{date:"2019-06-30",ovr:[81,84,87][i],sustainable:true,rationale:"Stipulated",evidenceIds:["P1","P2"]}]}));
 return {identity,mode:"SYNTHETIC_TEST",physical:{heightRealCm:p.heightRealCm??null,weightRealKg:70,source:"synthetic"},position:{eligibility:p.eligibility,assessments:p.assessments??[],evidenceRecords},attributes:{evidence},archetype:{evidenceRecords:aev},development:{knowledgeMode:"PROSPECTIVE",knowledgeCutoff:day,evidence:pe,scenarios}};
 }
 const f=fixtures.find(x=>x.profile.id==="T01"),base=make(f,80,"point","BA-01");
 for(const fixture of fixtures)for(const mode of ["unknown","interval","point"]){
 const i=make(fixture,80,mode),before=JSON.stringify(i),o=convert(i,d),prior=bridge.outputs.find(x=>x.identity.caseId===fixture.profile.id),eligible=prior&&["PROVISIONAL_BRANCH_ONLY","APPROVED_POSITION_FIELD_ONLY"].includes(prior.f3.state)&&i.position.eligibility==="ELIGIBLE";
 const v=o.channels.ovr?.selected?.value??null,pp=o.pot?.selected?.value??null;
 add(fixture.profile.id+":"+mode,!o.publication.allowed&&JSON.stringify(i)===before&&(!eligible||o.position?.f3.positions[0]===prior.f3.positions[0]&&o.attributes&&Object.keys(o.attributes.ratings).length===35)&&(!eligible||mode==="point"||v===null)&&(!eligible||mode!=="point"||v===85&&pp===89)&&(v===null||pp===null||pp>=v),{position:o.position?.status??null,ovr:v,pot:pp,issues:o.issues});
 }
 const b=convert(base,d);add("full-chain",b.status==="PROVISIONAL_DOSSIER"&&b.archetype?.computational.candidate==="BA-01"&&b.channels.ovr?.selected.value===85&&b.pot?.selected.value===89&&b.m2?.value===89,{status:b.status,issues:b.issues});
 const variation=(id,mut,check)=>{let i=clone(base);mut(i);let o=convert(i,d);add(id,check(o),{status:o.status,issues:o.issues,ovr:o.channels.ovr?.selected?.value??null,pot:o.pot?.selected?.value??null});return o;};
 variation("identity-mismatch",i=>i.position.evidenceRecords[0].identity.asOf="2010-01-01",o=>o.issues.includes("CURRENT_EVIDENCE_SCOPE_OR_TIME"));
 variation("future-position",i=>i.position.evidenceRecords[0].publicationDate="2010-01-01",o=>o.position===null);
 variation("future-archetype",i=>i.archetype.evidenceRecords[0].publicationDate="2010-01-01",o=>o.position===null);
 variation("future-attribute",i=>i.attributes.evidence[0].publicationDate="2010-01-01",o=>o.ovr===null);
 variation("future-development",i=>i.development.evidence[0].publicationDate="2010-01-01",o=>o.pot?.selected.value===null);
 variation("excluded",i=>i.position.eligibility="EXCLUDED",o=>o.status==="EXCLUDED"&&o.ovr===null);
 variation("eligibility-unknown",i=>i.position.eligibility="REVIEW_REQUIRED",o=>o.ovr===null);
 variation("legacy-M2",i=>i.legacy={m2:99,pot:98,ovr:99},o=>o.channels.ovr?.selected.value===85&&o.legacy.m2===99&&o.issues.includes("LEGACY_M2_POT_CONFLICT"));
 variation("no-archetype",i=>i.archetype.evidenceRecords=[],o=>o.channels.ovr?.selected.value===85&&o.archetype?.computational.candidate===null);
 variation("no-development",i=>i.development.scenarios=[],o=>o.pot?.selected.value===null&&o.channels.ovr?.selected.value===85);
 variation("age",i=>i.development.age=39,o=>o.pot?.selected.value===89);
 variation("career-peak",i=>i.development.careerPeak=96,o=>o.pot?.selected.value===89);
 variation("spoof-authority",i=>i.authority=[{field:"ovr",value:97}],o=>o.issues.includes("INPUT_CONTRACT"));
 variation("spoof-synthetic-real",i=>i.mode="REAL_REVIEW",o=>o.position===null);
 variation("expert-disagreement",i=>i.expert={ovr:{identity:i.identity,value:88,author:"Synthetic",rationale:"Stipulated",evidenceIds:[i.attributes.evidence[4].id,i.attributes.evidence[5].id]}},o=>o.channels.ovr?.selected.value===null&&o.pot?.selected.value===null);
 variation("invalid-height",i=>i.physical.heightRealCm=-1,o=>o.issues.includes("SECTION_CONTRACT"));
 variation("prospective-leak",i=>i.development.knowledgeCutoff="2010-01-01",o=>o.issues.includes("CURRENT_KNOWLEDGE_CUTOFF"));
 add("reproducibility",eq(b,convert(base,d)));
 for(const r of d.inventory.approved){const identity={name:r.name,season:r.season,teamStage:r.membershipId.split("-").at(-2),playerId:r.playerId,membershipId:r.membershipId,caseId:null,asOf:day};const i={identity,mode:"REAL_REVIEW",physical:{heightRealCm:null,weightRealKg:null},position:{eligibility:"ELIGIBLE",assessments:[],evidenceRecords:[]}};const o=convert(i,d);add("authority:"+r.membershipId,o.ovr?.selected.value===r.value&&o.ovr.selected.status==="APPROVED_FIELD"&&o.pot?.selected.status!=="APPROVED_FIELD"&&!o.publication.allowed,{issues:o.issues,ovr:o.ovr?.selected});i.identity.teamStage="OTHER";const wrong=convert(i,d);add("authority-wrong-stage:"+r.membershipId,wrong.ovr?.selected.status!=="APPROVED_FIELD");}
 for(const level of [70,75,80,85,90]){const o=convert(make(f,level),d);sensitivity.push({level,ovr:o.channels.ovr?.selected.value??null,pot:o.pot?.selected.value??null});}
 add("monotonic",sensitivity.every((x,i)=>x.ovr!==null&&(i===0||x.ovr>=sensitivity[i-1].ovr)),sensitivity);
 // Each of the 75 archetype identities, with an actual F2 fixture and F4 output.
 for(const row of d.archetype.config.identities){
 const fixture=fixtures.find(x=>x.profile.id==="T0"+(d.weights.positions.indexOf(row.position)+1));
 const o=convert(make(fixture,80,"point",row.id),d);
 add("archetype:"+row.id,o.status==="PROVISIONAL_DOSSIER"&&o.archetype?.computational.candidate===row.id&&o.ovr?.primary===row.position&&o.channels.ovr.selected.value===85&&o.pot.selected.value===89,{primary:o.ovr?.primary??null,archetype:o.archetype?.computational.candidate??null,issues:o.issues});
 }
 // Independent manual weighted-index calculation for nonuniform vectors.
 for(const pos of d.weights.positions){
 const fixture=fixtures.find(x=>x.profile.id==="T0"+(d.weights.positions.indexOf(pos)+1));
 const i=make(fixture);
 for(const e of i.attributes.evidence)if(e.comparison==="POINT")e.anchor=e.attribute.startsWith("S")?90:e.attribute.startsWith("D")?70:80;
 const o=convert(i,d),expected=d.weights.rows.reduce((s,r)=>s+r.weightBP[pos]*(r.id.startsWith("S")?90:r.id.startsWith("D")?70:80),0)/10000;
 add("weighted:"+pos,Math.abs((o.ovr?.diagnostic?.index?.point??-1)-expected)<1e-9&&o.ovr.primary===pos,{expected,actual:o.ovr?.diagnostic?.index?.point??null});
 }
 const dual=convert(make(fixtures.find(x=>x.profile.id==="V02")),d);
 add("secondary-diagnostic",dual.ovr?.primary==="BA"&&dual.ovr.secondary.length===1&&dual.ovr.secondary[0].position==="ES"&&dual.ovr.secondary[0].role==="DIAGNOSTIC_ONLY"&&dual.channels.ovr.selected.value===85);
 variation("expert-agreement",i=>i.expert={ovr:{identity:i.identity,value:85,author:"Synthetic",rationale:"Stipulated",evidenceIds:[i.attributes.evidence[4].id,i.attributes.evidence[5].id]}},o=>o.channels.ovr?.selected.value===85&&o.channels.ovr?.selected.status==="PROVISIONAL_ESTIMATE");
 variation("pot-expert-disagreement",i=>i.expert={pot:{identity:i.identity,value:90,author:"Synthetic",rationale:"Stipulated",evidenceIds:["P1","P2"]}},o=>o.channels.ovr?.selected.value===85&&o.pot?.selected.value===null);
 variation("retrospective",i=>{i.development.knowledgeMode="RETROSPECTIVE_RECONSTRUCTION";i.development.knowledgeCutoff="2019-06-30";i.development.evidence[0].type="POSTERIOR_TRAJECTORY";i.development.evidence[0].observationDate="2011-06-30";i.development.evidence[0].publicationDate="2011-07-01";},o=>o.pot?.selected.value===89&&o.pot.trajectory.posteriorUsed===true&&o.channels.ovr.selected.value===85);
 variation("earlier-prospective-cutoff",i=>i.development.knowledgeCutoff="2009-05-01",o=>o.issues.includes("CURRENT_EVIDENCE_SCOPE_OR_TIME"));
 variation("physical-conversion",i=>{i.physical.heightRealCm=180;i.physical.weightRealKg=70;},o=>o.physical.heightF2BCm===195&&o.physical.weightF2BKg===77);
 variation("legacy-only",i=>{i.development.knowledgeMode="UNKNOWN_LEGACY";i.legacy={pot:90,m2:90};},o=>o.pot?.selected.value===null&&o.legacy.pot===90&&o.channels.ovr.selected.value===85);
 return {results,sensitivity};
}
const result=runIntegration(convertCCS,loadCCS(),[...j('phase-02-4-cases').cases,...j('phase-02-5-cases').cases],j('phase-04-7-position-bridge'));console.log(JSON.stringify(result,null,2));if(result.results.some(x=>!x.pass))process.exitCode=1;
