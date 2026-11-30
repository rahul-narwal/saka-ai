import { promises as fs } from 'node:fs';
import { extname, relative, isAbsolute, join, basename } from 'node:path';
import { z } from 'zod';

export const searchSchema=z.object({query:z.string().trim().min(1).max(200),extension:z.string().regex(/^\.?[a-zA-Z0-9]{0,10}$/),content:z.boolean()}).strict();
export type SearchOptions=z.infer<typeof searchSchema>;
export type FinderResult={path:string;name:string;size:number;modified:string;snippet:string};
const textExtensions=new Set(['txt','md','csv','json','html','css','js','jsx','ts','tsx','py','c','h','cpp','hpp','java','cs','rs','go','sql','xml','yaml','yml']);
export function within(root:string,path:string){const rel=relative(root,path);return rel!==''&&!rel.startsWith('..'+(process.platform==='win32'?'\\':'/'))&&rel!=='..'&&!isAbsolute(rel);}
export async function searchRoots(roots:string[],options:SearchOptions,signal:AbortSignal,allowed:()=>boolean,onProgress:(count:number)=>void){
 const results:{item:FinderResult;score:number}[]=[];let visited=0;const term=options.query.toLocaleLowerCase();const words=term.match(/[\p{L}\p{M}\p{N}_-]+/gu)||[term];const extension=options.extension.replace(/^\./,'').toLowerCase();
 for(const root of roots){let canonical:string;try{canonical=await fs.realpath(root);if(canonical!==root)continue;}catch{continue;}const queue=[canonical];
 while(queue.length&&results.length<200){if(signal.aborted||!allowed())throw new Error('Search cancelled');const dir=queue.pop()!;let entries;try{if(await fs.realpath(dir)!==dir)continue;entries=await fs.readdir(dir,{withFileTypes:true});}catch{continue;}
 for(const entry of entries){if(signal.aborted||!allowed())throw new Error('Search cancelled');if(entry.isSymbolicLink())continue;const path=join(dir,entry.name);if(!within(canonical,path))continue;visited++;if(visited%100===0)onProgress(visited);
 try{const stat=await fs.lstat(path);if(stat.isSymbolicLink())continue;const actual=await fs.realpath(path);if(actual!==path||!within(canonical,actual))continue;if(stat.isDirectory()){queue.push(path);continue;}if(!stat.isFile())continue;const ext=extname(entry.name).slice(1).toLowerCase();if(extension&&extension!==ext)continue;const name=entry.name.toLocaleLowerCase();let contents='',lower='';if(options.content&&textExtensions.has(ext)&&stat.size<=2_000_000){contents=await fs.readFile(path,{encoding:'utf8',signal});lower=contents.toLocaleLowerCase();}if(!words.every(word=>name.includes(word)||lower.includes(word)))continue;const indexes=words.map(word=>lower.indexOf(word)).filter(index=>index>=0);const index=indexes.length?Math.min(...indexes):-1;const snippet=index<0?'':contents.slice(Math.max(0,index-80),Math.min(contents.length,index+160)).replace(/\s+/g,' ');const score=(name.includes(term)?100:0)+(lower.includes(term)?20:0)+words.filter(word=>name.includes(word)).length*5+indexes.length;results.push({item:{path,name:basename(path),size:stat.size,modified:stat.mtime.toISOString(),snippet},score});}catch{continue;}
 }
 }}if(signal.aborted||!allowed())throw new Error('Search cancelled');results.sort((a,b)=>b.score-a.score||a.item.path.localeCompare(b.item.path));return {results:results.map(result=>result.item),visited};
}
