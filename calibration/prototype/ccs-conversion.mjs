import {assignPosition} from './position-assignment.mjs';
import {scorePosition} from './position-scoring.mjs';
import {recommendVersatility} from './position-versatility.mjs';
import {evidencePriorities} from './evidence-priorities.mjs';
import {assignArchetype} from './archetype-assignment.mjs';
import {rateAttributes} from './attribute-assignment-1.0.1.mjs';
import {rateOVR} from './ovr-assignment.mjs';
import {ratePOT} from './pot-assignment.mjs';
import {scopeValid,sameScope,scopedAuthority,validDate} from './ccs-authority.mjs';
const object=v=>!!v&&typeof v==="object"&&!Array.isArray(v);
const only=(o,keys)=>object(o)&&Object.keys(o).every(k=>keys.includes(k));
const physical=v=>v===null||typeof v==="number"&&Number.isFinite(v)&&v>0;
const blank=reason=>({status:"REVIEW_REQUIRED",value:null,lower:null,upper:null,confidence:"UNKNOWN",reasons:[reason]});
export function convertCCS(input,d){
 const out={version:"1.0-RC1",identity:input?.identity??null,mode:input?.mode??null,status:"REVIEW_REQUIRED",physical:null,position:null,attributes:null,archetype:null,ovr:null,pot:null,m2:null,legacy:null,authority:null,channels:{},issues:[],provenance:{sourcePins:d.sourcePins??{},evidence:null},publication:{allowed:false,bulkAllowed:false},debts:(d.debt.debts??[]).map(x=>x.id)};
 const id=input?.identity,mode=input?.mode,fail=s=>{out.issues.push(s);return out;};
 if(!only(input,["identity","mode","physical","position","attributes","archetype","development","expert","legacy"])||!scopeValid(id,mode))return fail("INPUT_CONTRACT");
 const p=input.position,a=input.attributes??{},ar=input.archetype??{},dev=input.development??{},ex=input.expert??{},ph=input.physical;
 if(!only(p,["eligibility","assessments","evidenceRecords","materialConflict"])||!only(a,["evidence"])||!only(ar,["evidenceRecords"])||!only(dev,["knowledgeMode","knowledgeCutoff","evidence","scenarios","careerEndDate","careerEndEvidenceIds","age","careerPeak"])||!only(ex,["position","attributes","archetype","ovr","pot"])||!only(ph,["heightRealCm","weightRealKg","source"])||!physical(ph.heightRealCm)||!physical(ph.weightRealKg)||!["ELIGIBLE","EXCLUDED","REVIEW_REQUIRED"].includes(p.eligibility))return fail("SECTION_CONTRACT");
 if(mode==="REAL_REVIEW"&&(ph.heightRealCm!==null||ph.weightRealKg!==null)&&(typeof ph.source!=="string"||!ph.source.trim()))return fail("PHYSICAL_SOURCE_REQUIRED");
 const lists=[p.evidenceRecords??[],a.evidence??[],ar.evidenceRecords??[],dev.evidence??[]];if(!lists.every(Array.isArray)||!Array.isArray(p.assessments??[]))return fail("EVIDENCE_ARRAY");
 const legacy=input.legacy??{};if(!only(legacy,["ovr","pot","m2","positions","archetype","attributes"]))return fail("LEGACY_CONTRACT");
 out.legacy=JSON.parse(JSON.stringify(legacy));out.physical={heightRealCm:ph.heightRealCm,weightRealKg:ph.weightRealKg,heightF2BCm:ph.heightRealCm===null?null:ph.heightRealCm+15,weightF2BKg:ph.weightRealKg===null?null:ph.weightRealKg+7,source:ph.source??null};
 const cutoff=dev.knowledgeMode==="PROSPECTIVE"?(dev.knowledgeCutoff??id.asOf):id.asOf;
 if(!validDate(cutoff)||cutoff>id.asOf)return fail("CURRENT_KNOWLEDGE_CUTOFF");
 const check=(r,k)=>object(r)&&sameScope(r.identity,id)&&validDate(r.publicationDate)&&validDate(r.observationDate)&&r.publicationDate<=cutoff&&r.observationDate<=cutoff&&r.kind===(mode==="SYNTHETIC_TEST"?"SYNTHETIC":k);
 if(!lists[0].every(r=>check(r,"REAL"))||!lists[2].every(r=>check(r,"OBSERVATION"))||!lists[1].every(r=>object(r)&&validDate(r.publicationDate)&&validDate(r.observationDate)&&r.publicationDate<=cutoff&&r.observationDate<=cutoff))return fail("CURRENT_EVIDENCE_SCOPE_OR_TIME");
 const auth=scopedAuthority(id,mode,d.position.policy,d.position.supplement,d.inventory);
 out.authority={source:auth.source,authentication:auth.authentication,ratingDecisions:auth.ratings.map(x=>({field:x.field,decisionId:x.decisionId,value:x.value}))};
 out.provenance.evidence=Object.fromEntries(["position","attributes","archetype","development"].map((k,i)=>[k,lists[i].map(r=>r?.id??null)]));
 if(p.eligibility==="EXCLUDED"){out.status="EXCLUDED";return out;}
 try{
 const pd={...d.position,policy:auth.policy,supplement:auth.supplement,scorePosition,recommendVersatility,evidencePriorities};
 out.position=assignPosition({identity:{...id},eligibility:p.eligibility,heightRealCm:ph.heightRealCm,assessments:p.assessments??[],evidenceRecords:lists[0],materialConflict:p.materialConflict===true},ex.position??null,pd);
 if(p.eligibility!=="ELIGIBLE"){out.issues.push("ELIGIBILITY_UNRESOLVED");return out;}
 out.attributes=rateAttributes({identity:id,mode,evidence:lists[1],expert:ex.attributes??[]},d.attributes,d.archetype.fit,auth.attributes);
 const attrs=Object.fromEntries(Object.entries(out.attributes.ratings??{}).map(([k,v])=>[k,v.value]));
 out.archetype=assignArchetype(out.position,{identity:id,mode,attributes:attrs,evidenceRecords:lists[2]},ex.archetype??null,d.archetype);
 out.ovr=rateOVR({identity:id,mode,positionResult:out.position,attributeIdentity:id,attributeResult:out.attributes,expert:ex.ovr??null},d.weights,d.ovr,auth.ratings);
 const bad=(out.attributes.errors??[]).length>0||(out.position.errors??[]).length>0;
 const selected=bad&&out.ovr.selected.status!=="APPROVED_FIELD"?blank("UPSTREAM_EVIDENCE_ERROR"):out.ovr.selected;
 out.pot=ratePOT({...dev,identity:id,mode,knowledgeMode:dev.knowledgeMode??"PROSPECTIVE",referenceDate:id.asOf,knowledgeCutoff:dev.knowledgeCutoff??id.asOf,ovrResult:{...out.ovr,selected},legacy:{pot:legacy.pot,m2:legacy.m2},expert:ex.pot??null},d.pot,auth.ratings);
 out.m2=out.pot.m2;
 out.channels={position:{computational:out.position.computational,expert:out.position.expert,protected:out.position.protectedField,comparison:out.position.comparison},archetype:{computational:out.archetype.computational,expert:out.archetype.expert,comparison:out.archetype.comparison},attributes:{ratings:out.attributes.ratings},ovr:{computational:out.ovr.computational,expert:out.ovr.expert,selected},pot:{computational:out.pot.computational,expert:out.pot.expert,selected:out.pot.selected}};
 for(const [k,v] of Object.entries({position:out.position,attributes:out.attributes,archetype:out.archetype,ovr:out.ovr,pot:out.pot}))for(const e of v.errors??[])out.issues.push(k+":"+e);
 if(selected.value!==null&&out.pot.selected.value!==null&&out.pot.selected.value<selected.value)out.issues.push("POT_BELOW_OVR_PROTECTED_CONFLICT");
 if(out.pot.legacy?.conflict)out.issues.push("LEGACY_M2_POT_CONFLICT");
 out.status=selected.value!==null&&out.pot.selected.value!==null&&out.archetype.computational.candidate!==null&&!out.issues.length&&out.archetype.status!=="CHANNEL_DISAGREEMENT"?"PROVISIONAL_DOSSIER":"REVIEW_REQUIRED";
 return out;
 }catch(e){return fail("MOTOR_ERROR:"+String(e.message));}
}
