import fs from 'node:fs';
import {estimateOperationalAttributes} from './operational-attributes.mjs';
import {runR4Checks} from './r4-attribute-checks.mjs';
const read=p=>JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const checks=runR4Checks(estimateOperationalAttributes,read('attribute-estimation-v2.json'),read('evidence-policy-v2.json'),read('golden-dataset/experiments/f63-r4-attribute-inputs.json'),read('golden-dataset/experiments/f63-r4-attribute-outputs.json'));console.log(JSON.stringify({passed:checks.filter(c=>c.pass).length,total:checks.length,checks},null,2));if(checks.some(c=>!c.pass))process.exitCode=1;
