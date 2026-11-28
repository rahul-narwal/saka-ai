import { z } from 'zod';
export const permissions = ['screen','microphone','folders','externalAI','launch','files'] as const;
export type Permission = typeof permissions[number];
export const permissionChange = z.object({permission:z.enum(permissions),granted:z.boolean()}).strict();
export type State = { permissions: Record<Permission, boolean>; theme: 'dark'|'light'; audit: {id:number; time:string; event:string}[] };
export interface Bridge { getState():Promise<State>; setPermission(value:unknown):Promise<State>; setTheme(value:unknown):Promise<State>; clearAudit():Promise<State>; stop():Promise<State>; toggle():Promise<void>; hide():Promise<void>; onExpanded(callback:(value:boolean)=>void):()=>void; }
declare global { interface Window { saka: Bridge } }
