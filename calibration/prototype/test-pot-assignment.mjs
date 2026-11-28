import fs from 'node:fs';
import {ratePOT} from './pot-assignment.mjs';
function run(rate,cfg){
const tests=[],add=(id,pass,actual)=>tests.push({id,pass,actual});const identity={name:"Synthetic",season:"2008/09",teamStage:"TEST",playerId:null,membershipId:null,caseId:"F55",asOf:"2009-06-30"};
const ev=(i)=>({id:"E"+i,identity,groupId:"G"+i,episodeId:"EP"+i,sourceId:"SYN",sourceLocator:"L"+i,publicationDate:"2009-06-01",observationDate:"2009-05-01",kind:"SYNTHETIC",confidence:"HIGH",mechanism:"Stipulated developmental mechanism",constraints:"Stipulated limits",counterEvidence:"Stipulated counterevidence",type:"DEVELOPMENT"});
const make=(base=80,peaks=[82,86,90])=>({identity,mode:"SYNTHETIC_TEST",knowledgeMode:"PROSPECTIVE",referenceDate:identity.asOf,knowledgeCutoff:identity.asOf,ovrResult:{identity,selected:{status:"PROVISIONAL_ESTIMATE",value:base,lower:base,upper:base,reasons:[]},publication:{allowed:false}},evidence:[ev(1),ev(2)],scenarios:cfg.policy.scenarios.map((kind,i)=>({kind,complete:true,rationale:"Stipulated development",constraints:"Stipulated limits",counterEvidence:"Stipulated contrast",milestones:[{date:"2012-06-30",ovr:peaks[i],sustainable:true,rationale:"Stipulated level",evidenceIds:["E1","E2"]},{date:"2019-06-30",ovr:Math.max(0,peaks[i]-5),sustainable:true,rationale:"Stipulated later level",evidenceIds:["E1","E2"]}]}))});
const auth=(kind,value,extra={})=>({kind,value,identity,mode:"SYNTHETIC_TEST",field:"pot",decisionId:"SYNTHETIC",...extra});
for(let base=1;base<=94;base++){for(const gap of [0,1,3,6,12]){const peaks=[base,Math.min(96,base+gap),Math.min(96,base+gap+2)],o=rate(make(base,peaks),cfg);add("floor-"+base+"-"+gap,o.computational.value===([95,96].includes(peaks[1])?null:peaks[1])&&o.computational.lower===base&&o.computational.upper===peaks[2]&&!o.publication.allowed,o.computational);}}
for(const [id,mutate,check] of [
["decline",i=>i.scenarios.forEach(s=>s.milestones.forEach(m=>m.ovr=70)),o=>o.selected.value===80],
["no-evidence",i=>i.evidence=[],o=>o.selected.value===null],
["no-scenarios",i=>i.scenarios=[],o=>o.selected.value===null&&o.selected.upper===96],
["age-invariance",i=>i.age=37,o=>o.selected.value===86],
["past-peak-invariance",i=>i.careerPeak=96,o=>o.selected.value===86],
["legacy-preserve",i=>i.legacy={pot:90,m2:88},o=>o.legacy.conflict&&o.legacy.pot===90&&o.legacy.m2===88&&o.m2.value===86],
["legacy-only",i=>{i.knowledgeMode="UNKNOWN_LEGACY";i.legacy={pot:90,m2:90}},o=>o.selected.value===null&&o.legacy.pot===90],
["future-source",i=>i.evidence[0].publicationDate="2010-01-01",o=>o.selected.value===null&&o.errors.length>0],
["prospective-leak",i=>i.knowledgeCutoff="2010-01-01",o=>o.errors.includes("KNOWLEDGE_MODE")],
["posterior-prospective",i=>i.evidence[0].type="POSTERIOR_TRAJECTORY",o=>o.selected.value===null],
["retrospective",i=>{i.knowledgeMode="RETROSPECTIVE_RECONSTRUCTION";i.knowledgeCutoff="2019-06-30";i.evidence[0].type="POSTERIOR_TRAJECTORY";i.evidence[0].observationDate="2011-06-30";i.evidence[0].publicationDate="2011-07-01"},o=>o.selected.value===86&&o.trajectory.posteriorUsed],
["posterior-after-milestone",i=>{i.knowledgeMode="RETROSPECTIVE_RECONSTRUCTION";i.knowledgeCutoff="2019-06-30";i.evidence[0].type="POSTERIOR_TRAJECTORY";i.evidence[0].observationDate="2014-06-30";i.evidence[0].publicationDate="2014-07-01"},o=>o.selected.value===null],
["scope",i=>i.evidence[0].identity={...identity,season:"2010/11"},o=>o.selected.value===null],
["relabel",i=>i.evidence[1].sourceLocator=i.evidence[0].sourceLocator,o=>o.selected.value===null],
["same-group",i=>{i.evidence[1].groupId=i.evidence[0].groupId;i.evidence[1].episodeId=i.evidence[0].episodeId},o=>o.selected.value===null],
["duplicate",i=>i.evidence.push(i.evidence[0]),o=>o.selected.value===null],
["order",i=>i.scenarios[0].milestones[0].ovr=94,o=>o.errors.includes("SCENARIO_ORDER")],
["incomplete",i=>i.scenarios[0].milestones.pop(),o=>o.selected.value===null],
["unjustified-shortening",i=>i.careerEndDate="2012-06-30",o=>o.selected.value===null],
["career-end",i=>{i.careerEndDate="2012-06-30";i.evidence.push({...ev(3),type:"CAREER_END"},{...ev(4),type:"CAREER_END"});i.careerEndEvidenceIds=["E3","E4"];i.scenarios.forEach(s=>s.milestones.pop())},o=>o.selected.value===86&&o.trajectory.end==="2012-06-30"],
["non-sustainable",i=>i.scenarios[1].milestones[0].sustainable=false,o=>o.selected.value===null],
["invalid97",i=>i.scenarios[1].milestones[0].ovr=97,o=>o.selected.value===null],
["unknown-ovr",i=>i.ovrResult.selected={status:"REVIEW_REQUIRED",value:null,lower:70,upper:90,reasons:[]},o=>o.selected.value===null&&o.selected.lower===70&&o.selected.upper===96],
["ovr-interval",i=>{i.ovrResult.selected.lower=77;i.ovrResult.selected.upper=92},o=>o.selected.value===86&&o.selected.lower===79&&o.selected.upper===92],
["ovr97",i=>i.ovrResult.selected={status:"APPROVED_FIELD",value:97,lower:97,upper:97,reasons:[]},o=>o.selected.value===null&&o.selected.upper===97],
["expert-disagreement",i=>i.expert={identity,value:88,author:"Synthetic",rationale:"contrast",evidenceIds:["E1","E2"]},o=>o.selected.value===null&&o.selected.reasons.includes("CHANNEL_DISAGREEMENT")],
["expert-agreement",i=>i.expert={identity,value:86,author:"Synthetic",rationale:"contrast",evidenceIds:["E1","E2"]},o=>o.selected.value===86],
["expert-incomplete",i=>i.expert={identity,value:86},o=>o.selected.value===null],
]){const i=make();mutate(i);const o=rate(i,cfg);add(id,check(o),{selected:o.selected,errors:o.errors});}
for(const [id,base,peaks,a,expected] of [
["protect",80,[82,86,90],[auth("APPROVED_FIELD",89)],89],["protect-below-floor",80,[82,86,90],[auth("APPROVED_FIELD",79)],79],["protect97",80,[82,86,90],[auth("APPROVED_FIELD",97,{extraordinary:true})],97],["reject97",80,[82,86,90],[auth("APPROVED_FIELD",97)],86],["reject98",80,[82,86,90],[auth("APPROVED_FIELD",98)],86],["wrong-field",80,[82,86,90],[{...auth("APPROVED_FIELD",89),field:"ovr"}],86],["wrong-mode",80,[82,86,90],[{...auth("APPROVED_FIELD",89),mode:"REAL_REVIEW"}],86],["authority-conflict",80,[82,86,90],[auth("APPROVED_FIELD",89),auth("APPROVED_FIELD",90)],null],["extreme",90,[93,96,96],[auth("EXTREME_CONTRAST",96,{rationale:"contrast",evidenceIds:["E1","E2"]})],96],["extreme-block",90,[93,96,96],[],null],["zero-block",0,[0,0,0],[],null],["zero-authorized",0,[0,0,0],[auth("EXTREME_CONTRAST",0,{rationale:"contrast",evidenceIds:["E1","E2"]})],0]
]){const o=rate(make(base,peaks),cfg,a);add(id,o.selected.value===expected&&!o.publication.allowed&&(id!=="protect-below-floor"||o.selected.reasons.includes("PROTECTED_POT_BELOW_OVR")),o.selected);}
return tests;}
const cfg=JSON.parse(fs.readFileSync(new URL('../phase-05-5-config.json',import.meta.url),'utf8'));const results=run(ratePOT,cfg);console.log(JSON.stringify(results,null,2));if(results.some(t=>!t.pass))process.exitCode=1;
