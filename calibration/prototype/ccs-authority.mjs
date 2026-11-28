// CCS F5.6 RC1: repository-pinned policy is the trust boundary.
const keys=["name","season","teamStage","playerId","membershipId","caseId","asOf"];
const txt=v=>typeof v==="string"&&v.trim().length>0;
export function sameScope(a,b){return !!a&&!!b&&keys.every(k=>Object.hasOwn(a,k)&&Object.hasOwn(b,k)&&a[k]===b[k]);}
export function validDate(v){return typeof v==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;}
export function scopeValid(s,mode){return !!s&&keys.every(k=>Object.hasOwn(s,k))&&["name","season","teamStage"].every(k=>txt(s[k]))&&validDate(s.asOf)&&["playerId","membershipId","caseId"].every(k=>s[k]===null||txt(s[k]))&&(mode==="SYNTHETIC_TEST"?s.playerId===null&&s.membershipId===null&&txt(s.caseId):mode==="REAL_REVIEW"&&(txt(s.playerId)&&txt(s.membershipId)&&s.caseId===null||s.playerId===null&&s.membershipId===null&&txt(s.caseId)));}
export function scopedAuthority(id,mode,policy,supplement,inventory){
 const match=x=>x.name===id.name&&x.season===id.season&&x.playerId===id.playerId&&x.membershipId===id.membershipId&&id.caseId===null&&id.teamStage===x.membershipId?.split("-").at(-2);
 const allow=mode==="REAL_REVIEW"?(policy.allowlist??[]).filter(match):[];
 const extra=mode==="REAL_REVIEW"?(supplement.entries??[]).filter(x=>id.playerId===null&&id.membershipId===null&&id.name===x.name&&id.season===x.season&&id.caseId===x.caseId&&id.teamStage===x.team):[];
 const ratings=allow.filter(x=>["ovr","pot"].includes(x.field)&&inventory.approved.some(a=>a.verified===true&&a.status==="APPROVED_FIELD"&&a.field===x.field&&a.value===x.value&&a.decisionId===x.decisionId&&match(a))).map(x=>({kind:"APPROVED_FIELD",mode,field:x.field,identity:{...id},value:x.value,decisionId:x.decisionId}));
 return {policy:{...policy,allowlist:allow.filter(x=>x.field==="positions")},supplement:{...supplement,entries:extra},ratings,attributes:[],source:"PINNED_POLICY_AND_INVENTORY",authentication:"EXTERNAL_REPOSITORY_TRUST_REQUIRED"};
}
