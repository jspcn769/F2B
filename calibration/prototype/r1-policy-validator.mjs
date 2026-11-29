// R1 RC1 structural policy validator; no source authentication, no semantic conversion.
const text=v=>typeof v==="string"&&v.trim().length>0;
const day=v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;
const arr=v=>Array.isArray(v);
const int=v=>Number.isInteger(v)&&v>=0&&v<=99;
const win=w=>w&&day(w.start)&&day(w.end)&&w.start<=w.end&&["DAY","MONTH","SEASON","CAREER"].includes(w.precision)&&text(w.basis)&&(w.precision!=="DAY"||w.start===w.end);
const scopeOK=i=>i&&[i.name,i.season,i.teamStage].every(text)&&((text(i.caseId)&&i.playerId===null&&i.membershipId===null)||(i.caseId===null&&text(i.playerId)&&text(i.membershipId)));
export function validateTemporal(t){
 const e=[];if(!t||!day(t.stageStart)||!day(t.stageEnd)||!day(t.stageReferenceDate)||!day(t.researchAsOf)||!day(t.knowledgeCutoff))return ["TEMPORAL_CONTRACT"];
 if(!(t.stageStart<=t.stageReferenceDate&&t.stageReferenceDate<=t.stageEnd&&t.stageReferenceDate<=t.researchAsOf&&t.knowledgeCutoff<=t.researchAsOf))e.push("TEMPORAL_ORDER");
 if(t.mode==="PROSPECTIVE"&&t.knowledgeCutoff>t.stageReferenceDate||t.mode==="RETROSPECTIVE_RECONSTRUCTION"&&t.knowledgeCutoff<t.stageReferenceDate||!["PROSPECTIVE","RETROSPECTIVE_RECONSTRUCTION","UNKNOWN_LEGACY"].includes(t.mode))e.push("KNOWLEDGE_MODE");
 if(!text(t.stageWindowBasis)||!text(t.referenceBasis))e.push("TEMPORAL_BASIS");
 return e;
}
export function validateEvidence(s,t){
 const e=[];if(!s||![s.id,s.sourceId,s.productionGroup,s.locator,s.retrieval,s.observation,s.limitation].every(text)||!day(s.retrievedAt)||!["CURRENT_STAGE","DEVELOPMENT","CONTEXT_ONLY"].includes(s.lane))return ["SOURCE_CONTRACT"];
 if(s.retrievedAt>t.researchAsOf)e.push("RETRIEVAL_AFTER_RESEARCH");
 if(s.kind!=="SYNTHETIC"&&s.kind!=="REAL")e.push("SOURCE_KIND");
 if(!["OPEN","EXCERPT","ARCHIVE","SYNTHETIC_FIXTURE"].includes(s.retrieval)||s.kind==="REAL"&&s.retrieval==="SYNTHETIC_FIXTURE")e.push("RETRIEVAL_STATUS");
 if(s.publicationWindow!==null&&!win(s.publicationWindow))e.push("PUBLICATION_WINDOW");
 if(s.observationWindow!==null&&!win(s.observationWindow))e.push("OBSERVATION_WINDOW");
 if(s.lane==="CONTEXT_ONLY"){
 if(t.mode==="PROSPECTIVE"&&(!win(s.publicationWindow)||s.publicationWindow.end>t.knowledgeCutoff||!win(s.observationWindow)||s.observationWindow.end>t.knowledgeCutoff))e.push("FUTURE_OR_UNKNOWN_PUBLICATION");
 if(t.mode==="RETROSPECTIVE_RECONSTRUCTION"&&(s.publicationWindow&&s.publicationWindow.end>t.knowledgeCutoff||s.observationWindow&&s.observationWindow.end>t.knowledgeCutoff))e.push("AFTER_CUTOFF");return e;
 }
 if(!win(s.observationWindow)||["CAREER"].includes(s.observationWindow.precision))return [...e,"OBSERVATION_SCOPE"];
 if(t.mode==="PROSPECTIVE"&&(!win(s.publicationWindow)||s.publicationWindow.end>t.knowledgeCutoff||s.observationWindow.end>t.knowledgeCutoff))e.push("FUTURE_OR_UNKNOWN_PUBLICATION");
 if(t.mode==="RETROSPECTIVE_RECONSTRUCTION"&&(s.publicationWindow&&s.publicationWindow.end>t.knowledgeCutoff||s.observationWindow.end>t.knowledgeCutoff))e.push("AFTER_CUTOFF");
 if(s.lane==="CURRENT_STAGE"&&(s.observationWindow.start<t.stageStart||s.observationWindow.end>t.stageEnd||s.observationWindow.end>t.stageReferenceDate))e.push("OUTSIDE_STAGE");
 if(s.lane==="DEVELOPMENT"){if(t.mode==="UNKNOWN_LEGACY")e.push("LEGACY_NO_PROJECTION");const y=Number(t.stageReferenceDate.slice(0,4))+10,m=t.stageReferenceDate.slice(5,7),d=Math.min(Number(t.stageReferenceDate.slice(8)),new Date(Date.UTC(y,Number(m),0)).getUTCDate()),end=y+"-"+m+"-"+String(d).padStart(2,"0");if(s.observationWindow.end>end)e.push("HORIZON");}
 return e;
}
export function validateEstimate(x,evidence,policy){
 const e=[];if(!x||!policy.fieldClasses[x.fieldClass]||![x.fieldId,x.rationale,x.inferenceType,x.sourceScope,x.temporalScope,x.methodVersion,x.adjudicator].every(text)||!arr(x.evidenceIds)||!arr(x.dependencies))return ["ESTIMATE_CONTRACT"];
 if(new Set(x.evidenceIds).size!==x.evidenceIds.length)e.push("DUPLICATE_REFERENCE");
 if(x.status==="REVIEW_REQUIRED"&&x.value===null){if(x.lower!==null||x.upper!==null||x.confidence!=="UNKNOWN")e.push("UNRESOLVED_CONTRACT");return e;}
 const tier=policy.levels.find(z=>z.id===x.supportTier);if(!tier)return [...e,"SUPPORT_TIER"];
 if(x.status!=="PROVISIONAL_ESTIMATE"||!int(x.value)||!int(x.lower)||!int(x.upper)||x.lower>x.value||x.value>x.upper)e.push("POINT_RANGE");
 if(!tier.permitted.includes(x.fieldClass))e.push("TIER_FIELD_CLASS");
 if(!tier.confidence.includes(x.confidence))e.push("CONFIDENCE_TIER");
 if(x.upper-x.lower<policy.bounds["minimumWidth"+tier.id])e.push("RANGE_TOO_NARROW");
 if([0,99].includes(x.value))e.push("EXTREME_REQUIRES_TRUSTED_AUTHORITY");
 if(x.evidenceIds.some(id=>!evidence.has(id)))e.push("MISSING_SOURCE_LINK");
 if(tier.id!=="E0"&&!x.evidenceIds.some(id=>evidence.get(id)?.lane==="CURRENT_STAGE"))e.push("STAGE_SUPPORT_REQUIRED");
 if(tier.id==="E3")e.push("E3_REQUIRES_TRUSTED_A_RESULT"); // R1 cannot certify strict output.
 if(tier.id==="E0"&&x.inferenceType!=="MODEL_ASSUMPTION"||tier.id==="E1"&&x.inferenceType!=="FUNCTIONAL_INFERENCE"||tier.id==="E2"&&x.inferenceType!=="DOCUMENTED_CONTEXT")e.push("INFERENCE_TYPE");
 if(tier.id==="E0"&&!x.dependencies.some(id=>evidence.get(id)?.lane==="CURRENT_STAGE"))e.push("E0_CONTEXT_REQUIRED");
 return e;
}
export function validatePhysical(ph,evidence){
 const e=[];if(!ph||typeof ph!=="object")return ["PHYSICAL_CONTRACT"];
 for(const [k,unit] of [["height","cm"],["weight","kg"]]){
  const x=ph[k];
  if(!x||x.unit!==unit||!["REPORTED","INFERRED_B_ONLY","UNKNOWN"].includes(x.basis)||!arr(x.sourceIds)||!text(x.rationale)){e.push("PHYSICAL_FIELD:"+k);continue;}
  if(x.sourceIds.some(id=>!evidence.has(id)))e.push("PHYSICAL_SOURCE_LINK:"+k);
  if(x.basis==="UNKNOWN"){if([x.value,x.lower,x.upper].some(z=>z!==null))e.push("PHYSICAL_UNKNOWN:"+k);continue;}
  if(![x.value,x.lower,x.upper].every(z=>Number.isFinite(z)&&z>0)||x.lower>x.value||x.value>x.upper)e.push("PHYSICAL_RANGE:"+k);
  if(x.basis==="REPORTED"&&!x.sourceIds.length)e.push("PHYSICAL_REPORTED_SOURCE:"+k);
  if(x.basis==="INFERRED_B_ONLY"&&(k!=="weight"||!(x.lower<x.upper)||!x.sourceIds.some(id=>evidence.get(id)?.lane==="CURRENT_STAGE")))e.push("PHYSICAL_INFERENCE:"+k);
 }return e;
}
export function validateOperationalDraft(d,policy){
 const e=[];if(!d||!scopeOK(d.identity)||!["ELIGIBLE","EXCLUDED","REVIEW_REQUIRED"].includes(d.eligibility)||!text(d.eligibilityRationale)||d.mode!=="OPERATIONAL_PROPOSAL"||!arr(d.evidence)||!arr(d.estimates))return ["DRAFT_CONTRACT"];
 for(const k of ["authority","approved","publication","override","selected","canonicalWrite"])if(Object.hasOwn(d,k))e.push("CALLER_AUTHORITY:"+k);
 if(!["SYNTHETIC_TEST","DEVELOPMENT"].includes(d.partition))e.push("PARTITION_FORBIDDEN");
 const te=validateTemporal(d.temporal);e.push(...te);
 if(te.length)return e;
 if(d.eligibility!=="ELIGIBLE"&&d.estimates.length&&d.conditional!==true)e.push("ELIGIBILITY_GATE");
 if(d.eligibility==="EXCLUDED"&&d.estimates.length)e.push("EXCLUDED_NO_CONVERSION");
 const map=new Map(),episodeGroup=new Map(),groupEpisode=new Map(),locEpisode=new Map();
 for(const s of d.evidence){e.push(...validateEvidence(s,d.temporal).map(x=>s?.id+":"+x));if(!s||!text(s.id))continue;if(map.has(s.id))e.push("DUPLICATE_SOURCE_RECORD");map.set(s.id,s);if(d.partition==="SYNTHETIC_TEST"&&s.kind!=="SYNTHETIC"||d.partition==="DEVELOPMENT"&&s.kind!=="REAL")e.push("SYNTHETIC_REAL_MIX");if(s.episodeId!=null){if(!text(s.episodeId)||!text(s.groupId))e.push("EPISODE_GROUP_CONTRACT");else{const k=s.sourceId+"|"+s.locator;if(episodeGroup.has(s.episodeId)&&episodeGroup.get(s.episodeId)!==s.groupId||groupEpisode.has(s.groupId)&&groupEpisode.get(s.groupId)!==s.episodeId||locEpisode.has(k)&&locEpisode.get(k)!==s.episodeId)e.push("INDEPENDENCE_CONFLICT");episodeGroup.set(s.episodeId,s.groupId);groupEpisode.set(s.groupId,s.episodeId);locEpisode.set(k,s.episodeId);}}}
 e.push(...validatePhysical(d.physical,map));
 const seen=new Set();for(const x of d.estimates){if(seen.has(x?.fieldId))e.push("DUPLICATE_FIELD");seen.add(x?.fieldId);e.push(...validateEstimate(x,map,policy).map(k=>x?.fieldId+":"+k));}
 return e;
}
