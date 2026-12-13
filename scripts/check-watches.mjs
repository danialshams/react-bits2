import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const hashes=new Set();
for(const name of ["hero","classic","diver","skeleton","collection","movement","finishing","dial","hands","strap","crown","bezel","balance"]){
 const path='public/watches/'+name+'.webp';
 const data=await readFile(path).catch(()=>{throw new Error('Missing generated watch photograph: '+path)});
 if(data.subarray(8,12).toString()!=='WEBP'||data.length<10000)throw new Error('Invalid watch photograph: '+path);
 hashes.add(createHash('sha256').update(data).digest('hex'));
}
if(hashes.size!==13)throw new Error('Watch photographs must be distinct');
console.log('Thirteen distinct watch photographs verified.');
