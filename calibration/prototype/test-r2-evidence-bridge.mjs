import fs from 'node:fs';
import {buildEvidenceVector} from './evidence-bridge.mjs';
const read=p=>JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const k=read('evidence-bridge-v2.json'),routes=read('position-scoring.json').routes,{cases,allowlist}=read('golden-dataset/experiments/f63-r2-bridge-inputs.json'),{outputs}=read('golden-dataset/experiments/f63-r2-bridge-vectors.json'),{tests}=read('phase-06-3-r2-test-cases.json');
const replay=cases.map((x,i)=>JSON.stringify(buildEvidenceVector(x,k,routes,allowlist))===JSON.stringify(outputs[i]));const checked=tests.map(t=>JSON.stringify(buildEvidenceVector(t.input,k,routes,allowlist).errors)===JSON.stringify(t.errors));console.log(JSON.stringify({replay,checked,passed:[...replay,...checked].filter(Boolean).length,total:replay.length+checked.length}));if([...replay,...checked].some(x=>!x))process.exitCode=1;
