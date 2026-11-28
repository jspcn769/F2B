import fs from 'node:fs';
import * as fn from './ovr-assignment.mjs';
function run(fn,weights,cfg,profiles){
const {transform,qualityIndex,compareModels,rateOVR}=fn,tests=[];const add=(id,pass,actual)=>tests.push({id,pass,actual});const near=(a,b)=>Math.abs(a-b)<1e-9;const ids=weights.rows.map(r=>r.id);
const identity={name:"Synthetic",season:"2008/09",teamStage:"TEST",playerId:null,membershipId:null,caseId:"F54",asOf:"2009-06-30"};
const rating=(v,lo=v,hi=v)=>({status:"PROVISIONAL_ESTIMATE",value:v,lower:lo,upper:hi,confidence:"HIGH",reasons:[],evidenceIds:["E1","E2"]});
const make=(p,v)=>({identity,mode:"SYNTHETIC_TEST",attributeIdentity:identity,positionResult:{identity,status:"COMPUTATIONAL_CANDIDATE",f3:{state:"PROVISIONAL_BRANCH_ONLY",positions:[p]},publication:{allowed:false}},attributeResult:{status:"READ_ONLY_RESULT",synthetic:true,publication:{allowed:false},ratings:Object.fromEntries(ids.map(k=>[k,rating(v)]))}});
const auth=(kind,value,extra={})=>({kind,value,field:"ovr",mode:"SYNTHETIC_TEST",identity,decisionId:"SYNTHETIC",...extra});
for(const p of weights.positions){
 for(let v=0;v<=99;v++){const input=make(p,v),q=qualityIndex(input.attributeResult.ratings,weights,p),m=compareModels(q,cfg),o=rateOVR(input,weights,cfg),expected=Math.floor(transform(v,cfg.models.piecewise.knots)+.5);add(p+"-uniform-"+v,near(q.point,v)&&near(m.specialist.point,m.piecewise.point)&&o.computational.value===([0,95,96].includes(expected)?null:expected)&&!o.publication.allowed,o.computational.value);}
 for(const k of ids){const input=make(p,70),a=qualityIndex(input.attributeResult.ratings,weights,p);input.attributeResult.ratings[k]=rating(80);const b=qualityIndex(input.attributeResult.ratings,weights,p);add(p+"-monotone-"+k,["linear","piecewise","specialist"].every(m=>compareModels(b,cfg)[m].point>=compareModels(a,cfg)[m].point),b.point-a.point);input.attributeResult.ratings[k]={...rating(null,70,80),status:"REVIEW_REQUIRED",reasons:["INTERVAL_ONLY"]};const o=rateOVR(input,weights,cfg);add(p+"-interval-"+k,o.computational.value===null&&o.diagnostic.index.pointCoverage<1&&o.diagnostic.index.informativeIntervalCoverage===1&&o.computational.lower<=transform(a.point,cfg.models.piecewise.knots)&&o.computational.upper>=transform(b.point,cfg.models.piecewise.knots),o.computational);delete input.attributeResult.ratings[k];const u=rateOVR(input,weights,cfg);add(p+"-missing-"+k,u.computational.value===null&&u.diagnostic.index.informativeIntervalCoverage<1&&u.diagnostic.index.upper>u.diagnostic.index.lower,u.diagnostic.index.pointCoverage);}
 const input=make(p,80);const a=rateOVR(input,weights,cfg);input.attributeResult.ratings.M2=rating(99);input.pot=99;input.availability="INJURED";input.archetype="OTHER";const b=rateOVR(input,weights,cfg);add(p+"-separation",a.computational.value===b.computational.value,b.computational.value);
 input.positionResult.f3.positions=[p,weights.positions.find(x=>x!==p)];const o=rateOVR(input,weights,cfg);add(p+"-primary",o.primary===p&&o.secondary.length===1&&o.computational.value===a.computational.value,o.primary);
}
for(const [id,mutate,check] of [
["conflict",i=>i.attributeResult.ratings.C1={...rating(80),reasons:["PROTECTED_FIELD_CONFLICT"]},o=>o.selected.value===null&&o.diagnostic.index.conflicts.includes("C1")],
["unknown-all",i=>i.attributeResult.ratings={},o=>o.selected.value===null&&o.computational.lower===0&&o.computational.upper===96],
["invalid",i=>i.attributeResult.ratings.C1=rating(100),o=>o.errors.length>0&&o.selected.value===null],
["scope",i=>i.attributeIdentity={...identity,asOf:"2010-06-30"},o=>o.errors.includes("UPSTREAM_CONTRACT")],
["position-unresolved",i=>i.positionResult.status="REVIEW_REQUIRED",o=>o.errors.includes("POSITION_UNRESOLVED")],
["mode",i=>i.mode="REAL_REVIEW",o=>o.errors.includes("UPSTREAM_CONTRACT")],
["expert-disagreement",i=>i.expert={identity,value:84,author:"Synthetic",rationale:"contrast",evidenceIds:["E1","E2"]},o=>o.selected.value===null&&o.selected.reasons.includes("CHANNEL_DISAGREEMENT")],
["expert-agreement",i=>i.expert={identity,value:85,author:"Synthetic",rationale:"contrast",evidenceIds:["E1","E2"]},o=>o.selected.value===85],
["expert-incomplete",i=>i.expert={identity,value:85},o=>o.selected.value===null],
]){const i=make("BA",80);mutate(i);const o=rateOVR(i,weights,cfg);add(id,check(o),o.selected);}
for(const [id,v,authority,expected] of [
["protect",80,[auth("APPROVED_FIELD",82)],82],["protect97",80,[auth("APPROVED_FIELD",97,{extraordinary:true})],97],["reject97",80,[auth("APPROVED_FIELD",97)],85],["reject98",80,[auth("APPROVED_FIELD",98)],85],["authority-conflict",80,[auth("APPROVED_FIELD",82),auth("APPROVED_FIELD",83)],null],["wrong-scope",80,[{...auth("APPROVED_FIELD",82),identity:{...identity,season:"2009/10"}}],85],["wrong-mode",80,[{...auth("APPROVED_FIELD",82),mode:"REAL_REVIEW"}],85],["extreme",99,[auth("EXTREME_CONTRAST",96,{rationale:"synthetic contrast",evidenceIds:["E1","E2"]})],96],["extreme-missing",99,[],null],["zero",0,[auth("EXTREME_CONTRAST",0,{rationale:"synthetic contrast",evidenceIds:["E1","E2"]})],0]
]){const o=rateOVR(make("BA",v),weights,cfg,authority);add(id,o.selected.value===expected&&!o.publication.allowed,o.selected);}
const comparison=profiles.map(p=>{const i=make(p.primary,80);i.attributeResult.ratings=Object.fromEntries(ids.map(k=>[k,rating(p.groups[k[0]])]));const o=rateOVR(i,weights,cfg);return {id:p.id,position:p.primary,index:o.diagnostic.index.point,models:Object.fromEntries(Object.entries(o.diagnostic.models).map(([k,v])=>[k,v.point])),candidate:o.computational.value};});
return {tests,comparison};}
const j=p=>JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const r=run(fn,j('phase-05-3-weights.json'),j('phase-05-4-config.json'),j('phase-05-3-diagnostics.json').profiles);console.log(JSON.stringify(r,null,2));if(r.tests.some(t=>!t.pass))process.exitCode=1;
