// CCS 2.1: operational orchestration for working drafts, not Golden validation.
import {transform} from './ovr-assignment.mjs';
const positions=['BA','ES','AL','AP','P'];
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const int=v=>Number.isInteger(v)&&v>=0&&v<=99;
const assert=(x,m)=>{if(!x)throw Error(m)};
export function evaluate(input,library,weights,config,physical,archetypes){
 const keys=weights.rows.map(x=>x.id);
 assert(keys.length===35&&new Set(keys).size===35&&!keys.includes('M2'),'WEIGHT_FIELDS');
 for(const p of positions)assert(weights.rows.every(x=>Number.isInteger(x.weightBP[p])&&x.weightBP[p]>0)&&weights.rows.reduce((s,x)=>s+x.weightBP[p],0)===10000,'WEIGHT_SUM:'+p);
 const refs=new Map(library.refs.map(x=>[x.id,x]));
 assert(refs.size===library.confirmedHCPCount,'HCP_DUPLICATE');
 const unique=new Set(), results=[];
 function grade(h,p){return physical.ranges[p].find(x=>(x.minRealCm===null||h>x.minRealCm||h===x.minRealCm&&x.minInclusive)&&(x.maxRealCm===null||h<x.maxRealCm||h===x.maxRealCm&&x.maxInclusive))?.grade??'U'}
 for(const row of input.rows){
  const q=row.proposal,id=row.membershipId,flags=[],blocked=[];
  assert(!unique.has(id)&&row.season&&row.playerId&&row.name,'IDENTITY:'+id);unique.add(id);
  assert(q.position.length>=1&&q.position.length<=3&&new Set(q.position).size===q.position.length&&q.position.every(x=>positions.includes(x)),'POSITION:'+id);
  assert(archetypes.entries.find(x=>x.id===q.archetypeId)?.position===q.position[0],'ARCHETYPE:'+id);
  assert(int(q.ovr)&&int(q.pot)&&q.ovr<=q.pot&&q.ovr<=96&&q.pot<=96,'RATINGS:'+id);
  assert(Object.keys(q.attributes).length===35&&keys.every(k=>int(q.attributes[k])),'ATTRIBUTES:'+id);
  assert(q.role?.trim()&&q.potRationale?.trim()&&row.football?.scope&&q.comparators?.length>=2,'RATIONALE:'+id);
  const comparators=q.comparators.map(k=>{const x=refs.get(k);assert(x,'REFERENCE:'+k);assert(x.name!==row.name,'SELF_REFERENCE:'+id);return {id:k,name:x.name,season:x.season,position:x.position,ovr:x.ovr,pot:x.pot}});
  const ref=q.authority?.type==='HCP'?refs.get(q.authority.id):null;
  if(q.authority?.type==='HCP'){assert(ref&&ref.season===row.season&&ref.ovr===q.ovr&&ref.pot===q.pot&&same(ref.position,q.position)&&ref.archetype===q.archetypeId,'HCP_AUTHORITY:'+id);}
  const protectedFields=library.protectedLegacy.filter(x=>x.membershipId===id);
  for(const x of protectedFields){let v=x.field==='positions'?q.position:q[x.field];if(!same(v,x.value)){if(ref&&x.field==='positions'&&ref.position[0]===x.value[0]&&same(ref.position,q.position))flags.push('HCP_NEW_SECONDARY_CANDIDATE_PREVIOUS_PROTECTED_RETAINED');else blocked.push('PROTECTED_FIELD:'+x.field);}}
  const h=row.physical.heightCm,w=row.physical.weightKg;assert(Number.isFinite(h)&&h>0&&Number.isFinite(w)&&w>0,'PHYSICAL:'+id);
  const grades=Object.fromEntries(q.position.map(p=>[p,grade(h,p)]));
  for(const [p,g] of Object.entries(grades)){if(g==='X')blocked.push('PHYSICAL_EXCLUDED:'+p);else if(['E','R','U'].includes(g))flags.push('PHYSICAL_REVIEW:'+p);}
  const calculate=p=>{const idx=weights.rows.reduce((s,x)=>s+x.weightBP[p]*q.attributes[x.id],0)/10000;return {position:p,index:idx,ovr:Math.floor(transform(idx,config.models.piecewise.knots)+.5)}};
  const math=calculate(q.position[0]),gap=q.ovr-math.ovr;
  if(Math.abs(gap)>3)flags.push('OVR_DISAGREEMENT_GT3');
  if(row.physical.status!=='VERIFIED_STAGE')flags.push('PHYSICAL_SOURCE_RECHECK_PENDING');
  if(q.attributeEvidence!=='VERIFIED_FUNCTIONAL')flags.push('ATTRIBUTES_EXPERT_ESTIMATES');
  const profile={membershipId:id,playerId:row.playerId,name:row.name,team:row.team,age:row.age,heightCm:h,weightKg:w,heightF2bCm:h+15,weightF2bKg:w+7,positions:q.position,archetypeId:q.archetypeId,ovr:q.ovr,pot:q.pot,attributes:{...q.attributes,M2:q.pot},role:q.role};
  results.push({profile,math,alternatives:q.position.slice(1).map(calculate),gap,flags,blocked,comparators,protectedFields,authority:q.authority,physicalGrades:grades,source:row.football,potRationale:q.potRationale,status:blocked.length?'BLOCKED':Math.abs(gap)>3||flags.some(x=>x.startsWith('PHYSICAL_REVIEW'))?'REVIEW_REQUIRED':'WORKING_DRAFT',publication:false,canonicalSelected:null});
 }
 const byId=new Map(results.map(x=>[x.profile.membershipId,x.profile])),minutes=Object.fromEntries(results.map(x=>[x.profile.membershipId,0]));
 let last=0;
 for(const s of input.stints??[]){assert(s.start===last&&s.end>s.start&&s.end<=48&&s.memberships.length===5&&new Set(s.memberships).size===5&&same(s.slots,positions),'STINT:'+s.start);last=s.end;
 s.memberships.forEach((id,j)=>{const p=byId.get(id);assert(p&&p.positions.includes(s.slots[j]),'SLOT:'+s.start+':'+id);minutes[id]+=s.end-s.start;});}
 assert(last===48&&Object.values(minutes).reduce((a,b)=>a+b,0)===240,'MINUTES');
 for(const [id,m] of Object.entries(minutes))assert(m<=30||byId.get(id).ovr>=90,'SUPERSTAR_MINUTES:'+id);
 return {version:'2.1-candidate',status:results.some(x=>x.blocked.length)?'BLOCKED':'PILOT_REVIEW',publication:false,canonicalWrites:false,results,minutes,stints:input.stints,metrics:{players:results.length,attributeCount:35*results.length,mae:results.reduce((a,x)=>a+Math.abs(x.gap),0)/results.length,within3:results.filter(x=>Math.abs(x.gap)<=3).length,active:Object.values(minutes).filter(x=>x>0).length,blocked:results.filter(x=>x.blocked.length).length,review:results.filter(x=>x.status==='REVIEW_REQUIRED').length,working:results.filter(x=>x.status==='WORKING_DRAFT').length}};
}
