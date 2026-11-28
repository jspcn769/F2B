import fs from 'node:fs';
import assert from 'node:assert/strict';
import {scorePosition} from './position-scoring.mjs';
import {recommendVersatility} from './position-versatility.mjs';
const read=n=>JSON.parse(fs.readFileSync(new URL('../'+n,import.meta.url),'utf8'));
function runSuite(vers,score,cfg,sc,ph,fixture){
 const run=(p,c=cfg)=>vers(p,sc,ph,c,score),clone=x=>JSON.parse(JSON.stringify(x)), get=id=>fixture.cases.find(x=>x.profile.id===id).profile;
 const proj=o=>({status:o.status,positions:o.proposedPositions,reasons:o.reasons,complete:o.complete});
 const sig=o=>JSON.stringify(proj(o)),b=run(get("V02")),base=get("V02"),alt=(o,p)=>o.alternatives.find(a=>a.position===p),third=(o,p)=>o.tertiaryAssessments?.find(a=>a.position===p);
 const cases=fixture.cases.map(c=>{const o=run(c.profile);return {id:c.profile.id,expectedStatus:c.expectedStatus,expectedPositions:c.expectedPositions,status:o.status,positions:o.proposedPositions,complete:o.complete,reasons:o.reasons,alternatives:o.alternatives,tertiary:o.tertiaryAssessments??[],pass:o.status===c.expectedStatus&&JSON.stringify(o.proposedPositions)===JSON.stringify(c.expectedPositions)};});
 const low=clone(base),high=clone(base);for(const a of high.assessments)if(a.role>0)a.capacity=a.execution=4;
 const reverse=clone(base);reverse.assessments.reverse();for(const a of reverse.assessments)a.evidence.reverse();
 const noNeed=clone(base);noNeed.teamNeeds=["P","AP"];noNeed.legacyPositions=["P","AP","AL"];noNeed.ovr=99;noNeed.pot=99;
 const duplicate=clone(base);duplicate.assessments.push(clone(duplicate.assessments.find(a=>a.key==="I05@EXEC")));
 const w=run(get("V04")),o=run(get("V24")),unknown=run(get("V31"));
 const pairs=cfg.pairs.map(x=>x.positions.join("/")),triples=cfg.triples.map(x=>x.positions.join("/"));
 const tests=[
 ["all_ten_pairs",pairs.length===10&&new Set(pairs).size===10],
 ["all_ten_triples",triples.length===10&&new Set(triples).size===10&&cfg.triples.every(t=>t.pairChecks.every(p=>pairs.includes(p.join("/"))))],
 ["scoring_unchanged",fixture.cases.every(c=>JSON.stringify(run(c.profile).scoring)===JSON.stringify(score(c.profile,sc,ph)))],
 ["unique_and_max_three",cases.every(c=>new Set(c.positions).size===c.positions.length&&c.positions.length<=3)],
 ["no_list_if_primary_unresolved",fixture.cases.every(c=>{const o=run(c.profile);return o.primaryStatus==="PRIMARY_CANDIDATE"||o.proposedPositions.length===0;})],
 ["physical_exclusion",alt(run(get("V09")),"P").state==="EXCLUDED"],
 ["exception_requires_review",alt(run(get("V10")),"P").state==="REVIEW_REQUIRED"&&alt(run(get("V11")),"BA").state==="REVIEW_REQUIRED"],
 ["nonadjacent_possible",run(get("V13")).proposedPositions.join("/")==="P/AL"],
 ["situational_separate",alt(run(get("V08")),"ES").state==="SITUATIONAL"],
 ["duplicate_invariance",sig(run(duplicate))===sig(b)],
 ["permutation_invariance",sig(run(reverse))===sig(b)],
 ["quality_above_minimum_invariance",sig(run(high))===sig(b)],
 ["roster_and_old_fields_ignored",sig(run(noNeed))===sig(b)],
 ["capacity_floor",alt(run(get("V15")),"ES").state==="REVIEW_REQUIRED"],
 ["unknown_execution_not_zero",alt(run(get("V16")),"ES").state==="REVIEW_REQUIRED"],
 ["two_episodes_required",alt(run(get("V14")),"ES").state==="REVIEW_REQUIRED"],
 ["primary_groups_not_reused",alt(run(get("V17")),"ES").state==="REVIEW_REQUIRED"],
 ["missing_group_not_certified",alt(run(get("V29")),"ES").state==="REVIEW_REQUIRED"],
 ["metadata_conflict_blocks",run(get("V22")).proposedPositions.length===0&&run(get("V30")).proposedPositions.length===0],
 ["third_mandatory_ratification",w.reasons.includes("THIRD_REQUIRES_RATIFICATION")&&!w.complete&&w.proposedPositions.length===3],
 ["third_independence",(()=>{const a=alt(w,"ES").witness,b=third(w,"AL").witness;return b.length===3&&new Set(b.map(x=>x.key)).size>=2&&new Set(b.map(x=>x.episode)).size>=2&&!b.some(x=>a.some(y=>x.group===y.group));})()],
 ["third_single_selector_pending",third(run(get("V23")),"AL").state==="REVIEW_REQUIRED"],
 ["overflow_preserved",o.reasons.includes("OVERFLOW_ALTERNATIVES")&&third(o,"P").state==="TERTIARY_REVIEW"&&o.proposedPositions.length===3],
 ["uncertain_alt_order",run(get("V05")).reasons.includes("SECONDARY_ORDER_UNRESOLVED")],
 ["third_stricter_floor",third(run(get("V27")),"AL").state==="NOT_SUPPORTED"&&run(get("V27")).complete],
 ["unknown_score_interval",alt(unknown,"ES").lower===37.5&&alt(unknown,"ES").upper===62.5&&!unknown.complete],
 ["support_witness_correct",alt(b,"ES").witnessScore===72.5&&new Set(alt(b,"ES").witness.map(x=>x.key)).size===2],
 ["specialist_not_penalized",run(get("V01")).complete&&run(get("V01")).proposedPositions.length===1]
 ].map(([id,pass])=>({id,pass}));
 const sensitivity=[-5,0,5].flatMap(a=>[-5,0,5].map(b=>{const cc={...cfg,secondary:{...cfg.secondary,minimumLower:cfg.secondary.minimumLower+a,maximumGap:cfg.secondary.maximumGap-a},tertiary:{...cfg.tertiary,minimumLower:cfg.tertiary.minimumLower+b,maximumGap:cfg.tertiary.maximumGap-b}};const change=fixture.cases.map((c,i)=>{const actual=run(c.profile,cc);return actual.status===cases[i].status&&JSON.stringify(actual.proposedPositions)===JSON.stringify(cases[i].positions)?null:{id:c.profile.id,status:actual.status,positions:actual.proposedPositions};}).filter(Boolean);return {secondaryMin:cc.secondary.minimumLower,secondaryMaxGap:cc.secondary.maximumGap,thirdMin:cc.tertiary.minimumLower,thirdMaxGap:cc.tertiary.maximumGap,same:cases.length-change.length,total:cases.length,changed:change};}));
 return {cases,tests,sensitivity};
}
const results=runSuite(recommendVersatility,scorePosition,read('position-versatility.json'),read('position-scoring.json'),read('physical-matrix.json'),read('phase-02-5-cases.json'));
for(const c of results.cases)assert.equal(c.pass,true,c.id);
for(const t of results.tests)assert.equal(t.pass,true,t.id);
console.log(JSON.stringify(results,null,2));
