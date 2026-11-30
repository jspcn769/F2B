// Explicit preview only. Never mutate source JSON or publish canonical results.
export function applyCCS21Preview(conversion,teamProfiles,archetypeProfiles,pilot){
 const check=(v,m)=>{if(!v)throw Error(m)};
 check(pilot.version==='2.1-candidate'&&pilot.publication===false&&pilot.canonicalWrites===false&&pilot.checks.every(x=>x.pass)&&pilot.metrics.blocked===0,'CCS21 preview result invalid');
 const id='TS-ESP-PRI-2008-09-FCB',rows=new Map(pilot.results.map(x=>[x.profile.membershipId,x]));
 check(rows.size===12&&conversion.profiles.filter(x=>x.team==='FCB').length===12,'CCS21 roster mismatch');
 const reserve=[],active=[];
 for(const base of conversion.profiles.filter(x=>x.team==='FCB')){
  const result=rows.get(base.membershipId);check(result&&result.profile.playerId===base.playerId&&result.status==='WORKING_DRAFT','CCS21 membership/review mismatch');
  const p=result.profile;
  const oldArc=base.archetypeId;
  Object.assign(base,p,{confirmed:{position:result.authority.type==='HCP'||result.protectedFields.some(x=>x.field==='positions'&&JSON.stringify(x.value)===JSON.stringify(p.positions)),ovr:result.authority.type==='HCP'||result.protectedFields.some(x=>x.field==='ovr'&&x.value===p.ovr),pot:result.authority.type==='HCP'||result.protectedFields.some(x=>x.field==='pot'&&x.value===p.pot)},role:p.role+' [CCS 2.1 · previsualització; OVR matemàtic '+result.math.ovr+', atributs estimats, físic pendent de recontrast.]',availability:pilot.minutes[p.membershipId]>0?'Rotació':'Reserva / desenvolupament'});
  if(oldArc!==p.archetypeId){
   for(const ref of archetypeProfiles[oldArc].references)if(ref.membershipId===p.membershipId&&ref.kind==='pilot')ref.kind='contrast';
   const target=archetypeProfiles[p.archetypeId].references;
   if(!target.some(x=>x.membershipId===p.membershipId))target.push({playerId:p.playerId,membershipId:p.membershipId,kind:'pilot'});else target.find(x=>x.membershipId===p.membershipId).kind='pilot';
  }
  (pilot.minutes[p.membershipId]>0?active:reserve).push(p.membershipId);
 }
 const t=teamProfiles.find(x=>x.teamSeasonId===id);check(t,'CCS21 no team profile');
 const st=pilot.stints;const slots=['Base','Escolta','Aler','Aler pivot','Pivot'];
 const lineup=(n,key,name,description)=>({id:key,name,description,players:st[n].memberships.map((membershipId,i)=>({membershipId,role:slots[i]+' · '+rows.get(membershipId).profile.archetypeId}))});
 t.summary='CCS 2.1 · PREVISUALITZACIÓ DE TREBALL. Xavi organitza; Messi crea i anota; Eto’o ataca en transició; Henry és l’aler pivot obert; Touré connecta i sosté el contacte. Iniesta inicia la segona unitat i comparteix minuts exteriors; Busquets dona continuïtat interior. Bojan i Pedro són reserves de desenvolupament en aquesta rotació de referència.';
 t.stints=st.map(s=>({start:s.start,end:s.end,memberships:s.memberships}));
 t.lineups=[lineup(0,'titular','Quintet titular','Xavi, Messi, Eto’o, Henry i Touré: organització, ruptura, amplitud i contacte.'),lineup(2,'continuacio','Segona unitat','Iniesta inicia, Messi i Eto’o ataquen espais, Keita cobreix i Busquets connecta.'),lineup(4,'doble-base','Doble base i connexió','Xavi i Iniesta comparteixen direcció, Hleb connecta a l’ala i Busquets i Touré sostenen l’interior.'),lineup(7,'contacte','Segona unitat interior','Iniesta, Eto’o i Hleb amb Keita i Guðjohnsen: lectura interior i transició.'),lineup(9,'creacio','Creació amb cinc associatiu','Iniesta, Messi i Hleb amb Busquets i Guðjohnsen per distribuir i atacar la segona ajuda.')];
 t.rotationRoles=Object.fromEntries(active.map(k=>[k,t.rotationRoles[k]??rows.get(k).profile.role]));
 t.reserveMembershipIds=reserve;
 t.strategy=t.strategy.map(s=>({...s,items:s.items.map(([k,v])=>[k,k==='Final igualat'?'Quintet titular de referència: Xavi dirigeix, Messi decideix, Eto’o talla, Henry obre i Touré sosté el rebot. Doble base com a variant de pressió, no com a assignació d’aler a Messi.':v])}));
 // Replace two legacy references to a closing lineup containing an invalid AL assignment.
 for(const s of t.strategy)for(const item of s.items)if(item[0]==='Contra pressió alta')item[1]='Quintet de doble base: Xavi BA, Iniesta ES, Hleb AL, Busquets AP i Touré P. Contra pressió, rebre en moviment i atacar el segon costat.';
 check(active.length===10&&reserve.length===2,'CCS21 active/reserve');
 return {active,reserve,teamSeasonId:id};
}
