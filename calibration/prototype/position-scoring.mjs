export function scorePosition(profile,config,physical){
 const positions=["BA","ES","AL","AP","P"], selectors=new Set(config.routes.flatMap(r=>[...r.core,...r.support])), records=new Map(), ev=new Map(), errors=[], conflicts=[];
 const map=config.roleMap, clamp=x=>Math.max(0,Math.min(100,x)), rnd=x=>Math.round(x*1000)/1000;
 const known=v=>Number.isInteger(v)&&v>=0&&v<=4;
 for(const a of profile.assessments??[]){
  if(!selectors.has(a.key)){errors.push("UNKNOWN_SELECTOR:"+a.key);continue;}
  if(a.role!==null&&!known(a.role)){errors.push("INVALID_ROLE:"+a.key);continue;}
  if(!["HIGH","MEDIUM","LOW","UNKNOWN"].includes(a.confidence)){errors.push("INVALID_CONFIDENCE:"+a.key);continue;}
  if(["capacity","execution"].some(k=>a[k]!=null&&!known(a[k]))){errors.push("INVALID_CAPACITY_OR_EXECUTION:"+a.key);continue;}
  const evid=(a.evidence??[]).filter(e=>e&&typeof e.id==="string"&&e.id&&e.primaryKey===a.key);
  if(a.role!==null&&!evid.length){errors.push("MISSING_PRIMARY_EVIDENCE:"+a.key);continue;}
  const groups=new Set();
  for(const e of evid){let g=e.groupId??e.id, prior=ev.get(e.id);if(prior&&(prior.key!==a.key||prior.group!==g)){errors.push("EVIDENCE_CONFLICT:"+e.id);continue;}ev.set(e.id,{key:a.key,group:g});groups.add(g);}
  if(a.role!==null&&groups.size===0)continue;
  const item={role:a.role,confidence:a.confidence,capacity:a.capacity??null,execution:a.execution??null,groups:[...groups].sort()};
  if(records.has(a.key)){let prev=records.get(a.key);if(prev.role!==item.role||prev.confidence!==item.confidence||prev.capacity!==item.capacity||prev.execution!==item.execution){conflicts.push(a.key);records.set(a.key,{role:null,confidence:"UNKNOWN",capacity:null,execution:null,groups:[]});}else records.set(a.key,{...prev,groups:[...new Set([...prev.groups,...item.groups])].sort()});}
  else records.set(a.key,item);
 }
 const bounds=k=>{const a=records.get(k);if(!a||a.role===null||["LOW","UNKNOWN"].includes(a.confidence))return {key:k,lo:0,hi:100,groups:a?.groups??[],unknown:true,capacity:a?.capacity??null};let lo=a.role,hi=a.role;if(a.confidence==="MEDIUM"){lo=Math.max(0,lo-1);hi=Math.min(4,hi+1);}return {key:k,lo:map[lo],hi:map[hi],groups:a.groups,unknown:false,capacity:a.capacity};};
 const independent=(a,b)=>a.unknown||b.unknown||!a.groups.some(g=>b.groups.includes(g));
 const w=config.coreWeight,s=config.supportWeight;
 function routeScore(r){
  const aa=r.core.map(bounds),bb=r.support.map(bounds);
  let lower=-1,upper=-1,best=null,upperPair=null;
  for(const a of aa){for(const b of [...bb,{key:null,lo:0,hi:0,groups:[],unknown:false}]){
   if(b.key&&!independent(a,b))continue;
   const lo=w*a.lo+s*b.lo,hi=w*a.hi+s*b.hi;
   if(lo>lower){lower=lo;best={core:a.key,support:b.key,capacity:a.capacity};}
   if(hi>upper){upper=hi;upperPair={core:a.key,support:b.key};}
  }}
  return {id:r.id,lower:rnd(lower),upper:rnd(upper),score:lower===upper?rnd(lower):null,bestLowerPair:best,bestUpperPair:upperPair,observedSelectors:[...aa,...bb].filter(x=>!x.unknown).length,totalSelectors:aa.length+bb.length};
 }
 function gradeAt(pos,h){if(!Number.isFinite(h)||h<=0)return "U";return physical.ranges[pos].find(r=>(r.minRealCm===null||(r.minInclusive?h>=r.minRealCm:h>r.minRealCm))&&(r.maxRealCm===null||(r.maxInclusive?h<=r.maxRealCm:h<r.maxRealCm)))?.grade??"U";}
 function grade(pos){const h=profile.heightRealCm;if(Array.isArray(h)&&h.length===2&&h.every(v=>Number.isFinite(v)&&v>0)&&h[0]<=h[1]){const samples=[h[0],h[1]];for(const r of physical.ranges[pos])for(const x of [r.minRealCm,r.maxRealCm])if(x!==null&&x>=h[0]&&x<=h[1]){samples.push(x);if(x>h[0])samples.push((x+h[0])/2);if(x<h[1])samples.push((x+h[1])/2);}const gs=[...new Set(samples.map(x=>gradeAt(pos,x)))];return gs.length===1?gs[0]:"U";}return gradeAt(pos,h);}
 const candidates=positions.map(position=>{const rs=config.routes.filter(r=>r.position===position).map(routeScore),l=[...rs].sort((a,b)=>b.lower-a.lower||b.upper-a.upper||a.id.localeCompare(b.id))[0],u=[...rs].sort((a,b)=>b.upper-a.upper||b.lower-a.lower||a.id.localeCompare(b.id))[0],g=grade(position);
  const lower=g==="X"?null:rnd(clamp(l.lower-(g==="U"?Math.max(...Object.values(config.physicalPenalty)):config.physicalPenalty[g]))),upper=g==="X"?null:rnd(clamp(u.upper-(g==="U"?0:config.physicalPenalty[g])));
  return {position,grade:g,functionalLower:l.lower,functionalUpper:u.upper,lower,upper,score:lower!==null&&lower===upper?lower:null,leadingRoute:l.id,possibleUpperRoute:u.id,routes:rs,capacityConcern:l.bestLowerPair.capacity===0};
 });
 const viable=candidates.filter(c=>c.grade!=="X").sort((a,b)=>b.lower-a.lower||b.upper-a.upper||a.position.localeCompare(b.position)),best=viable[0],runnerUpper=Math.max(...viable.slice(1).map(c=>c.upper)),margin=rnd(best.lower-runnerUpper),reasons=[];
 if(profile.eligibility==="EXCLUDED")return {status:"EXCLUDED",recommendation:null,candidates,errors,conflicts};
 if(profile.eligibility!=="ELIGIBLE")reasons.push("ELIGIBILITY_UNKNOWN");
 if(errors.length)reasons.push("INPUT_ERRORS");
 if(conflicts.length||profile.materialConflict)reasons.push("MATERIAL_CONFLICT");
 if(viable.some(c=>c.grade==="U"))reasons.push("HEIGHT_UNCERTAINTY");
 if(best.lower<config.minimumLower)reasons.push("INSUFFICIENT_LOWER_BOUND");
 if(margin<config.minimumMargin)reasons.push("AMBIGUOUS_MARGIN");
 if(["E","R","U"].includes(best.grade))reasons.push("EXCEPTION_REVIEW");
 if(best.capacityConcern)reasons.push("CORE_CAPACITY_CONCERN");
 if(candidates.some(c=>c.grade==="X"&&c.functionalLower>=config.minimumLower&&c.functionalLower>=best.lower-config.minimumMargin))reasons.push("EXCLUDED_FUNCTIONAL_CANDIDATE");
 if(viable.some(c=>c.position!==best.position&&["E","R"].includes(c.grade)&&c.functionalLower>=config.minimumLower&&c.functionalLower>=best.functionalLower-config.minimumMargin))reasons.push("EXCEPTIONAL_COMPETITOR");
 return {status:reasons.length?"REVIEW_REQUIRED":"PRIMARY_CANDIDATE",recommendation:reasons.length?null:best.position,leadingCandidate:best.lower>0?best.position:null,margin,runnerUpper,reasons,candidates:[...viable,...candidates.filter(c=>c.grade==="X")],errors,conflicts};
}
