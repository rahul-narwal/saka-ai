import { it,expect } from 'vitest';
import { spawn,type ChildProcess } from 'node:child_process';
import { launchSupportedApplication } from '../electron/app-launch';
it.skipIf(process.env.SAKA_LIVE_APP!=='1'||process.platform!=='win32')('starts and cleans up a real hidden Notepad process',async()=>{let child:ChildProcess|undefined;try{const result=await launchSupportedApplication('notepad',new AbortController().signal,()=>true,file=>{child=spawn(file,[],{shell:false,stdio:'ignore',windowsHide:true});return child;});expect(result.status).toBe('process_started');expect(result.windowVerified).toBe(false);expect(child?.pid).toBeGreaterThan(0);}finally{if(child&&child.exitCode===null&&!child.killed)child.kill();}},30000);
