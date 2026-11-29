// CCS 2.0 R6 — E02, read-only experimental orchestrator.
// Semantic proposals are frozen expert inputs, not learned inference.
import {buildEvidenceVector} from './evidence-bridge.mjs';
import {operationalPosition} from './operational-position.mjs';
import {operationalArchetype} from './operational-archetype.mjs';
import {estimateOperationalAttributes} from './operational-attributes.mjs';
import {rate} from './operational-ratings.mjs';
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const txt=x=>typeof x==='string'&&x.trim().length>0;
const same=(a,b)=>a&&b&&['caseId','name','season','teamStage','playerId','membershipId'].every(k=>a[k]===b[k]);
const require=(v,m)=>{if(!v)throw Error(m);};
export function integrate(c,env){
 const {allowlist,protectedReferences,bridgeConfig,positionConfig,physicalConfig,archetypeConfig,attributeConfig,evidencePolicy,weights,ovrConfig,potConfig,ratingConfig}=env;
 const b=c.bridge,ctx=c.attributeContext,id=b.identity;
 require(c.caseId===b.caseId&&b.partition==='DEVELOPMENT'&&allowlist.DEVELOPMENT.includes(c.caseId),'DEVELOPMENT_GATE');
 require(same(id,allowlist.identities[c.caseId])&&same(id,ctx.identity)&&id.playerId===null&&id.membershipId===null,'IDENTITY_GATE');
 require(!protectedReferences.some(x=>x.name===id.name&&x.season===id.season),'PROTECTED_REFERENCE_COLLISION');
 require([c.positionProposal,c.archetypeProposal,c.attributeProposal,ctx].every(x=>x.caseId===c.caseId)&&(!c.ratingProposal||c.ratingProposal.caseId===c.caseId),'HANDOFF_IDENTITY');
 require(eq(ctx.temporal,b.temporal)&&ctx.eligibility===b.eligibility,'TEMPORAL_ELIGIBILITY_HANDOFF');
 for(const k of ['authority','approved','canonicalWrite','publication','override','labels','predictions'])require(!Object.hasOwn(c,k),'FORBIDDEN_INPUT:'+k);
 const sources=new Map(b.sources.map(s=>[s.sourceId,s]));
 for(const s of c.supplementalSources){require(s.caseId===c.caseId&&txt(s.id)&&!sources.has(s.id)&&/^https?:\/\//.test(s.url)&&txt(s.claim)&&txt(s.limitation),'SUPPLEMENTAL_SOURCE');sources.set(s.id,s);}
 const prior=new Map(b.observations.map(o=>[o.id,o])),obs=new Set();
 for(const o of ctx.observations){require(txt(o.id)&&!obs.has(o.id)&&sources.has(o.sourceId)&&txt(o.fact)&&txt(o.limitation),'OBSERVATION_SOURCE_GATE');obs.add(o.id);const old=prior.get(o.id);
 if(old)require(old.sourceId===o.sourceId&&old.fact===o.fact&&eq(old.window,o.window)&&old.lane===o.lane,'OBSERVATION_CHANGED');
 else require(c.supplementalSources.some(s=>s.id===o.sourceId),'UNKNOWN_SUPPLEMENTAL_OBSERVATION');
 if(o.lane==='CURRENT_STAGE')require(o.window?.start>=ctx.temporal.stageStart&&o.window?.end<=ctx.temporal.stageEnd&&o.window.start<=o.window.end,'STAGE_WINDOW');}
 for(const s of c.positionSources)require(s.caseId===c.caseId&&txt(s.sourceId)&&/^https?:\/\//.test(s.url)&&txt(s.claim),'POSITION_SOURCE_SCOPE');
 const vector=buildEvidenceVector(b,bridgeConfig,positionConfig.routes,allowlist);
 require(!vector.errors.length&&['BRIDGE_READY','CONDITIONAL_BRIDGE_READY'].includes(vector.status),'R2:'+JSON.stringify(vector.errors));
 const position=operationalPosition(vector,c.positionProposal,positionConfig,physicalConfig);
 require(!position.errors.length,'R3_POSITION:'+JSON.stringify(position.errors));
 const archetype=operationalArchetype(vector,position,c.archetypeProposal,archetypeConfig);
 require(!archetype.errors.length,'R3_ARCHETYPE:'+JSON.stringify(archetype.errors));
 const status=position.selected.length&&archetype.selected?'R3_PROVISIONAL_READY':'R3_CONDITIONAL_REVIEW';
 require(status===ctx.r3Status&&eq(position.selected,ctx.position)&&archetype.selected===ctx.archetype,'R3_R4_HANDOFF');
 const posRecord={caseId:c.caseId,identity:id,position,archetype,status,publication:false};
 const attributes=estimateOperationalAttributes(c.attributeProposal,attributeConfig,evidencePolicy,{...ctx,r3Status:status,position:position.selected,archetype:archetype.selected});
 require(!attributes.errors.length&&attributes.attributes.length===35,'R4:'+JSON.stringify(attributes.errors));
 const rating=rate({caseId:c.caseId,positionRecord:posRecord,attributeRecord:attributes,context:{...ctx,sources:c.supplementalSources},proposal:c.ratingProposal,strictComparison:c.strictComparison},weights,ovrConfig,potConfig,ratingConfig);
 require(!rating.publication&&rating.canonicalSelected===null,'R5_AUTHORITY');
 require([vector,position,archetype,attributes].every(x=>x.publication===false),'PUBLICATION_GATE');
 const eligible=b.eligibility==='ELIGIBLE';
 const complete=eligible&&position.selected.length>0&&archetype.selected!==null&&attributes.eligibleComplete===true&&rating.ovr?.value!=null&&rating.pot?.value!=null&&rating.m2===rating.pot.value;
 const flags=[];
 if(!eligible)flags.push('ELIGIBILITY_PENDING');
 if(!position.selected.length)flags.push('POSITION_PENDING');
 if(archetype.confidence==='LOW')flags.push('ARCHETYPE_LOW_CONFIDENCE');
 if(rating.ovr?.weightBPByTier.E0>=5000)flags.push('E0_MAJORITY_WEIGHT');
 if(rating.ovr&&rating.ovr.upper-rating.ovr.lower>=25)flags.push('WIDE_OVR_ENVELOPE');
 if(rating.diagnostic.some(x=>Math.abs(x.difference)>=5))flags.push('POSITION_SENSITIVITY_5_PLUS');
 if(rating.pot?.value!=null)flags.push('POT_EXPERT_HYPOTHESIS');
 if(attributes.coherenceFlags.length)flags.push('ATTRIBUTE_PAIR_REVIEW');
 flags.push('NO_INDEPENDENT_GOLDEN_LABEL');
 return {caseId:c.caseId,identity:id,eligibility:b.eligibility,temporal:b.temporal,status:complete?'PROVISIONAL_COMPLETE':eligible?'REVIEW_REQUIRED':'CONDITIONAL_ONLY',publication:false,canonicalSelected:null,sourceScope:{r2:b.sources.length,r3:c.positionSources.length,r4:c.supplementalSources.length,observations:ctx.observations.length,independenceEstablished:false},bridge:vector,position,archetype,attributes,rating,flags};
}
export function runE02(input,env){require(input.lot==='E02'&&input.partition==='DEVELOPMENT'&&input.cases.length===5&&new Set(input.cases.map(c=>c.caseId)).size===5,'LOT_GATE');const e={...env,allowlist:input.allowlist,protectedReferences:input.protectedReferencePolicy.allowlist};return input.cases.map(c=>integrate(c,e));}
export function checks(input,env,expected){const tests=[],ok=(id,f)=>{try{tests.push({id,pass:!!f()});}catch(e){tests.push({id,pass:false,error:String(e)});}},reject=f=>{try{f();return false;}catch{return true;}},run=i=>runE02(i,env),o=run(input),mut=f=>{let i=JSON.parse(JSON.stringify(input));f(i);return i;};
 ok('five_cases',()=>o.length===5);ok('four_complete',()=>o.filter(x=>x.status==='PROVISIONAL_COMPLETE').length===4);ok('one_conditional',()=>o.filter(x=>x.status==='CONDITIONAL_ONLY').length===1);ok('replay',()=>eq(o,expected));
 for(const x of o){const id=x.caseId;ok(id+'_bridge',()=>x.bridge.indicatorVector.length===40&&x.bridge.attributeVector.length===35);ok(id+'_attributes',()=>x.attributes.attributes.length===35&&x.attributes.coverage.points===35);ok(id+'_identity',()=>same(x.identity,x.bridge.identity)&&same(x.identity,x.rating.identity));ok(id+'_authority',()=>x.canonicalSelected===null&&!x.publication&&!x.rating.publication);ok(id+'_physical',()=>x.position.physicalF2B.heightCm===x.bridge.physical.height.value+15&&x.position.physicalF2B.weightKg===x.bridge.physical.weight.value+7);ok(id+'_rating',()=>x.status==='CONDITIONAL_ONLY'?x.rating.ovr===null&&x.rating.pot===null&&x.rating.m2===null&&x.position.selected.length===0:x.rating.pot.value>=x.rating.ovr.value&&x.rating.m2===x.rating.pot.value&&x.rating.ovr.position===x.position.selected[0]);ok(id+'_strict_separate',()=>x.rating.strictComparison.ovr===null&&x.rating.strictComparison.pot===null);}
 ok('holdout_rejected',()=>reject(()=>run(mut(i=>i.cases[0].bridge.partition='HOLDOUT_CANDIDATE'))));ok('duplicate_rejected',()=>reject(()=>run(mut(i=>i.cases[1]=i.cases[0]))));ok('identity_rejected',()=>reject(()=>run(mut(i=>i.cases[0].attributeContext.identity.name='Different'))));ok('canonical_id_rejected',()=>reject(()=>run(mut(i=>i.cases[0].bridge.identity.playerId='PLY-X'))));ok('protected_collision_rejected',()=>reject(()=>run(mut(i=>i.protectedReferencePolicy.allowlist.push({name:i.cases[0].bridge.identity.name,season:i.cases[0].bridge.identity.season})))));ok('source_rejected',()=>reject(()=>run(mut(i=>i.cases[0].attributeContext.observations[0].sourceId='FAKE'))));ok('changed_observation_rejected',()=>reject(()=>run(mut(i=>i.cases[0].attributeContext.observations[0].fact='Different'))));ok('wrong_position_rejected',()=>reject(()=>run(mut(i=>i.cases[1].attributeContext.position=['P']))));ok('injected_authority_rejected',()=>reject(()=>run(mut(i=>i.cases[0].authority=true))));ok('cross_case_proposal_rejected',()=>reject(()=>run(mut(i=>i.cases[1].ratingProposal.caseId=i.cases[0].caseId))));ok('future_stage_rejected',()=>reject(()=>run(mut(i=>i.cases[0].attributeContext.observations[0].window.end='2026-11-29'))));return tests;}
