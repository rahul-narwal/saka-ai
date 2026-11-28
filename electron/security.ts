import { z } from 'zod';
import { permissionChange } from '../src/shared';

export function authorizeSender(input:{sameSender:boolean; mainFrame:boolean; url:string; trustedUrl:string}):boolean {
  return input.sameSender && input.mainFrame && input.url === input.trustedUrl;
}
const schemas = { state:z.undefined(),permission:permissionChange,theme:z.enum(['dark','light']), 'clear-audit':z.undefined(),stop:z.undefined(),toggle:z.undefined(),hide:z.undefined() };
export function validateRequest(channel:string,args:unknown[]):unknown {
  if (!(channel in schemas) || args.length > 1) throw new Error('Invalid request');
  return schemas[channel as keyof typeof schemas].parse(args[0]);
}
