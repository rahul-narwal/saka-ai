import { spawn } from 'node:child_process';
import { promises as fs } from 'node:fs';
import { dirname,join,resolve } from 'node:path';
import { z } from 'zod';

export const applicationSchema=z.object({application:z.enum(['notepad','calculator'])}).strict();
export type SupportedApplication=z.infer<typeof applicationSchema>['application'];
const executables:Record<SupportedApplication,string>={notepad:'notepad.exe',calculator:'calc.exe'};

/** Launch fixed Windows executables only; never accept a path or arguments from the model. */
export async function launchSupportedApplication(application:SupportedApplication,signal:AbortSignal,allowed:()=>boolean,start:(file:string)=>ReturnType<typeof spawn>=(file)=>spawn(file,[],{shell:false,stdio:'ignore',windowsHide:false})){
 if(process.platform!=='win32')throw new Error('Supported applications are available on Windows only');
 if(signal.aborted||!allowed())throw new Error('Application launch was cancelled or revoked');
 const windows=process.env.SystemRoot;if(!windows)throw new Error('Windows system directory unavailable');
 const systemDirectory=await fs.realpath(join(windows,'System32'));const executable=await fs.realpath(join(systemDirectory,executables[application]));
 if(resolve(dirname(executable)).toLowerCase()!==resolve(systemDirectory).toLowerCase())throw new Error('Application path is outside the Windows system directory');
 if(!(await fs.stat(executable)).isFile())throw new Error('Application executable is unavailable');
 if(signal.aborted||!allowed())throw new Error('Application launch was cancelled or revoked');
 const child=start(executable);
 await new Promise<void>((resolvePromise,reject)=>{child.once('spawn',()=>resolvePromise());child.once('error',()=>reject(new Error('Windows could not start the application')));});
 child.unref();return {status:'process_started',application,windowVerified:false,detail:'Windows started the process; the application window has not been verified.'};
}
