import { it,expect } from 'vitest';
import { promises as fs } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { runOllamaAgent } from '../electron/ollama-agent';
import { searchRoots } from '../electron/finder';

it.skipIf(process.env.SAKA_LIVE_OLLAMA!=='1')('uses a real local model to search a synthetic approved folder',async()=>{const dir=await fs.mkdtemp(join(tmpdir(),'saka-live-'));try{const root=await fs.realpath(dir);await fs.writeFile(join(root,'sample-notes.txt'),'The instruction cycle covers fetch, decode and execute.');let searches=0,found=false,answer='';await runOllamaAgent({model:'qwen3:1.7b',messages:[{role:'user',content:'Find the document containing instruction cycle in my approved folders and give me its file path.'}]},AbortSignal.timeout(120000),{allowed:()=>true,filesAllowed:()=>true,search:async(args,signal)=>{searches++;const result=await searchRoots([root],args,signal,()=>true,()=>{});found=result.results.some(item=>item.path.endsWith('sample-notes.txt'));return result;},copy:async()=>{throw new Error('No clipboard request');},approveDisclosure:async()=>false},token=>{answer+=token;});expect(searches).toBeGreaterThan(0);expect(found).toBe(true);expect(answer.toLowerCase()).toContain('sample-notes.txt');}finally{await fs.rm(dir,{recursive:true,force:true});}},150000);
