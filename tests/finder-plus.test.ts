import { it,expect } from 'vitest';
import { promises as fs } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { searchRoots } from '../electron/finder';
it('searches source-code contents for multiple terms and ranks filename matches first',async()=>{const temp=await fs.mkdtemp(join(tmpdir(),'saka-search-'));try{const root=await fs.realpath(temp);await fs.writeFile(join(root,'fetch-decode.ts'),'export const greeting = "unrelated";');await fs.writeFile(join(root,'engine.c'),'// fetch instructions then later decode them');await fs.writeFile(join(root,'unrelated.ts'),'nothing here');const output=await searchRoots([root],{query:'fetch decode',extension:'',content:true},new AbortController().signal,()=>true,()=>{});expect(output.results.map(result=>result.name)).toEqual(['fetch-decode.ts','engine.c']);expect(output.results[1].snippet).toContain('fetch instructions');}finally{await fs.rm(temp,{recursive:true,force:true});}});
