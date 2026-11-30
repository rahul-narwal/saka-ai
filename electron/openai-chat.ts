import type { ChatRequest } from './local-chat';

export type Usage={inputTokens:number;outputTokens:number};
export class OpenAIRequestError extends Error {
 constructor(public readonly status:number){super(status===401?'OpenAI rejected the API key.':status===429?'OpenAI rate limit or quota reached.':`OpenAI request failed (HTTP ${status}).`);}
}

/** The key is supplied by the main process and is never included in errors or logs. */
export async function streamOpenAIChat(request:ChatRequest & {maxOutputTokens?:number},key:string,signal:AbortSignal,onToken:(text:string)=>void,onUsage:(usage:Usage)=>void,fetcher:typeof fetch=fetch):Promise<void>{
 const response=await fetcher('https://api.openai.com/v1/responses',{
  method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},
  body:JSON.stringify({model:request.model,input:request.messages.map(m=>({role:m.role,content:m.content})),stream:true,store:false,max_output_tokens:request.maxOutputTokens??1024}),signal
 });
 if(!response.ok)throw new OpenAIRequestError(response.status);
 if(!response.body)throw new Error('OpenAI returned an empty response.');
 const reader=response.body.pipeThrough(new TextDecoderStream()).getReader();let buffer='';let completed=false;
 const processEvent=(block:string)=>{const data=block.split(/\r?\n/).filter(line=>line.startsWith('data:')).map(line=>line.slice(5).trimStart()).join('\n');if(!data||data==='[DONE]')return;const event=JSON.parse(data) as {type?:string;delta?:unknown;response?:{usage?:{input_tokens?:unknown;output_tokens?:unknown}}};if(event.type==='response.output_text.delta'&&typeof event.delta==='string')onToken(event.delta);if(event.type==='response.completed'){completed=true;const usage=event.response?.usage;if(typeof usage?.input_tokens==='number'&&typeof usage.output_tokens==='number')onUsage({inputTokens:usage.input_tokens,outputTokens:usage.output_tokens});}if(event.type==='response.failed'||event.type==='error')throw new Error('OpenAI could not complete the request.');};
 while(true){const {value,done}=await reader.read();if(done)break;buffer+=value;if(buffer.length>1_000_000)throw new Error('OpenAI response exceeded the buffer limit.');const blocks=buffer.split(/\r?\n\r?\n/);buffer=blocks.pop()||'';for(const block of blocks)processEvent(block);}
 if(buffer.trim())processEvent(buffer);if(!completed)throw new Error('OpenAI stream ended before completion.');
}
