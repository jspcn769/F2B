// F5.4 RC1 — read-only normative OVR candidate. Trusted upstream envelope; no authentication here.
const txt=v=>typeof v==="string"&&v.trim().length>0;
const int=v=>Number.isInteger(v)&&v>=0&&v<=99;
const date=v=>typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;
const keys=["name","season","teamStage","playerId","membershipId","caseId","asOf"];
const same=(a,b,ks=keys)=>a&&b&&ks.every(k=>Object.hasOwn(a,k)&&Object.hasOwn(b,k)&&a[k]===b[k]);
const valid=s=>s&&keys.every(k=>Object.hasOwn(s,k))&&["name","season","teamStage"].every(k=>txt(s[k]))&&date(s.asOf)&&["playerId","membershipId","caseId"].every(k=>s[k]===null||txt(s[k]))&&(txt(s.caseId)||txt(s.playerId)&&txt(s.membershipId));
const rank={UNKNOWN:0,LOW:1,MEDIUM:2,HIGH:3};
const conflict=r=>(r?.reasons??[]).some(x=>typeof x==="string"&&x.includes("CONFLICT"));
const blank=(reasons=[])=>({value:null,lower:null,upper:null,status:"REVIEW_REQUIRED",confidence:"UNKNOWN",reasons});
export function transform(x,knots){if(!Number.isFinite(x)||x<0||x>99)throw Error("INDEX_DOMAIN");for(let i=1;i<knots.length;i++){const [a,b]=knots[i-1],[c,d]=knots[i];if(x<=c)return b+(x-a)*(d-b)/(c-a);}throw Error("KNOT_DOMAIN");}
export function qualityIndex(ratings,weights,position){
 let l=0,u=0,p=0,ls=0,us=0,ps=0,pc=0,ic=0,confidence="HIGH";const conflicts=[],missing=[],evidence=new Set();
 if(!weights.positions.includes(position)||weights.rows.length!==35||new Set(weights.rows.map(r=>r.id)).size!==35||weights.rows.some(r=>r.id==="M2"||!Number.isInteger(r.weightBP[position])||r.weightBP[position]<=0)||weights.rows.reduce((s,r)=>s+r.weightBP[position],0)!==10000)throw Error("WEIGHT_CONTRACT");
 for(const row of weights.rows){const id=row.id,w=row.weightBP[position],r=ratings[id];let lo=0,hi=99,v=null;
 if(r!==undefined){if(!r||!["UNKNOWN","REVIEW_REQUIRED","PROVISIONAL_ESTIMATE","PENDING_RATIFICATION","APPROVED_FIELD"].includes(r.status)||!Object.hasOwn(rank,r.confidence)||!(r.value===null||int(r.value))||!((r.lower===null&&r.upper===null)||(int(r.lower)&&int(r.upper)&&r.lower<=r.upper&&(r.value===null||r.value>=r.lower&&r.value<=r.upper)))||!Array.isArray(r.reasons??[])||!Array.isArray(r.evidenceIds??[]))throw Error("ATTRIBUTE_CONTRACT:"+id);
 if(conflict(r))conflicts.push(id);
 else if(r.status!=="UNKNOWN"){
 if(r.lower!==null){lo=r.lower;hi=r.upper;}else if(r.value!==null){lo=hi=r.value;}
 if(lo>0||hi<99)ic+=w;
 if(["PROVISIONAL_ESTIMATE","APPROVED_FIELD"].includes(r.status)&&r.value!==null&&(r.status==="APPROVED_FIELD"||["HIGH","MEDIUM"].includes(r.confidence))){v=r.value;pc+=w;if(rank[r.confidence]<rank[confidence])confidence=r.confidence;for(const e of r.evidenceIds??[])evidence.add(e);}
 }
 }
 if(v===null)missing.push(id);else {p+=w*v;ps+=w*v*v;}l+=w*lo;u+=w*hi;ls+=w*lo*lo;us+=w*hi*hi;
 }
 return {lower:l/10000,upper:u/10000,point:pc===10000?p/10000:null,rmsLower:Math.sqrt(ls/10000),rmsUpper:Math.sqrt(us/10000),rmsPoint:pc===10000?Math.sqrt(ps/10000):null,pointCoverage:pc/10000,informativeIntervalCoverage:ic/10000,confidence:pc===10000?confidence:"UNKNOWN",conflicts,missing,evidenceIds:[...evidence]};
}
export function compareModels(q,cfg){const project=(v,rms,model)=>v===null?null:transform(model==="specialist"?(1-cfg.models.specialist.mix)*v+cfg.models.specialist.mix*rms:v,cfg.models[model==="specialist"?"piecewise":model].knots);return Object.fromEntries(["linear","piecewise","specialist"].map(m=>[m,{point:project(q.point,q.rmsPoint,m),lower:project(q.lower,q.rmsLower,m),upper:project(q.upper,q.rmsUpper,m)}]));}
export function rateOVR(input,weights,cfg,authority=[]){
 const out={status:"REVIEW_REQUIRED",identity:input?.identity??null,primary:null,diagnostic:null,secondary:[],computational:blank(),expert:null,selected:blank(),errors:[],publication:{allowed:false,bulkAllowed:false}};
 const id=input?.identity,mode=input?.mode,pos=input?.positionResult,attr=input?.attributeResult;
 if(!valid(id)||!["REAL_REVIEW","SYNTHETIC_TEST"].includes(mode)||!Array.isArray(authority)||!same(pos?.identity,id,keys.slice(0,6))||!same(input?.attributeIdentity,id)||attr?.status!=="READ_ONLY_RESULT"||attr.synthetic!==(mode==="SYNTHETIC_TEST")||!attr.ratings||attr.publication?.allowed!==false||pos.publication?.allowed!==false){out.errors.push("UPSTREAM_CONTRACT");return out;}
 // F4 does not emit identity; attributeIdentity must be attached by trusted orchestration (not authenticated here).
 const auth=authority.filter(a=>a&&a.mode===mode&&a.field==="ovr"&&same(a.identity,id)&&txt(a.decisionId));
 const approved=auth.filter(a=>a.kind==="APPROVED_FIELD"&&int(a.value)&&a.value<=97&&(a.value!==97||a.extraordinary===true));
 const keep=()=>{if(new Set(approved.map(a=>a.value)).size>1){out.selected=blank(["APPROVAL_CONFLICT"]);return;}if(approved.length){const v=approved[0].value;out.selected={status:"APPROVED_FIELD",value:v,lower:v,upper:v,confidence:"UNKNOWN",reasons:out.computational.value!==v?["PROTECTED_FIELD_COMPARISON_REQUIRED"]:[],decisionIds:approved.map(a=>a.decisionId)};}};
 const allowed=(pos.status==="PROTECTED_FIELD_RETAINED"&&pos.f3?.state==="APPROVED_POSITION_FIELD_ONLY")||(["COMPUTATIONAL_CANDIDATE","EXPERT_PENDING_RATIFICATION"].includes(pos.status)&&pos.f3?.state==="PROVISIONAL_BRANCH_ONLY");
 const list=pos.f3?.positions;if(!allowed||!Array.isArray(list)||list.length<1||list.length>3||new Set(list).size!==list.length||!list.every(p=>weights.positions.includes(p))){out.errors.push("POSITION_UNRESOLVED");keep();return out;}
 out.primary=list[0];
 try{
 const q=qualityIndex(attr.ratings,weights,out.primary),models=compareModels(q,cfg),m=models[cfg.selected];out.diagnostic={index:q,models};
 out.secondary=list.slice(1).map(p=>({position:p,index:qualityIndex(attr.ratings,weights,p),role:"DIAGNOSTIC_ONLY"}));
 const bounds={lower:Math.floor(m.lower+1e-10),upper:Math.ceil(m.upper-1e-10)};
 let v=m.point===null?null:Math.floor(m.point+.5),reasons=q.conflicts.length?["ATTRIBUTE_CONFLICT"]:v===null?["INCOMPLETE_POINT_COVERAGE"]:[];
 if(v!==null&&[0,95,96].includes(v)&&!auth.some(a=>a.kind==="EXTREME_CONTRAST"&&a.value===v&&txt(a.rationale)&&Array.isArray(a.evidenceIds)&&new Set(a.evidenceIds).size>=2&&a.evidenceIds.every(e=>q.evidenceIds.includes(e)))){v=null;reasons.push("EXTREME_GATE");}
 out.computational={...bounds,value:v,status:v===null?"REVIEW_REQUIRED":"PROVISIONAL_ESTIMATE",confidence:q.confidence,reasons};out.selected={...out.computational};
 if(input.expert!==undefined&&input.expert!==null){const ex=input.expert;const usable=ex&&same(ex.identity,id)&&int(ex.value)&&ex.value<=96&&txt(ex.author)&&txt(ex.rationale)&&Array.isArray(ex.evidenceIds)&&new Set(ex.evidenceIds).size>=2&&ex.evidenceIds.every(e=>q.evidenceIds.includes(e));out.expert={proposal:ex,status:usable?"PENDING_RATIFICATION":"INCOMPLETE"};if(!usable||v===null||ex.value!==v){out.selected={...bounds,value:null,status:"REVIEW_REQUIRED",confidence:"UNKNOWN",reasons:[!usable?"EXPERT_INCOMPLETE":v===null?"COMPUTATIONAL_ABSTENTION":"CHANNEL_DISAGREEMENT"]};}}
 keep();out.status="READ_ONLY_RESULT";return out;
 }catch(e){out.errors.push(String(e.message));keep();return out;}
}
