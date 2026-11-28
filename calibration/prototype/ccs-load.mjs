import fs from 'node:fs';
import {createHash} from 'node:crypto';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url));
const j=p=>JSON.parse(read(p+'.json'));
export function loadCCS(){
 const manifest=j('phase-05-6-source-pins');
 for(const [p,sha] of Object.entries(manifest.pins)){const bytes=read(p.replace(/^calibration\//,''));const h=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');if(h!==sha)throw Error('PIN_MISMATCH:'+p);}
 return {sourcePins:manifest.pins,position:{sc:j('position-scoring'),ph:j('physical-matrix'),vc:j('position-versatility'),contract:j('position-assignment-contract'),policy:j('reference-policy'),supplement:j('phase-02-6b-user-labels'),debt:j('phase-02-validation-debt')},archetype:{config:j('phase-03-6-config'),fit:j('phase-03-5-fit'),comparison:j('phase-03-4-comparison')},attributes:j('phase-04-6-config'),weights:j('phase-05-3-weights'),ovr:j('phase-05-4-config'),pot:j('phase-05-5-config'),inventory:j('phase-05-1-inventory'),debt:j('phase-04-validation-debt')};
}
