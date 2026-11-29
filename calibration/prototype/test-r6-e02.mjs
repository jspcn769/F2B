import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {runE02,checks} from './ccs-operational-e02.mjs';
const root=new URL('../../',import.meta.url),read=p=>JSON.parse(fs.readFileSync(new URL(p,root),'utf8'));
const config=read('calibration/operational-integration-v2.json'),input=read('calibration/golden-dataset/experiments/f63-e02-inputs.json'),expected=read('calibration/golden-dataset/experiments/f63-e02-outputs.json');
for(const [p,sha] of Object.entries(config.sourcePins)){const b=fs.readFileSync(new URL(p,root));assert.equal(crypto.createHash('sha1').update('blob '+b.length+String.fromCharCode(0)).update(b).digest('hex'),sha,p);}
assert.deepEqual(input.protectedReferencePolicy.allowlist,read('calibration/reference-policy.json').allowlist);
const cp='calibration/',xp=cp+'golden-dataset/experiments/';
const env=Object.fromEntries(Object.entries({bridgeConfig:'evidence-bridge-v2.json',positionConfig:'position-operational-v2.json',physicalConfig:'physical-matrix.json',archetypeConfig:'archetype-operational-v2.json',attributeConfig:'attribute-estimation-v2.json',evidencePolicy:'evidence-policy-v2.json',weights:'phase-05-3-weights.json',ovrConfig:'phase-05-4-config.json',potConfig:'phase-05-5-config.json',ratingConfig:'operational-ratings-v2.json'}).map(([k,p])=>[k,read(cp+p)]));
assert.deepEqual(env.positionConfig.routes,read(cp+'position-scoring.json').routes);
const out=runE02(input,env);assert.deepEqual(out,expected.outputs);
const prior=[read(xp+'f63-r2-bridge-vectors.json'),read(xp+'f63-r3-outputs.json'),read(xp+'f63-r4-attribute-outputs.json'),read(xp+'f63-r5-rating-outputs.json')];
for(const o of out){const id=o.caseId;assert.deepEqual(o.bridge,prior[0].outputs.find(x=>x.identity.caseId===id));const p=prior[1].outputs.find(x=>x.caseId===id);assert.deepEqual(o.position,p.position);assert.deepEqual(o.archetype,p.archetype);assert.deepEqual(o.attributes,prior[2].outputs.find(x=>x.caseId===id));assert.deepEqual(o.rating,prior[3].outputs.find(x=>x.caseId===id));}
const result=checks(input,env,expected.outputs);console.log(JSON.stringify({node:process.version,pins:Object.keys(config.sourcePins).length,passed:result.filter(x=>x.pass).length,total:result.length,checks:result},null,2));if(result.some(x=>!x.pass))process.exitCode=1;
