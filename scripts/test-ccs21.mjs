import fs from 'node:fs/promises';
import {evaluate} from '../calibration/prototype/ccs21-operational.mjs';
import {applyCCS21Preview} from '../app/ccs21-preview.mjs';
const root=new URL('../',import.meta.url);
const read=async p=>JSON.parse(await fs.readFile(new URL(p,root),'utf8'));
const paths=['calibration/ccs21-barca-0809-input.json','calibration/ccs21-references.json','calibration/phase-05-3-weights.json','calibration/phase-05-4-config.json','calibration/physical-matrix.json','data/catalog/archetypes.json'];
const d=await Promise.all(paths.map(read));
const result=evaluate(...d), stored=await read('calibration/ccs21-barca-0809-results.json');
const check=(x,m)=>{if(!x)throw Error(m)};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
for(const k of Object.keys(result))check(same(result[k],stored[k]),'Replay: '+k);
check(stored.checks.length===17&&stored.checks.every(x=>x.pass),'Stored tests');
const fail=fn=>{try{fn();return false}catch{return true}};
for(const [id,mutate] of [
 ['position',x=>x.rows[0].proposal.position=['P']],
 ['pot',x=>x.rows[0].proposal.pot=70],
 ['attribute',x=>delete x.rows[1].proposal.attributes.S1],
 ['slot',x=>x.stints[0].memberships[0]=x.rows[2].membershipId],
 ['authority',x=>x.rows[0].proposal.ovr=91],
 ['reference',x=>x.rows[0].proposal.comparators=['fake','HCP-M08-13']],
 ['timing',x=>x.stints[1].start=5]
]){const x=JSON.parse(JSON.stringify(d[0]));mutate(x);check(fail(()=>evaluate(x,...d.slice(1))),id)}
const [c,t,a]=await Promise.all(['data/seasons/laliga/2008-09/conversions.json','data/seasons/laliga/2008-09/team-profiles.json','data/catalog/archetype-profiles.json'].map(read));
const old=c.profiles.filter(x=>x.team!=='FCB'),serialized=JSON.stringify(old);
const overlay=applyCCS21Preview(c,t,a,stored);
const p=new Map(c.profiles.map(x=>[x.membershipId,x]));
check(serialized===JSON.stringify(c.profiles.filter(x=>x.team!=='FCB')),'Other clubs');
check(overlay.active.length===10&&overlay.reserve.length===2,'Active/reserve');
check(Object.entries(a).every(([id,x])=>x.references.every(ref=>p.get(ref.membershipId)?.playerId===ref.playerId&&(ref.kind==='contrast'||p.get(ref.membershipId)?.archetypeId===id))),'Archetype refs');
check(t.find(x=>x.teamSeasonId===overlay.teamSeasonId).lineups.every(l=>l.players.every((x,i)=>p.get(x.membershipId).positions.includes(['BA','ES','AL','AP','P'][i]))),'Lineup slots');
console.log('CCS 2.1: replay, regressions, overlay integrity OK. Not independent sports validation.');
