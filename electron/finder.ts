import { promises as fs } from 'node:fs';
import { extname, relative, isAbsolute, join, basename } from 'node:path';
import { z } from 'zod';

export const searchSchema=z.object({query:z.string().trim().min(1).max(200),extension:z.string().regex(/^\.?[a-zA-Z0-9]{0,10}$/),content:z.boolean()}).strict();
export type SearchOptions=z.infer<typeof searchSchema>;
export type FinderResult={path:string;name:string;size:number;modified:string;snippet:string};
export function within(root:string,path:string){const rel=relative(root,path);return rel!==''&&!rel.startsWith('..'+(process.platform==='win32'?'\\':'/'))&&rel!=='..'&&!isAbsolute(rel);}
export async function searchRoots(roots:string[],options:SearchOptions,signal:AbortSignal,allowed:()=>boolean,onProgress:(count:number)=>void){
 const results:FinderResult[]=[];let visited=0;const term=options.query.toLocaleLowerCase();const extension=options.extension.replace(/^\./,'').toLowerCase();
 for(const root of roots){let canonical:string;try{canonical=await fs.realpath(root);if(canonical!==root)continue;}catch{continue;}const queue=[canonical];
 while(queue.length&&results.length<200){if(signal.aborted||!allowed())throw new Error('Search cancelled');const dir=queue.pop()!;let entries;try{if(await fs.realpath(dir)!==dir)continue;entries=await fs.readdir(dir,{withFileTypes:true});}catch{continue;}
 for(const entry of entries){if(signal.aborted||!allowed())throw new Error('Search cancelled');if(entry.isSymbolicLink())continue;const path=join(dir,entry.name);if(!within(canonical,path))continue;visited++;if(visited%100===0)onProgress(visited);
 try{const stat=await fs.lstat(path);if(stat.isSymbolicLink())continue;const actual=await fs.realpath(path);if(actual!==path||!within(canonical,actual))continue;if(stat.isDirectory()){queue.push(path);continue;}if(!stat.isFile())continue;const ext=extname(entry.name).slice(1).toLowerCase();if(extension&&extension!==ext)continue;const nameMatch=entry.name.toLocaleLowerCase().includes(term);let snippet='';if(options.content&&['txt','md','csv'].includes(ext)&&stat.size<=2_000_000){const contents=await fs.readFile(path,'utf8');const index=contents.toLocaleLowerCase().indexOf(term);if(index>=0)snippet=contents.slice(Math.max(0,index-80),Math.min(contents.length,index+160)).replace(/\s+/g,' ');}if(nameMatch||snippet)results.push({path,name:basename(path),size:stat.size,modified:stat.mtime.toISOString(),snippet});}catch{continue;}
 }
 }}return {results,visited};
}
