import { safeStorage } from 'electron';
import { promises as fs } from 'node:fs';
import { join } from 'node:path';
import koffi from 'koffi';

/** Windows CredUI collects the secret without a web renderer or command line. */
export function promptForKey():string|null {
 if(process.platform!=='win32')throw new Error('Native key entry is currently supported on Windows only.');
 const lib=koffi.load('credui.dll');
 const info=koffi.struct({cbSize:'uint32_t',hwndParent:'void *',pszMessageText:'str16',pszCaptionText:'str16',hbmBanner:'void *'});
 const prompt=lib.func('CredUIPromptForCredentialsW','uint32_t',[koffi.pointer(info),'str16','void *','uint32_t','void *','uint32_t','void *','uint32_t','void *','uint32_t']);
 const username=Buffer.alloc(514), password=Buffer.alloc(514);
 try{const status=prompt({cbSize:koffi.sizeof(info),hwndParent:null,pszMessageText:'Enter any username and your OpenAI API key in the password field.',pszCaptionText:'SAKA — OpenAI API key',hbmBanner:null},'SAKA OpenAI',null,0,username,257,password,257,null,0x40082);if(status===1223)return null;if(status!==0)throw new Error('Windows credential dialog failed.');let end=0;while(end+1<password.length&&(password[end]!==0||password[end+1]!==0))end+=2;const key=password.subarray(0,end).toString('utf16le').trim();if(!key)throw new Error('No API key was entered.');return key;}finally{username.fill(0);password.fill(0);}
}
export class CredentialStore {
 private path:string;
 constructor(userData:string){this.path=join(userData,'openai-key.enc');}
 async exists(){try{await fs.access(this.path);return true;}catch{return false;}}
 async save(key:string){if(!safeStorage.isEncryptionAvailable())throw new Error('Windows secure storage is unavailable.');await fs.writeFile(this.path,safeStorage.encryptString(key),{mode:0o600});}
 async read(){if(!safeStorage.isEncryptionAvailable())throw new Error('Windows secure storage is unavailable.');return safeStorage.decryptString(await fs.readFile(this.path));}
 async delete(){try{await fs.unlink(this.path);}catch(error){if((error as NodeJS.ErrnoException).code!=='ENOENT')throw error;}}
}
