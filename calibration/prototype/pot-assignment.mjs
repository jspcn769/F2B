// F5.5 RC1 — structured scenario consumer; no empirical prediction or writes.
const txt=v=>typeof v==="string"&&v.trim().length>0;
const date=v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;
const integer=(v,max=96)=>Number.isInteger(v)&&v>=0&&v<=max;
const keys=["name","season","teamStage","playerId","membershipId","caseId","asOf"];
const same=(a,b)=>a&&b&&keys.every(k=>Object.hasOwn(a,k)&&Object.hasOwn(b,k)&&a[k]===b[k]);
const valid=s=>s&&keys.every(k=>Object.hasOwn(s,k))&&["name","season","teamStage"].every(k=>txt(s[k]))&&date(s.asOf)&&["playerId","membershipId","caseId"].every(k=>s[k]===null||txt(s[k]))&&(txt(s.caseId)||txt(s.playerId)&&txt(s.membershipId));
const blank=(reasons=[])=>({status:"REVIEW_REQUIRED",value:null,lower:null,upper:null,confidence:"UNKNOWN",reasons});
const horizon=(d,n)=>{const y=Number(d.slice(0,4))+n,m=d.slice(5,7),day=Math.min(Number(d.slice(8,10)),new Date(Date.UTC(y,Number(m),0)).getUTCDate());return String(y).padStart(4,"0")+"-"+m+"-"+String(day).padStart(2,"0");};
export function ratePOT(input,cfg,authority=[]){
 const out={identity:input?.identity??null,status:"REVIEW_REQUIRED",computational:blank(),selected:blank(),expert:null,trajectory:null,legacy:null,m2:null,errors:[],publication:{allowed:false,bulkAllowed:false}};
 const id=input?.identity,mode=input?.mode,k=input?.knowledgeMode,ref=input?.referenceDate,cut=input?.knowledgeCutoff,ovr=input?.ovrResult?.selected;
 const finish=()=>{out.m2={status:"DERIVED_READ_ONLY_ALIAS",value:out.selected.value,source:"POT",writable:false};return out;};
 if(!valid(id)||!["REAL_REVIEW","SYNTHETIC_TEST"].includes(mode)||!Object.hasOwn(cfg.modes,k)||!date(ref)||!date(cut)||id.asOf!==ref||!Array.isArray(authority)||!same(input?.ovrResult?.identity,id)||input.ovrResult.publication?.allowed!==false){out.errors.push("INPUT_CONTRACT");return finish();}
 const raw=input.legacy??{};if(["pot","m2"].some(f=>raw[f]!==undefined&&raw[f]!==null&&!integer(raw[f],99))){out.errors.push("LEGACY_RANGE");return finish();}
 out.legacy={pot:raw.pot??null,m2:raw.m2??null,conflict:raw.pot!=null&&raw.m2!=null&&raw.pot!==raw.m2,mode:"UNKNOWN_LEGACY",preserved:true};
 const auth=authority.filter(a=>a&&a.mode===mode&&a.field==="pot"&&same(a.identity,id)&&txt(a.decisionId));
 const approved=auth.filter(a=>a.kind==="APPROVED_FIELD"&&integer(a.value,97)&&(a.value!==97||a.extraordinary===true));
 const keep=()=>{if(new Set(approved.map(a=>a.value)).size>1){out.selected=blank(["APPROVAL_CONFLICT"]);return;}if(approved.length){const v=approved[0].value;out.selected={status:"APPROVED_FIELD",value:v,lower:v,upper:v,confidence:"UNKNOWN",reasons:[...(v!==out.computational.value?["PROTECTED_FIELD_COMPARISON_REQUIRED"]:[]),...(integer(ovr?.value,97)&&v<ovr.value?["PROTECTED_POT_BELOW_OVR"]:[])],decisionIds:approved.map(a=>a.decisionId)};}};
 if(k==="UNKNOWN_LEGACY"){out.selected=blank(["LEGACY_ONLY"]);keep();return finish();}
 if(k==="PROSPECTIVE"&&cut>ref||k==="RETROSPECTIVE_RECONSTRUCTION"&&cut<ref){out.errors.push("KNOWLEDGE_MODE");keep();return finish();}
 if(!ovr||!["APPROVED_FIELD","PROVISIONAL_ESTIMATE","REVIEW_REQUIRED","UNKNOWN"].includes(ovr.status)||!(ovr.value===null||integer(ovr.value,97))||!((ovr.lower===null&&ovr.upper===null)||(integer(ovr.lower,97)&&integer(ovr.upper,97)&&ovr.lower<=ovr.upper&&(ovr.value===null||ovr.value>=ovr.lower&&ovr.value<=ovr.upper)))){out.errors.push("OVR_CONTRACT");keep();return finish();}
 const floor=ovr.lower??ovr.value??0;
 if(ovr.value===97||ovr.upper===97){out.computational={...blank(["RESERVED_CURRENT_OVR"]),lower:floor,upper:97};out.selected=out.computational;keep();return finish();}
 if(ovr.value===null||!["APPROVED_FIELD","PROVISIONAL_ESTIMATE"].includes(ovr.status)||(ovr.reasons??[]).some(r=>r.includes("CONFLICT"))){out.computational={...blank(["CURRENT_OVR_UNRESOLVED"]),lower:floor,upper:96};out.selected=out.computational;keep();return finish();}
 const base=ovr.value,end=horizon(ref,cfg.horizon.years),stop=input.careerEndDate??end;
 if(!date(stop)||stop<ref||stop>end){out.errors.push("HORIZON");keep();return finish();}
 const evidence=input.evidence??[],scenarios=input.scenarios??[];
 if(!Array.isArray(evidence)||!Array.isArray(scenarios)){out.errors.push("ARRAY_CONTRACT");keep();return finish();}
 const map=new Map(),groups=new Map(),locators=new Map(),episodes=new Map();
 for(const e of evidence){
 if(!e||!txt(e.id)||!same(e.identity,id)||!txt(e.groupId)||!txt(e.episodeId)||!txt(e.sourceId)||!txt(e.sourceLocator)||!date(e.publicationDate)||!date(e.observationDate)||e.publicationDate>cut||e.observationDate>cut||e.observationDate>stop||e.kind!==(mode==="SYNTHETIC_TEST"?"SYNTHETIC":"REAL")||!["HIGH","MEDIUM"].includes(e.confidence)||!txt(e.mechanism)||!txt(e.constraints)||!txt(e.counterEvidence)||!["DEVELOPMENT","POSTERIOR_TRAJECTORY","CAREER_END"].includes(e.type)||k==="PROSPECTIVE"&&e.type==="POSTERIOR_TRAJECTORY"||e.observationDate>ref&&e.type!=="POSTERIOR_TRAJECTORY"&&e.type!=="CAREER_END"){out.errors.push("EVIDENCE_CONTRACT:"+String(e?.id));continue;}
 const loc=JSON.stringify([e.sourceId,e.sourceLocator]);if(map.has(e.id)||groups.has(e.groupId)&&groups.get(e.groupId)!==e.episodeId||episodes.has(e.episodeId)&&episodes.get(e.episodeId)!==e.groupId||locators.has(loc)&&locators.get(loc)!==e.episodeId){out.errors.push("INDEPENDENCE_CONFLICT:"+e.id);continue;}map.set(e.id,e);groups.set(e.groupId,e.episodeId);episodes.set(e.episodeId,e.groupId);locators.set(loc,e.episodeId);
 }
 const linked=ids=>{if(!Array.isArray(ids)||new Set(ids).size!==ids.length)return null;const es=ids.map(x=>map.get(x));return es.every(Boolean)&&new Set(es.map(e=>e.groupId)).size>=2&&new Set(es.map(e=>e.episodeId)).size>=2?es:null;};
 if(stop!==end){const es=linked(input.careerEndEvidenceIds);if(!es||es.some(e=>e.type!=="CAREER_END"))out.errors.push("CAREER_END_EVIDENCE");}
 const by=new Map();
 for(const s of scenarios){if(!s||!cfg.policy.scenarios.includes(s.kind)||by.has(s.kind)||!Array.isArray(s.milestones)||!s.milestones.length||s.complete!==true||!txt(s.rationale)||!txt(s.constraints)||!txt(s.counterEvidence)){out.errors.push("SCENARIO_CONTRACT");continue;}
 let last=ref;const ms=[];for(const m of s.milestones){const es=linked(m?.evidenceIds);if(!m||!date(m.date)||m.date<=last||m.date>stop||!integer(m.ovr)||m.sustainable!==true||!txt(m.rationale)||!es||es.some(e=>e.type==="CAREER_END"||e.observationDate>m.date)){out.errors.push("MILESTONE_CONTRACT:"+s.kind);continue;}last=m.date;ms.push(m);}
 if(last!==stop)out.errors.push("INCOMPLETE_HORIZON:"+s.kind);
 by.set(s.kind,{peak:Math.max(base,...ms.map(m=>m.ovr)),milestones:ms});}
 if(out.errors.length||by.size!==3){out.computational={...blank(["TRAJECTORY_UNRESOLVED"]),lower:floor,upper:96};out.selected=out.computational;keep();return finish();}
 const a=by.get("CONSERVATIVE"),b=by.get("REFERENCE"),c=by.get("FAVORABLE");
 if(a.peak>b.peak||b.peak>c.peak){out.errors.push("SCENARIO_ORDER");out.computational={...blank(["SCENARIO_CONFLICT"]),lower:floor,upper:96};out.selected=out.computational;keep();return finish();}
 const used=[...new Set([...by.values()].flatMap(s=>s.milestones.flatMap(m=>m.evidenceIds)))];let v=b.peak;const reasons=[];
 if([0,95,96].includes(v)&&!auth.some(a=>a.kind==="EXTREME_CONTRAST"&&a.value===v&&txt(a.rationale)&&linked(a.evidenceIds)&&a.evidenceIds.every(x=>used.includes(x)))){v=null;reasons.push("EXTREME_GATE");}
 out.trajectory={referenceDate:ref,knowledgeCutoff:cut,knowledgeMode:k,end:stop,scenarios:Object.fromEntries(by),evidenceIds:used,posteriorUsed:used.some(x=>map.get(x).type==="POSTERIOR_TRAJECTORY")};
 out.computational={status:v===null?"REVIEW_REQUIRED":"PROVISIONAL_ESTIMATE",value:v,lower:Math.max(floor,a.peak-(base-floor)),upper:Math.max(c.peak,ovr.upper??base),confidence:"UNKNOWN",reasons};out.selected={...out.computational};
 if(input.expert!=null){const ex=input.expert;const usable=same(ex.identity,id)&&integer(ex.value)&&ex.value>=base&&txt(ex.author)&&txt(ex.rationale)&&linked(ex.evidenceIds)&&ex.evidenceIds.every(x=>used.includes(x));out.expert={proposal:ex,status:usable?"PENDING_RATIFICATION":"INCOMPLETE"};if(!usable||v===null||ex.value!==v)out.selected={...out.computational,status:"REVIEW_REQUIRED",value:null,reasons:[!usable?"EXPERT_INCOMPLETE":v===null?"COMPUTATIONAL_ABSTENTION":"CHANNEL_DISAGREEMENT"]};}
 keep();out.status="READ_ONLY_RESULT";return finish();
}
