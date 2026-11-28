import { z } from 'zod';
export const permissions = ['screen','microphone','folders','externalAI','launch','files'] as const;
export type Permission = typeof permissions[number];
export const permissionChange = z.object({permission:z.enum(permissions),granted:z.boolean()}).strict();
export type State = { permissions: Record<Permission, boolean>; theme: 'dark'|'light'; shortcut:string; audit: {id:number; time:string; event:string}[] };
export type Discovery={installed:boolean;running:boolean;models:{name:string;size?:number}[];ramGB:number;availableGB:number;gpu:string;error?:string};
export type FinderResult={path:string;name:string;size:number;modified:string;snippet:string};
export interface Bridge { getState():Promise<State>; setPermission(value:unknown):Promise<State>; setTheme(value:unknown):Promise<State>; setShortcut(value:string):Promise<State>; chat(value:unknown):Promise<void>; stopChat():Promise<void>; testChat():Promise<boolean>; discoverChat():Promise<Discovery>; captureSources():Promise<{id:string;name:string;image:string}[]>; ocr(image:string):Promise<string>; finderRoots():Promise<string[]>;finderAdd():Promise<string[]>;finderRemove(path:string):Promise<string[]>;finderSearch(value:unknown):Promise<{results:FinderResult[];visited:number}>;finderCancel():Promise<void>;finderOpen(value:unknown):Promise<void>;onFinderProgress(callback:(count:number)=>void):()=>void; onToken(callback:(value:string)=>void):()=>void; clearAudit():Promise<State>; stop():Promise<State>; toggle():Promise<void>; hide():Promise<void>; onExpanded(callback:(value:boolean)=>void):()=>void; onPage(callback:(value:string)=>void):()=>void; }
declare global { interface Window { saka: Bridge } }
