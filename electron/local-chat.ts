import { z } from 'zod';
export const chatRequest=z.object({model:z.string().trim().min(1).max(120).regex(/^[a-zA-Z0-9._:/-]+$/),messages:z.array(z.object({role:z.enum(['user','assistant']),content:z.string().min(1).max(12000)}).strict()).min(1).max(30)}).strict();
export type ChatRequest=z.infer<typeof chatRequest>;
export async function streamLocalChat(request:ChatRequest,signal:AbortSignal,onToken:(token:string)=>void,base='http://127.0.0.1:11434'){
 const response=await fetch(`${base}/api/chat`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({...request,stream:true}),signal});
 if(!response.ok||!response.body) throw new Error(`Local provider returned HTTP ${response.status}`);
 const reader=response.body.pipeThrough(new TextDecoderStream()).getReader();let pending='';
 while(true){const {value,done}=await reader.read();if(done)break;pending+=value;if(pending.length>1000000)throw new Error('Provider response exceeded limit');const lines=pending.split('\n');pending=lines.pop()||'';for(const line of lines){if(!line.trim())continue;const item=JSON.parse(line) as {message?:{content?:unknown};error?:string};if(item.error)throw new Error('Local provider reported an error');if(typeof item.message?.content==='string')onToken(item.message.content);}}
 if(pending.trim()){const item=JSON.parse(pending) as {message?:{content?:unknown}};if(typeof item.message?.content==='string')onToken(item.message.content);}
}
