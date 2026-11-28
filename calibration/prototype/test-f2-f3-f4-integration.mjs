import fs from 'node:fs';
import {assignArchetype} from './archetype-assignment.mjs';
import {rateAttributes} from './attribute-assignment-1.0.1.mjs';
function integrate(assign,rate,ad,cfg,bridge){
const results=[];const near=(a,b)=>a!==null&&Math.abs(a-b)<1e-9;
for(const pos of bridge.outputs){const identity={...pos.identity,asOf:"2009-06-30"},family=pos.f3.positions[0],eligible=["APPROVED_POSITION_FIELD_ONLY","PROVISIONAL_BRANCH_ONLY"].includes(pos.f3.state);
const ev=(attribute,comparison,anchor,i)=>({id:attribute+":"+comparison+":"+i,attribute,identity,sourceId:"SYN",sourceLocator:attribute+":"+comparison+":"+i,sourceType:"fixture",publicationDate:"2009-06-01",observationDate:"2009-05-01",observation:"Stipulated observation",sampleScope:"Synthetic scope",groupId:attribute+":"+comparison+":"+i,episodeId:attribute+":"+comparison+":"+i,kind:"SYNTHETIC",confidence:"HIGH",opportunity:"ADEQUATE",comparison,anchor,interpreter:"Synthetic evaluator",rationale:"Stipulated comparison",translation:{zone:"Synthetic zone",mechanism:"Stipulated mechanism",responsibility:"Stipulated role",transfer:"Conditional transfer",counterEvidence:"Synthetic contrast"}});
const keys=[...cfg.attributes.filter(x=>x.id!=="M1").map(x=>x.id),...["adaptability","adversityResponse","observableCoordination"].map(x=>"M1:"+x)];
for(const mode of ["unknown","interval","point"]){
const evidence=mode==="unknown"?[]:keys.flatMap(k=>["LOWER","UPPER",...(mode==="point"?["POINT"]:[])].flatMap(c=>[0,1].map(i=>ev(k,c,c==="LOWER"?70:c==="UPPER"?92:80,i))));
const out=rate({identity,mode:"SYNTHETIC_TEST",evidence},cfg,ad.fit);
const attrs=Object.fromEntries(Object.entries(out.ratings).map(([k,v])=>[k,v.value]));
const f3=assign(pos,{identity,mode:"SYNTHETIC_TEST",attributes:attrs,evidenceRecords:[]},null,ad);
const pass=out.status==="READ_ONLY_RESULT"&&!out.publication.allowed&&Object.keys(attrs).length===35&&out.fit.length===75&&out.fit.every(r=>near(r.lower,mode==="unknown"?0:70)&&near(r.upper,mode==="unknown"?99:92)&&(mode==="point"?near(r.point,80):r.point===null))&&f3.computational.candidate===null&&!f3.publication.allowed&&(!eligible||f3.family===family&&f3.candidates.length===15);
results.push({id:pos.identity.caseId+":"+mode,family:family??null,pass});
if(eligible&&mode==="point"){const rows=ad.config.identities.filter(r=>r.position===family);for(const target of rows){const rs=rows.flatMap(row=>row.conditions.flatMap(c=>[0,1].map(i=>({id:c.id+":"+i,selector:c.id,groupId:c.id+":"+i,episodeId:c.id+":"+i,sourceId:"SYN",sourceLocator:c.id+":"+i,season:identity.season,teamStage:identity.teamStage,observation:"Stipulated selector",sampleScope:"Synthetic scope",polarity:row.id===target.id?"SUPPORTS":"CONTRADICTS",confidence:"HIGH",opportunity:"ADEQUATE",kind:"SYNTHETIC",translation:{zone:"Synthetic zone",mechanism:"Stipulated mechanism",responsibility:"Stipulated role",transfer:"Conditional transfer",counterEvidence:"Synthetic contrast"}}))));const x=assign(pos,{identity,mode:"SYNTHETIC_TEST",attributes:attrs,evidenceRecords:rs},null,ad);results.push({id:pos.identity.caseId+":"+target.id,family,pass:x.computational.candidate===target.id&&!x.publication.allowed});}}
}}return results;}
const j=p=>JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const results=integrate(assignArchetype,rateAttributes,{config:j('phase-03-6-config.json'),fit:j('phase-03-5-fit.json'),comparison:j('phase-03-4-comparison.json')},j('phase-04-6-config.json'),j('phase-04-7-position-bridge.json'));console.log(JSON.stringify(results,null,2));if(results.some(x=>!x.pass))process.exitCode=1;
