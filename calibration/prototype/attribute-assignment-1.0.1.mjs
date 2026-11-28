// F4.6 RC1: deterministic consumer of human-coded anchor comparisons; no writes.
const integer=v=>Number.isInteger(v)&&v>=0&&v<=99;
const txt=v=>typeof v==="string"&&v.trim().length>0;
const scopeKeys=["name","season","teamStage","playerId","membershipId","caseId","asOf"];
const sameScope=(a,b)=>a&&b&&scopeKeys.every(k=>Object.hasOwn(a,k)&&Object.hasOwn(b,k)&&a[k]===b[k]);
const date=v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;
const validScope=s=>s&&scopeKeys.every(k=>Object.hasOwn(s,k))&&["name","season","teamStage"].every(k=>txt(s[k]))&&date(s.asOf)&&(txt(s.caseId)||txt(s.playerId)&&txt(s.membershipId));
const blank=(status,reasons=[])=>({status,value:null,lower:null,upper:null,confidence:"UNKNOWN",reasons,evidenceIds:[]});
const band=(v,cfg)=>cfg.bands.find(b=>v>=b.min&&v<=b.max)?.id??null;
const validRange=(v,l,u)=>((v===null)||integer(v))&&((l===null&&u===null)||(integer(l)&&integer(u)&&l<=u&&(v===null||v>=l&&v<=u)));
const capIds=cfg=>cfg.attributes.map(a=>a.id);
export function aggregateM1(parts){
 const keys=["adaptability","adversityResponse","observableCoordination"];
 if(!parts||typeof parts!=="object"||Object.keys(parts).some(k=>!keys.includes(k)))return blank("REVIEW_REQUIRED",["M1_COMPONENT_CONTRACT"]);
 let lo=0,hi=0,sum=0,n=0,intervals=0,extreme=true,zero=true,confidence="HIGH";const refs=new Set(),reasons=[];
 const rank={UNKNOWN:0,LOW:1,MEDIUM:2,HIGH:3};
 for(const k of keys){const p=parts[k]??blank("UNKNOWN");
 if(!validRange(p.value,p.lower,p.upper)||!Object.hasOwn(rank,p.confidence))return blank("REVIEW_REQUIRED",["M1_COMPONENT_RANGE"]);
 if(p.status==="REVIEW_REQUIRED"&&(p.reasons??[]).some(r=>r.includes("CONFLICT")))reasons.push("M1_COMPONENT_CONFLICT:"+k);
 if(p.value!==null){n++;sum+=p.value;extreme=extreme&&p.value===99&&p.extremeAuthorized===true;zero=zero&&p.value===0&&p.extremeAuthorized===true;}
 else{extreme=false;zero=false;}
 if(p.lower!==null){lo+=p.lower;hi+=p.upper;intervals++;}else if(p.value!==null){lo+=p.value;hi+=p.value;intervals++;}else hi+=99;
 if(rank[p.confidence]<rank[confidence])confidence=p.confidence;
 for(const id of p.evidenceIds??[])refs.add(id);
 }
 let value=n===3?Math.floor(sum/3+0.5):null;
 if(value===99&&!extreme||value===0&&!zero){reasons.push("M1_EXTREME_GATE");value=null;}
 if(reasons.length)value=null;
 return {status:reasons.length?"REVIEW_REQUIRED":value!==null?"PROVISIONAL_ESTIMATE":intervals?"REVIEW_REQUIRED":"UNKNOWN",value,lower:Math.floor(lo/3),upper:Math.ceil(hi/3),confidence,pointCoverage:n/3,intervalCoverage:intervals/3,reasons,evidenceIds:[...refs]};
}
export function fitIntervals(fit,ratings){
 if(!fit||!Array.isArray(fit.rows)||!fit.weights)throw Error("FIT_CONTRACT");
 return fit.rows.map(row=>{let lower=0,upper=0,point=0,pointCoverage=0,intervalCoverage=0;
 for(const [g,w] of Object.entries(fit.weights)){const codes=row.groups[g];if(!codes.length||codes.includes("M2"))throw Error("FIT_GROUP");for(const id of codes){const p=ratings[id]??blank("UNKNOWN"),weight=w/codes.length;
 if(!validRange(p.value,p.lower,p.upper))throw Error("FIT_RANGE:"+id);
 if(p.status==="REVIEW_REQUIRED"&&p.reasons?.some(r=>r.includes("CONFLICT"))){upper+=99*weight;continue;}
 if(p.lower!==null){lower+=p.lower*weight;upper+=p.upper*weight;intervalCoverage+=weight;}else if(p.value!==null){lower+=p.value*weight;upper+=p.value*weight;intervalCoverage+=weight;}else upper+=99*weight;
 if(p.value!==null){point+=p.value*weight;pointCoverage+=weight;}
 }}return {id:row.id,lower,upper,point:Math.abs(pointCoverage-1)<1e-12?point:null,pointCoverage,intervalCoverage,role:"DIAGNOSTIC_ONLY"};});
}
export function rateAttributes(input,config,fit,authority=[]){
 const out={version:config.version,status:"REVIEW_REQUIRED",ratings:{},channels:{},research:[],errors:[],publication:{allowed:false,bulkAllowed:false},fit:null};
 if(!validScope(input?.identity)||!["REAL_REVIEW","SYNTHETIC_TEST"].includes(input?.mode)||!Array.isArray(input.evidence)||!Array.isArray(input.expert??[])){out.errors.push("INPUT_CONTRACT");return out;}
 const scope=input.identity,ids=capIds(config),components=["adaptability","adversityResponse","observableCoordination"],keys=[...ids.filter(x=>x!=="M1"),...components.map(x=>"M1:"+x)],map=new Map(),usable=[],groups=new Map(),episodes=new Map(),sources=new Map();
 for(const e of input.evidence){
 if(!e||!txt(e.id)||!keys.includes(e.attribute)||!sameScope(e.identity,scope)||!txt(e.sourceId)||!txt(e.sourceLocator)||!txt(e.sourceType)||!date(e.publicationDate)||!date(e.observationDate)||e.publicationDate>scope.asOf||e.observationDate>scope.asOf||!txt(e.observation)||!txt(e.sampleScope)||!txt(e.groupId)||!(e.episodeId===null||txt(e.episodeId))||!["REAL","SYNTHETIC","SIM","AUDIT_ONLY"].includes(e.kind)||!["HIGH","MEDIUM","LOW","UNKNOWN"].includes(e.confidence)||!["ADEQUATE","INADEQUATE","UNKNOWN"].includes(e.opportunity)||!["LOWER","UPPER","POINT","CONTEXT"].includes(e.comparison)||!txt(e.interpreter)||!txt(e.rationale)||!e.translation||!["zone","mechanism","responsibility","transfer","counterEvidence"].every(k=>txt(e.translation[k]))||!(e.comparison==="CONTEXT"?e.anchor===null:integer(e.anchor)&&(e.comparison==="POINT"||[0,30,70,80,92,97,99].includes(e.anchor)))){out.errors.push("EVIDENCE_CONTRACT:"+String(e?.id));continue;}
 if(map.has(e.id)){if(JSON.stringify(map.get(e.id))!==JSON.stringify(e))out.errors.push("DUPLICATE_CONFLICT:"+e.id);continue;}map.set(e.id,e);
 const sourceKey=JSON.stringify([e.sourceId,e.sourceLocator]);
 if(e.episodeId!==null){if(groups.has(e.groupId)&&groups.get(e.groupId)!==e.episodeId||episodes.has(e.episodeId)&&episodes.get(e.episodeId)!==e.groupId||sources.has(sourceKey)&&sources.get(sourceKey)!==e.episodeId){out.errors.push("INDEPENDENCE_CONFLICT:"+e.id);continue;}groups.set(e.groupId,e.episodeId);episodes.set(e.episodeId,e.groupId);sources.set(sourceKey,e.episodeId);}
 if((input.mode==="REAL_REVIEW"&&e.kind==="REAL"||input.mode==="SYNTHETIC_TEST"&&e.kind==="SYNTHETIC")&&e.episodeId!==null&&e.opportunity==="ADEQUATE"&&["HIGH","MEDIUM"].includes(e.confidence)&&e.comparison!=="CONTEXT")usable.push(e);
 }
 const experts=new Map();for(const e of input.expert??[]){if(!e||!keys.includes(e.attribute)||experts.has(e.attribute)||!validRange(e.value,e.lower,e.upper)||e.lower===null||!txt(e.author)||!txt(e.rationale)||!Array.isArray(e.evidenceIds)||!e.evidenceIds.length){out.errors.push("EXPERT_CONTRACT:"+String(e?.attribute));continue;}experts.set(e.attribute,e);}
 if(out.errors.length)return out;
 const independent=es=>new Set(es.map(e=>e.episodeId)).size>=config.policy.minimumIndependentEpisodes&&new Set(es.map(e=>e.groupId)).size>=config.policy.minimumIndependentEpisodes;
 const extremeAuth=(id,v)=>authority.some(a=>a.kind==="EXTREME"&&sameScope(a.identity,scope)&&a.attribute===id&&a.value===v&&txt(a.decisionId));
 const approval=id=>authority.filter(a=>a.kind==="APPROVED_FIELD"&&sameScope(a.identity,scope)&&a.attribute===id&&integer(a.value)&&txt(a.decisionId));
 const computed={};
 for(const id of keys){
 const ev=usable.filter(e=>e.attribute===id),qualified=[];
 for(const kind of ["LOWER","UPPER","POINT"])for(const v of [...new Set(ev.filter(e=>e.comparison===kind).map(e=>e.anchor))]){const matching=ev.filter(e=>e.comparison===kind&&e.anchor===v);if(independent(matching))qualified.push({kind,v,refs:matching});}
 let lo=0,hi=99;for(const q of qualified){if(q.kind==="LOWER")lo=Math.max(lo,q.v);if(q.kind==="UPPER")hi=Math.min(hi,q.v);}
 const points=qualified.filter(q=>q.kind==="POINT").map(q=>q.v);
 let cp=blank("UNKNOWN");const refs=[...new Set(qualified.flatMap(q=>q.refs.map(e=>e.id)))];
 if(lo>hi||points.length>1||points.some(v=>v<lo||v>hi))cp=blank("REVIEW_REQUIRED",["ANCHOR_CONFLICT"]);
 else if(qualified.length){let value=points.length===1?points[0]:null;const extreme=value===0||value===99;
 if(extreme&&!extremeAuth(id,value))cp={...blank("REVIEW_REQUIRED",["EXTREME_GATE"]),lower:lo,upper:hi};
 else if(value!==null&&!qualified.some(q=>q.kind==="LOWER")||value!==null&&!qualified.some(q=>q.kind==="UPPER"))cp={...blank("REVIEW_REQUIRED",["POINT_WITHOUT_BRACKET"]),lower:lo,upper:hi};
 else cp={status:value===null?"REVIEW_REQUIRED":"PROVISIONAL_ESTIMATE",value,lower:lo,upper:hi,confidence:qualified.every(q=>q.refs.every(e=>e.confidence==="HIGH"))?"HIGH":"MEDIUM",reasons:value===null?["INTERVAL_ONLY"]:[],extremeAuthorized:extreme&&extremeAuth(id,value)};
 cp.evidenceIds=refs;
 }
 let ex=blank("UNKNOWN",["NOT_REQUESTED"]);const proposal=experts.get(id);
 if(proposal){const linked=usable.filter(e=>proposal.evidenceIds.includes(e.id)&&e.attribute===id);
 const exactLinks=proposal.evidenceIds.every(k=>linked.some(e=>e.id===k));
 const support=independent(linked);
 const bounds=proposal.lower<=proposal.upper;
 const extreme=proposal.value===0||proposal.value===99;
 const within=cp.lower===null||proposal.lower>=cp.lower&&proposal.upper<=cp.upper;
 if(!exactLinks||!support||!bounds||extreme&&!extremeAuth(id,proposal.value))ex=blank("REVIEW_REQUIRED",["EXPERT_EVIDENCE_OR_EXTREME"]);
 else ex={status:"PENDING_RATIFICATION",value:proposal.value,lower:proposal.lower,upper:proposal.upper,confidence:linked.every(e=>e.confidence==="HIGH")?"HIGH":"MEDIUM",reasons:within?[]:["EXPERT_OUTSIDE_COMPUTATIONAL_BRACKET"],evidenceIds:proposal.evidenceIds,extremeAuthorized:extreme&&extremeAuth(id,proposal.value)};
 }
 let selected=cp,comparison="NOT_REQUESTED";
 if(proposal){if(ex.status!=="PENDING_RATIFICATION")comparison="EXPERT_INCOMPLETE";else if(cp.reasons.includes("ANCHOR_CONFLICT")||ex.reasons.length||cp.value!==null&&ex.value!==null&&cp.value!==ex.value||cp.lower!==null&&(ex.upper<cp.lower||ex.lower>cp.upper)){comparison="DISAGREE";selected=blank("REVIEW_REQUIRED",["CHANNEL_CONFLICT"]);}else if(cp.value===null){comparison="COMPUTATIONAL_ABSTENTION";selected=cp;}else if(ex.value===cp.value){comparison="AGREE";}else comparison="INTERVAL_COMPATIBLE";}
 if(comparison==="EXPERT_INCOMPLETE"&&cp.value!==null){selected={...blank("REVIEW_REQUIRED",["EXPERT_INCOMPLETE"]),lower:cp.lower,upper:cp.upper};}
 const approved=approval(id);
 if(approved.length){if(new Set(approved.map(a=>a.value)).size!==1)selected=blank("REVIEW_REQUIRED",["APPROVAL_CONFLICT"]);else{const v=approved[0].value;selected={status:"APPROVED_FIELD",value:v,lower:v,upper:v,confidence:"UNKNOWN",reasons:cp.value!==null&&cp.value!==v?["PROTECTED_FIELD_CONFLICT"]:[],evidenceIds:[],decisionIds:approved.map(a=>a.decisionId),extremeAuthorized:v===0||v===99};}}
 computed[id]=selected;out.channels[id]={computational:cp,expert:ex,comparison};
 if(selected.status==="UNKNOWN"||selected.status==="REVIEW_REQUIRED"||selected.reasons.includes("PROTECTED_FIELD_CONFLICT"))out.research.push({attribute:id,reasons:selected.reasons.length?selected.reasons:["INSUFFICIENT_EVIDENCE"]});
 }
 for(const id of ids.filter(x=>x!=="M1"))out.ratings[id]=computed[id];
 const m1=aggregateM1(Object.fromEntries(components.map(k=>[k,computed["M1:"+k]])));const approvedM1=approval("M1");
 out.ratings.M1=approvedM1.length&&new Set(approvedM1.map(a=>a.value)).size===1?{status:"APPROVED_FIELD",value:approvedM1[0].value,lower:approvedM1[0].value,upper:approvedM1[0].value,confidence:"UNKNOWN",reasons:m1.value!==null&&m1.value!==approvedM1[0].value?["PROTECTED_FIELD_CONFLICT"]:[],evidenceIds:[],decisionIds:approvedM1.map(a=>a.decisionId)}:approvedM1.length?blank("REVIEW_REQUIRED",["APPROVAL_CONFLICT"]):m1;
 out.m2={status:"DEFERRED_F5",value:null};out.fit=fitIntervals(fit,out.ratings);out.status="READ_ONLY_RESULT";out.synthetic=input.mode==="SYNTHETIC_TEST";return out;
}
