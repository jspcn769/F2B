// Native replay R0: standalone, read-only. Run from repository: node calibration/prototype/replay-f63-e01-baseline.mjs
import fs from 'node:fs';
import {isDeepStrictEqual} from 'node:util';
import {loadCCS} from './ccs-load.mjs';
import {convertCCS} from './ccs-conversion.mjs';
const read=p=>JSON.parse(fs.readFileSync(new URL('../golden-dataset/experiments/'+p,import.meta.url),'utf8'));
const deps=loadCCS();
const {inputs}=read('f63-e01-inputs.json');
const {outputs}=read('f63-e01-outputs.json');
const syn=read('f63-e01-synthetic-control.json');
const checks=[];
const check=(id,a,b)=>checks.push({id,pass:isDeepStrictEqual(a,b)});
for(const c of inputs){
 const o=outputs.find(x=>x.dossierId===c.dossierId);
 if(!o)throw Error('Missing output '+c.dossierId);
 const before=JSON.stringify(c.input);
 const actual=convertCCS(c.input,deps);
 check(c.dossierId+':baseline',actual,o.output);
 check(c.dossierId+':repeat',convertCCS(c.input,deps),actual);
 check(c.dossierId+':unchanged',JSON.stringify(c.input),before);
 check(c.dossierId+':no-publication',actual.publication.allowed,false);
 for(const v of c.variants){const prior=o.variants.find(x=>x.variant===v.variant);if(!prior)throw Error('Missing variant '+v.variant);check(c.dossierId+':'+v.variant,convertCCS(v.input,deps),prior.output);}
}
check('synthetic-positive',convertCCS(syn.positiveInput,deps),syn.positiveOutput);
const blank=structuredClone(syn.positiveInput);blank.attributes.evidence=[];
check('synthetic-unknown',convertCCS(blank,deps),syn.unknownOutput);
const reject=structuredClone(syn.positiveInput);reject.mode='REAL_REVIEW';
check('synthetic-rejected',convertCCS(reject,deps),syn.rejectedOutput);
console.log(JSON.stringify({runner:'native Node + original hash-verifying loadCCS',node:process.version,pins:Object.keys(deps.sourcePins).length,passed:checks.filter(x=>x.pass).length,total:checks.length,checks},null,2));
if(checks.some(x=>!x.pass))process.exitCode=1;
