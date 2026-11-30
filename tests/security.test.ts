import { describe,it,expect } from 'vitest';
import { authorizeSender,validateRequest,shortcutSchema } from '../electron/security';
import { clampToWorkArea } from '../electron/window-position';
describe('IPC boundary',()=>{
 const trusted={sameSender:true,mainFrame:true,url:'file:///app/index.html',trustedUrl:'file:///app/index.html'};
 it('requires exact trusted sender, frame and URL',()=>{expect(authorizeSender(trusted)).toBe(true);expect(authorizeSender({...trusted,sameSender:false})).toBe(false);expect(authorizeSender({...trusted,mainFrame:false})).toBe(false);expect(authorizeSender({...trusted,url:'file:///other/index.html'})).toBe(false);});
 it('rejects unexpected channels and arguments',()=>{expect(()=>validateRequest('shell',['command'])).toThrow();expect(()=>validateRequest('state',['extra'])).toThrow();expect(()=>validateRequest('permission',[{permission:'screen',granted:true,extra:1}])).toThrow();expect(()=>validateRequest('theme',['invalid'])).toThrow();});
 it('rejects inherited object names as unsupported channels',()=>{for(const channel of ['constructor','toString','__proto__'])expect(()=>validateRequest(channel,[])).toThrow('Invalid request');});
});
describe('window positioning',()=>{it('clamps to a negative-coordinate display',()=>{expect(clampToWorkArea({x:-2100,y:-100,width:390,height:620},{x:-1920,y:0,width:1920,height:1080})).toEqual({x:-1920,y:0,width:390,height:620});});});
describe('shortcuts',()=>{it('accepts a supported accelerator and rejects invalid input',()=>{expect(shortcutSchema.safeParse('Control+Shift+S').success).toBe(true);expect(shortcutSchema.safeParse('anything').success).toBe(false);});});
