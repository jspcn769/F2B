import fs from 'node:fs';
import assert from 'node:assert/strict';
import {scorePosition} from './position-scoring.mjs';
const read=n=>JSON.parse(fs.readFileSync(new URL('../'+n,import.meta.url),'utf8'));
const config=read('position-scoring.json'),physical=read('physical-matrix.json'),fixture=read('phase-02-4-cases.json');
for(const c of fixture.cases){const o=scorePosition(c.profile,config,physical);assert.equal(o.recommendation??o.status,c.expected,c.profile.id);}
for(const c of fixture.properties){const o=scorePosition(c.profile,config,physical);if(c.expectedStatus)assert.equal(o.status,c.expectedStatus,c.id);if(c.position){const p=o.candidates.find(x=>x.position===c.position);for(const [k,v] of Object.entries(c.expectedFields))assert.deepEqual(p[k],v,c.id+':'+k);}}
console.log('Synthetic case and property fixtures passed:',fixture.cases.length,fixture.properties.length);
