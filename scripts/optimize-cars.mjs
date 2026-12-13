import sharp from 'sharp';
import { mkdir, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
const input = 'assets/cars';
const output = 'public/cars';
await mkdir(output,{recursive:true});
const files = (await readdir(input)).filter(f=>f.endsWith('.png')).sort();
if(files.length!==15)throw new Error('Expected 15 distinct original automotive images');
let total=0;
for(const file of files){
 const name=file.replace(/\.png$/,'.webp');
 const source=join(input,file),destination=join(output,name);
 await sharp(source).resize({width:file==='hero.png'?1672:1320,withoutEnlargement:true}).webp({quality:86,effort:5}).toFile(destination);
 const size=(await stat(destination)).size;total+=size;
 console.log(name,Math.round(size/1024)+' KB');
}
console.log('Total WebP size: '+Math.round(total/1024)+' KB');
