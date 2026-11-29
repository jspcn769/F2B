// R2 bridge. Pure structural adapter: semantic annotations are supplied by an evaluator.
import {validateTemporal,validateEvidence,validatePhysical} from './r1-policy-validator.mjs';
const txt=x=>typeof x==="string"&&x.trim().length>0;
const arr=Array.isArray;
export function buildEvidenceVector(input,knowledge,routes,allowlist){
 const errors=[],blank=()=>({status:"REVIEW_REQUIRED",errors,publication:false});
 if(!input||!arr(input.sources)||!arr(input.observations)||!arr(input.annotations)||!input.identity||!input.temporal||!input.physical||!input.researchLog)return {...blank(),errors:["INPUT_CONTRACT"]};
 if(!["DEVELOPMENT","SYNTHETIC_TEST"].includes(input.partition)||!allowlist[input.partition]?.includes(input.caseId))errors.push("CASE_NOT_AUTHORIZED");
 const id=input.identity,expected=allowlist.identities?.[input.caseId];if(!expected||!["name","season","teamStage","caseId","playerId","membershipId"].every(key=>id[key]===expected[key]))errors.push("AUTHORIZED_IDENTITY_MISMATCH");
 if(id.caseId!==input.caseId||id.playerId!==null||id.membershipId!==null||![id.name,id.season,id.teamStage].every(txt))errors.push("IDENTITY_SCOPE");
 if(!["ELIGIBLE","REVIEW_REQUIRED","EXCLUDED"].includes(input.eligibility)||!txt(input.eligibilityRationale))errors.push("ELIGIBILITY_CONTRACT");
 if(input.eligibility==="EXCLUDED"&&input.annotations.length)errors.push("EXCLUDED_NO_CONVERSION");
 for(const key of ["authority","approved","publication","override","selected","canonicalWrite","ovr","pot","legacy","labels","predictions"])if(Object.hasOwn(input,key))errors.push("FORBIDDEN_INPUT:"+key);
 errors.push(...validateTemporal(input.temporal));
 const sources=new Map(),obs=new Map(),ann=new Map(),ind=new Map(knowledge.indicators.map(x=>[x.id,x])),attrs=new Set(knowledge.attributes.map(x=>x.id)),epis=new Map(),groups=new Map();
 for(const s of input.sources){if(!s||![s.sourceId,s.dossierId,s.url,s.productionGroup,s.locator,s.retrieval,s.verification].every(txt)||s.dossierId!==input.caseId||sources.has(s.sourceId)){errors.push("SOURCE_SCOPE_OR_DUPLICATE");continue;}if(input.partition==="DEVELOPMENT"&&s.retrieval==="SYNTHETIC_FIXTURE"||input.partition==="SYNTHETIC_TEST"&&s.retrieval!=="SYNTHETIC_FIXTURE")errors.push("SOURCE_KIND");errors.push(...validateEvidence({id:s.sourceId,sourceId:s.sourceId,productionGroup:s.productionGroup,locator:s.locator,retrieval:s.retrieval,retrievedAt:s.retrievedAt,kind:input.partition==="SYNTHETIC_TEST"?"SYNTHETIC":"REAL",lane:"CONTEXT_ONLY",observation:"Source metadata only",limitation:"No observation inferred from metadata",observationWindow:null,publicationWindow:s.publicationWindow},input.temporal).map(x=>s.sourceId+":"+x));sources.set(s.sourceId,s);}
 for(const o of input.observations){if(!o||!txt(o.id)||obs.has(o.id)||!sources.has(o.sourceId)||!txt(o.fact)||!txt(o.limitation)){errors.push("OBSERVATION_CONTRACT");continue;}const s=sources.get(o.sourceId);
 const r={id:o.id,sourceId:o.sourceId,productionGroup:s.productionGroup,locator:s.locator,retrieval:s.retrieval,retrievedAt:s.retrievedAt,kind:input.partition==="SYNTHETIC_TEST"?"SYNTHETIC":"REAL",lane:o.lane,observation:o.fact,limitation:o.limitation,observationWindow:o.window,publicationWindow:s.publicationWindow};
 errors.push(...validateEvidence(r,input.temporal).map(x=>o.id+":"+x));
 if(o.lane==="CURRENT_STAGE"&&o.window?.precision==="DAY"&&(o.episodeId!==input.caseId+":"+o.window.start||o.groupId!==o.episodeId))errors.push("DAY_EPISODE_GROUP");
 if(o.window?.precision!=="DAY"&&(o.episodeId!==null||o.groupId!==null))errors.push("AGGREGATE_FAKE_EPISODE");
 if(o.episodeId!==null){if(epis.has(o.episodeId)&&epis.get(o.episodeId)!==o.groupId||groups.has(o.groupId)&&groups.get(o.groupId)!==o.episodeId)errors.push("INDEPENDENCE_CONFLICT");epis.set(o.episodeId,o.groupId);groups.set(o.groupId,o.episodeId);}
 obs.set(o.id,o);
 }
 errors.push(...validatePhysical(input.physical,new Map([...sources].map(([id,s])=>[id,{...s,lane:input.observations.some(o=>o.sourceId===id&&o.lane==="CURRENT_STAGE")?"CURRENT_STAGE":"CONTEXT_ONLY"}]))));
 for(const a of input.annotations){const o=obs.get(a?.observationId);if(!o||ann.has(a.observationId)||!arr(a.contextIndicators)||!arr(a.attributeLinks)||!txt(a.rationale)||!["E2","E1"].includes(a.supportTier)||!["SUPPORTS","CONTRADICTS","NEUTRAL"].includes(a.polarity)||!["ADEQUATE","LIMITED","UNKNOWN"].includes(a.opportunity)){errors.push("ANNOTATION_CONTRACT");continue;}
 if(o.lane!=="CURRENT_STAGE")errors.push("CONTEXT_NOT_SIGNAL");
 if(a.primaryIndicator!==null&&!ind.has(a.primaryIndicator)||a.contextIndicators.some(x=>!ind.has(x)||x===a.primaryIndicator)||new Set(a.contextIndicators).size!==a.contextIndicators.length)errors.push("INDICATOR_CONTRACT");
 if(a.selector!==null&&!ind.get(a.primaryIndicator)?.selectors.includes(a.selector))errors.push("SELECTOR_CONTEXT");
 if(new Set(a.attributeLinks.map(x=>x?.id)).size!==a.attributeLinks.length||a.attributeLinks.some(x=>!attrs.has(x?.id)||!txt(x?.rationale)))errors.push("ATTRIBUTE_LINK");
 for(const l of a.attributeLinks){const candidates=[a.primaryIndicator,...a.contextIndicators].flatMap(x=>ind.get(x)?.attributeCandidates??[]);const extra=knowledge.supplementalMechanisms.some(m=>m.id===l.mechanismId&&m.attributes.includes(l.id));if(!candidates.includes(l.id)&&!extra)errors.push("UNMAPPED_ATTRIBUTE:"+l.id);}
 if(a.polarity==="CONTRADICTS"&&a.opportunity!=="ADEQUATE")errors.push("NEGATIVE_WITHOUT_OPPORTUNITY");
 if(Object.hasOwn(a,"value")||Object.hasOwn(a,"role")||Object.hasOwn(a,"capacity")||Object.hasOwn(a,"execution"))errors.push("NUMERIC_INFERENCE_FORBIDDEN");
 ann.set(a.observationId,a);
 }
 if(errors.length)return blank();
 const trace=(a,kind)=>{const o=obs.get(a.observationId),s=sources.get(o.sourceId);return {observationId:o.id,sourceId:o.sourceId,episodeId:o.episodeId,groupId:o.groupId,productionGroup:s.productionGroup,scope:o.window,documentaryTier:a.supportTier,transferTier:"E1_CANDIDATE",kind,polarity:a.polarity,opportunity:a.opportunity,rationale:a.rationale,verification:s.verification,limitation:o.limitation};};
 const iv=knowledge.indicators.map(i=>{const signals=[...ann.values()].filter(a=>a.primaryIndicator===i.id||a.contextIndicators.includes(i.id)).map(a=>trace(a,a.primaryIndicator===i.id?"PRIMARY":"CONTEXT"));return {id:i.id,role:null,capacity:null,execution:null,preference:"UNKNOWN",status:signals.length?"SIGNAL_ONLY":"UNKNOWN",signals};});
 const av=knowledge.attributes.map(i=>{const signals=[...ann.values()].flatMap(a=>a.attributeLinks.filter(l=>l.id===i.id).map(l=>({...trace(a,"ATTRIBUTE_LINK"),fieldRationale:l.rationale,mechanismId:l.mechanismId??null})));return {id:i.id,value:null,lower:null,upper:null,status:signals.length?"SIGNAL_ONLY":"UNKNOWN",signals};});
 const rd=routes.map(r=>({id:r.id,position:r.position,coreHits:[...new Set([...ann.values()].map(a=>a.selector).filter(x=>r.core.includes(x)))],supportHits:[...new Set([...ann.values()].map(a=>a.selector).filter(x=>r.support.includes(x)))],status:"DIAGNOSTIC_ONLY"}));
 const active=[...ann.keys()].map(id=>obs.get(id));return {status:input.eligibility==="REVIEW_REQUIRED"?"CONDITIONAL_BRIDGE_READY":"BRIDGE_READY",identity:id,eligibility:input.eligibility,physical:input.physical,indicatorVector:iv,attributeVector:av,routeDiagnostic:rd,counts:{observations:obs.size,annotations:ann.size,indicatorSignals:iv.filter(x=>x.signals.length).length,primaryIndicators:iv.filter(x=>x.signals.some(y=>y.kind==="PRIMARY")).length,attributeSignals:av.filter(x=>x.signals.length).length,datedEpisodeGroups:new Set(active.map(o=>o.episodeId).filter(Boolean)).size,aggregateAnnotations:active.filter(o=>o.window?.precision==="SEASON").length},m2:null,position:null,archetype:null,ovr:null,pot:null,publication:false,errors:[]};
}
