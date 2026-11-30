import { it,expect } from 'vitest';
import { runAgent } from '../electron/agent';
import { searchRoots } from '../electron/finder';
import { promises as fs } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
it('passes genuine local search results into the next model request',async()=>{const dir=await fs.mkdtemp(join(tmpdir(),'saka-agent-'));try{const root=await fs.realpath(dir);await fs.writeFile(join(root,'study.txt'),'unique digital electronics fixture');let step=0;let shared='';const fake:typeof fetch=async(_url,init)=>{step++;const output=step===1?[{type:'function_call',name:'search_approved_files',arguments:JSON.stringify({query:'digital electronics',extension:'',content:true}),call_id:'search-1'}]:[];if(step===2)shared=String(init?.body);return new Response('data: '+JSON.stringify({type:'response.completed',response:{output}})+'\n\n',{status:200});};await runAgent({model:'test',messages:[{role:'user',content:'Find my notes'}],maxOutputTokens:128},'test',new AbortController().signal,{allowed:()=>true,filesAllowed:()=>true,search:async(args,signal)=>searchRoots([root],args,signal,()=>true,()=>{}),copy:async()=>({}),approveDisclosure:async()=>true},()=>{},()=>{},fake);expect(shared).toContain('study.txt');expect(shared).toContain('unique digital electronics fixture');}finally{await fs.rm(dir,{recursive:true,force:true});}});
