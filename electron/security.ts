import { z } from 'zod';
import { permissionChange } from '../src/shared';
import { chatRequest } from './local-chat';
import { searchSchema } from './finder';
const cloudRequest=z.object({model:z.string().trim().min(1).max(120).regex(/^[a-zA-Z0-9._-]+$/),messages:z.array(z.object({role:z.enum(['user','assistant']),content:z.string().min(1).max(12000)}).strict()).min(1).max(30),maxOutputTokens:z.number().int().min(64).max(4096),image:z.string().max(12000000).regex(/^data:image\/png;base64,[A-Za-z0-9+/=]+$/).optional()}).strict().refine(value=>!value.image||value.messages[value.messages.length-1]?.role==='user',{message:'Screenshot requires a user message'});

export function authorizeSender(input:{sameSender:boolean; mainFrame:boolean; url:string; trustedUrl:string}):boolean {
  return input.sameSender && input.mainFrame && input.url === input.trustedUrl;
}
export const shortcutSchema=z.string().regex(/^(CommandOrControl|Control|Alt|Shift)(\+(CommandOrControl|Control|Alt|Shift)){0,2}\+(Space|[A-Z0-9]|F([1-9]|1[0-2]))$/).max(64);
const schemas = { state:z.undefined(),permission:permissionChange,theme:z.enum(['dark','light']),'always-on-top':z.boolean(),shortcut:shortcutSchema,chat:chatRequest,'cloud-chat':cloudRequest,'cloud-key-save':z.undefined(),'cloud-key-delete':z.undefined(),'cloud-key-status':z.undefined(),'cloud-test':z.undefined(),'chat-stop':z.undefined(),'chat-test':z.undefined(),'chat-discover':z.undefined(),'guide-clear':z.undefined(),'capture-sources':z.undefined(),ocr:z.string().max(20000000).regex(/^data:image\/png;base64,[A-Za-z0-9+/=]+$/),'finder-roots':z.undefined(),'finder-add':z.undefined(),'finder-remove':z.string().min(1).max(32768),'finder-search':searchSchema,'finder-cancel':z.undefined(),'finder-open':z.object({path:z.string().min(1).max(32768),folder:z.boolean()}).strict(), 'clear-audit':z.undefined(),stop:z.undefined(),toggle:z.undefined(),hide:z.undefined() };
export function validateRequest(channel:string,args:unknown[]):unknown {
  if (!Object.hasOwn(schemas, channel) || args.length > 1) throw new Error('Invalid request');
  return schemas[channel as keyof typeof schemas].parse(args[0]);
}
