// R2 candidate adaptive research planner. Produces query suggestions, does not search.
const text=x=>typeof x==="string"&&x.trim().length>0;
export function planEvidenceResearch(profile,vector,protocol,usage,gaps){
 if(!profile||!vector||!protocol||!usage||!Array.isArray(gaps)||vector.errors?.length||!["BRIDGE_READY","CONDITIONAL_BRIDGE_READY"].includes(vector.status))return {status:"REVIEW_REQUIRED",queries:[],reason:"INVALID_PROFILE_OR_VECTOR"};
 const cap=protocol.normalBudget,counts=["queryCount","openedSourceCount","failedAccessCount"];
 if(counts.some(k=>!Number.isInteger(usage[k])||usage[k]<0)||usage.activeResearchSeconds!==null&&(!Number.isFinite(usage.activeResearchSeconds)||usage.activeResearchSeconds<0))return {status:"REVIEW_REQUIRED",queries:[],reason:"INVALID_BUDGET_LOG"};
 if(gaps.some(g=>!g||!["IDENTITY","ELIGIBILITY","PHYSICAL","DEFINING","CONTRADICTION","COMPLEMENTARY","RESIDUAL"].includes(g.kind)||!text(g.question)))return {status:"REVIEW_REQUIRED",queries:[],reason:"INVALID_GAP"};
 const critical=gaps.filter(g=>["IDENTITY","ELIGIBILITY","PHYSICAL","DEFINING","CONTRADICTION"].includes(g.kind));
 if(!critical.length)return {status:"STOP",queries:[],reason:"NO_MATERIAL_GAPS",unresolvedResidual:gaps.length};
 const exhausted=usage.queryCount>=cap.maxDirectedQueries||usage.openedSourceCount>=cap.maxOpenedSources||usage.activeResearchSeconds!==null&&usage.activeResearchSeconds>=cap.softActiveMinutes*60;
 if(exhausted)return {status:"REVIEW_REQUIRED",queries:[],reason:"BUDGET_REACHED_MATERIAL_GAP",escalationAvailable:usage.extensionUsed!==true,critical};
 const priority=["IDENTITY","ELIGIBILITY","PHYSICAL","CONTRADICTION","DEFINING"],packet=g=>["IDENTITY","ELIGIBILITY","PHYSICAL"].includes(g.kind)?"P1":g.kind==="CONTRADICTION"?"P4":"P2";
 const sorted=[...critical].sort((a,b)=>priority.indexOf(a.kind)-priority.indexOf(b.kind));
 const max=Math.min(3,cap.maxDirectedQueries-usage.queryCount,cap.maxOpenedSources-usage.openedSourceCount);
 const queries=sorted.slice(0,max).map(g=>({packet:packet(g),kind:g.kind,query:[profile.identity.name,profile.identity.teamStage,profile.identity.season,g.question].join(" "),purpose:g.question}));
 return {status:"DIRECTED_RESEARCH",queries,reason:"MATERIAL_GAPS",critical,remainingBudget:{queries:cap.maxDirectedQueries-usage.queryCount,opens:cap.maxOpenedSources-usage.openedSourceCount},timingKnown:usage.activeResearchSeconds!==null};
}
