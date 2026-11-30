import { totalmem, freemem } from 'node:os';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { z } from 'zod';

const tagsSchema=z.object({models:z.array(z.object({name:z.string().max(120),size:z.number().nonnegative().optional(),capabilities:z.array(z.string().max(100)).max(50).optional()})).max(500)});
export type Discovery = {installed:boolean;running:boolean;models:{name:string;size?:number;capabilities?:string[]}[];ramGB:number;availableGB:number;gpu:string;error?:string};
export async function discoverLocal(gpu:string, base='http://127.0.0.1:11434'):Promise<Discovery>{
 const candidates=[process.env.LOCALAPPDATA&&join(process.env.LOCALAPPDATA,'Programs','Ollama','ollama.exe'),process.env.ProgramFiles&&join(process.env.ProgramFiles,'Ollama','ollama.exe')].filter((x):x is string=>!!x);
 const result:Discovery={installed:candidates.some(existsSync),running:false,models:[],ramGB:Math.round(totalmem()/1024**3),availableGB:Math.round(freemem()/1024**3),gpu};
 try{const response=await fetch(`${base}/api/tags`,{signal:AbortSignal.timeout(4000)});if(!response.ok)throw new Error('Unexpected response');const data=tagsSchema.parse(await response.json());result.running=true;result.models=data.models;}catch{result.error='Ollama is not responding on this computer.';}
 return result;
}
