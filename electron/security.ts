import { z } from 'zod';
import { permissionChange } from '../src/shared';
import { chatRequest } from './local-chat';
import { searchSchema } from './finder';

export function authorizeSender(input:{sameSender:boolean; mainFrame:boolean; url:string; trustedUrl:string}):boolean {
  return input.sameSender && input.mainFrame && input.url === input.trustedUrl;
}
export const shortcutSchema=z.string().regex(/^(CommandOrControl|Control|Alt|Shift)(\+(CommandOrControl|Control|Alt|Shift)){0,2}\+(Space|[A-Z0-9]|F([1-9]|1[0-2]))$/).max(64);
const schemas = { state:z.undefined(),permission:permissionChange,theme:z.enum(['dark','light']),shortcut:shortcutSchema,chat:chatRequest,'chat-stop':z.undefined(),'chat-test':z.undefined(),'chat-discover':z.undefined(),'capture-sources':z.undefined(),ocr:z.string().max(20000000).regex(/^data:image\/png;base64,[A-Za-z0-9+/=]+$/),'finder-roots':z.undefined(),'finder-add':z.undefined(),'finder-remove':z.string().min(1).max(32768),'finder-search':searchSchema,'finder-cancel':z.undefined(),'finder-open':z.object({path:z.string().min(1).max(32768),folder:z.boolean()}).strict(), 'clear-audit':z.undefined(),stop:z.undefined(),toggle:z.undefined(),hide:z.undefined() };
export function validateRequest(channel:string,args:unknown[]):unknown {
  if (!(channel in schemas) || args.length > 1) throw new Error('Invalid request');
  return schemas[channel as keyof typeof schemas].parse(args[0]);
}
