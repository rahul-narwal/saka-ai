import { describe,it,expect } from 'vitest';
import { createServer } from 'node:http';
import { streamLocalChat,chatRequest } from '../electron/local-chat';
describe('local chat provider',()=>{
 it('validates requests and streams split responses',async()=>{const server=createServer((_req,res)=>{res.writeHead(200,{'Content-Type':'application/x-ndjson'});res.write('{"message":{"content":"Hel');res.end('lo"}}\n{"message":{"content":"!"}}\n');});await new Promise<void>(resolve=>server.listen(0,'127.0.0.1',resolve));try{const address=server.address();if(!address||typeof address==='string')throw new Error('No port');let output='';await streamLocalChat({model:'demo',messages:[{role:'user',content:'hi'}]},new AbortController().signal,token=>{output+=token},`http://127.0.0.1:${address.port}`);expect(output).toBe('Hello!');expect(chatRequest.safeParse({model:'',messages:[]}).success).toBe(false);}finally{await new Promise<void>((resolve,reject)=>server.close(error=>error?reject(error):resolve()));}});
});
