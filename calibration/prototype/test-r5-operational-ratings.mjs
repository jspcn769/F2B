import fs from 'node:fs';
import {suite} from './operational-ratings.mjs';
const read=p=>JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const checks=suite(read('golden-dataset/experiments/f63-r5-rating-inputs.json').inputs,read('golden-dataset/experiments/f63-r5-rating-outputs.json').outputs,read('phase-05-3-weights.json'),read('phase-05-4-config.json'),read('phase-05-5-config.json'),read('operational-ratings-v2.json'));console.log(JSON.stringify({passed:checks.filter(x=>x.pass).length,total:checks.length,checks},null,2));if(checks.some(x=>!x.pass))process.exitCode=1;
