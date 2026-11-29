import fs from 'node:fs';
import {physicalGrades,operationalPosition} from './operational-position.mjs';
import {operationalArchetype} from './operational-archetype.mjs';
const read=p=>JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const pc=read('position-operational-v2.json'),ac=read('archetype-operational-v2.json'),ph=read('physical-matrix.json'),{cases}=read('golden-dataset/experiments/f63-r3-proposals.json'),{outputs}=read('golden-dataset/experiments/f63-r3-outputs.json'),{outputs:vectors}=read('golden-dataset/experiments/f63-r2-bridge-vectors.json');
const checked=cases.map((c,i)=>{const v=vectors.find(x=>x.identity.caseId===c.caseId),p=operationalPosition(v,c.position,pc,ph),a=operationalArchetype(v,p,c.archetype,ac);return JSON.stringify(p)===JSON.stringify(outputs[i].position)&&JSON.stringify(a)===JSON.stringify(outputs[i].archetype)});console.log(JSON.stringify({passed:checked.filter(Boolean).length,total:checked.length,checked}));if(checked.some(x=>!x))process.exitCode=1;
