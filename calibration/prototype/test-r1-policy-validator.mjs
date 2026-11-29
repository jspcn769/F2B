import fs from 'node:fs';
import {validateOperationalDraft} from './r1-policy-validator.mjs';
const read=p=>JSON.parse(fs.readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const policy=read('evidence-policy-v2.json');
const {cases}=read('phase-06-3-r1-test-cases.json');
const results=cases.map(c=>{const errors=validateOperationalDraft(c.input,policy);return {id:c.id,errors,pass:JSON.stringify(errors)===JSON.stringify(c.errors)&&(c.expected===null?errors.length===0:errors.some(e=>e.includes(c.expected)))};});
console.log(JSON.stringify({passed:results.filter(x=>x.pass).length,total:results.length,results},null,2));
if(results.some(x=>!x.pass))process.exitCode=1;
