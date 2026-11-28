import { app, BrowserWindow, desktopCapturer, dialog, globalShortcut, ipcMain, Menu, nativeImage, screen, shell, Tray } from 'electron';
import { join, dirname, parse } from 'node:path';
import { promises as fs } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { authorizeSender, validateRequest } from './security';
import { clampToWorkArea } from './window-position';
import { Store } from './store';
import { streamLocalChat, type ChatRequest } from './local-chat';
import { discoverLocal } from './discovery';
import { createWorker } from 'tesseract.js';
import { searchRoots, within, type SearchOptions } from './finder';
import { CredentialStore,promptForKey } from './credentials';
import { streamOpenAIChat } from './openai-chat';

let win:BrowserWindow; let tray:Tray; let store:Store; let expanded=false; let quitting=false;
let activeShortcut='';
let chatController:AbortController|undefined;
let finderController:AbortController|undefined;let finderResults=new Set<string>();
function changeShortcut(value:string){if(value===activeShortcut)return; if(!globalShortcut.register(value,()=>toggle())) throw new Error('Shortcut is unavailable or already in use'); const previous=activeShortcut; activeShortcut=value; if(previous)globalShortcut.unregister(previous); store.setting('shortcut',value);}
const icon = nativeImage.createFromDataURL('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAIUlEQVQ4T2NkoBAwUqifgWEmGJgYGBgY/4fRMAwGhgEA5zQCHxAvZ1MAAAAASUVORK5CYII=');
function toggle(){ expanded=!expanded; const bounds=win.getBounds(); const area=screen.getDisplayMatching(bounds).workArea; win.setBounds(clampToWorkArea({...bounds,width:expanded?390:190,height:expanded?650:200},area),true); win.webContents.send('expanded',expanded); win.show(); if(expanded) win.focus(); }
function create(){
  const area=screen.getPrimaryDisplay().workArea; let x=Number(store.get('x')); let y=Number(store.get('y'));
  if(!Number.isFinite(x)||!Number.isFinite(y)||!screen.getAllDisplays().some(d=>x>=d.workArea.x&&y>=d.workArea.y&&x+190<=d.workArea.x+d.workArea.width&&y+200<=d.workArea.y+d.workArea.height)){x=area.x+area.width-210;y=area.y+area.height-220;}
  win=new BrowserWindow({width:190,height:200,x,y,frame:false,transparent:true,alwaysOnTop:store.state().alwaysOnTop,show:false,skipTaskbar:true,webPreferences:{preload:join(__dirname,'preload.cjs'),contextIsolation:true,nodeIntegration:false,sandbox:true}});
  win.loadFile(join(__dirname,'../dist/index.html')); win.once('ready-to-show',()=>win.showInactive());
  win.on('moved',()=>{const [px,py]=win.getPosition();store.setting('x',String(px));store.setting('y',String(py));});
  win.on('close',e=>{if(!quitting){e.preventDefault();win.hide();}});
  win.webContents.setWindowOpenHandler(()=>({action:'deny'})); win.webContents.on('will-navigate',e=>e.preventDefault());
  tray=new Tray(icon); tray.setToolTip('SAKA AI'); tray.setContextMenu(Menu.buildFromTemplate([{label:'Show SAKA',click:()=>win.showInactive()},{label:'Hide SAKA',click:()=>win.hide()},{label:'Open settings',click:()=>{if(!expanded)toggle();else {win.show();win.focus();}win.webContents.send('page','Settings');}},{type:'separator'},{label:'Quit',click:()=>{quitting=true;app.quit();}}])); tray.on('double-click',()=>win.showInactive());
  const reposition=()=>{if(!win.isDestroyed()){const bounds=win.getBounds();win.setBounds(clampToWorkArea(bounds,screen.getDisplayMatching(bounds).workArea));}};
  screen.on('display-removed',reposition);screen.on('display-metrics-changed',reposition);
}
if(!app.requestSingleInstanceLock()) app.quit(); else {
  app.on('second-instance',()=>win?.show());
  app.whenReady().then(()=>{
    store=new Store(join(app.getPath('userData'),'saka.sqlite')); create();
    const handlers:Record<string,(_value:unknown)=>unknown>={state:()=>store.state(),permission:value=>{const v=value as {permission:import('../src/shared').Permission;granted:boolean};store.permission(v.permission,v.granted);if(v.permission==='externalAI'&&!v.granted)chatController?.abort();return store.state();},theme:value=>{store.setting('theme',value as string);return store.state();},'always-on-top':value=>{store.setting('alwaysOnTop',String(value));win.setAlwaysOnTop(value as boolean);return store.state();},shortcut:value=>{changeShortcut(value as string);return store.state();},chat:async value=>{if(chatController)throw new Error('Generation already active');const controller=new AbortController();chatController=controller;try{await streamLocalChat(value as ChatRequest,controller.signal,token=>{if(!win.isDestroyed())win.webContents.send('chat-token',token);});}finally{chatController=undefined;}},'chat-stop':()=>chatController?.abort(),'chat-test':async()=>{const response=await fetch('http://127.0.0.1:11434/api/tags',{signal:AbortSignal.timeout(5000)});if(!response.ok)throw new Error('Local provider unavailable');return true;},'clear-audit':()=>{store.db.exec('DELETE FROM audit');return store.state();},stop:()=>{chatController?.abort();store.audit('Emergency stop requested');return store.state();},toggle:()=>toggle(),hide:()=>win.hide()};
    handlers['chat-discover']=async()=>{let gpu='Unavailable';try{const info=await app.getGPUInfo('basic') as {gpuDevice?:{deviceString?:string}[]};const devices=info.gpuDevice;if(Array.isArray(devices))gpu=devices.map(d=>String(d.deviceString||'GPU detected')).join(', ')||gpu;}catch{/* GPU details are optional */}return discoverLocal(gpu);};
    const credentials=new CredentialStore(app.getPath('userData'));
    handlers['cloud-key-status']=()=>credentials.exists();
    handlers['cloud-key-save']=async()=>{const key=promptForKey();if(key===null)return credentials.exists();await credentials.save(key);return true;};
    handlers['cloud-key-delete']=async()=>{await credentials.delete();return false;};
    handlers['cloud-test']=async()=>{const key=await credentials.read();const response=await fetch('https://api.openai.com/v1/models',{headers:{Authorization:`Bearer ${key}`},signal:AbortSignal.timeout(10000)});if(!response.ok)throw new Error(`OpenAI connection failed (HTTP ${response.status}).`);return true;};
    handlers['cloud-chat']=async value=>{if(chatController)throw new Error('Generation already active');if(!store.state().permissions.externalAI)throw new Error('External AI permission is required.');const controller=new AbortController();chatController=controller;try{const approval=await dialog.showMessageBox(win,{type:'question',buttons:['Cancel','Send to OpenAI'],defaultId:0,cancelId:0,message:'Send this conversation to OpenAI?',detail:'The conversation may contain screen or document text. This request can incur API charges.'});if(approval.response!==1||controller.signal.aborted)return false;if(!store.state().permissions.externalAI)throw new Error('External AI permission was revoked.');const key=await credentials.read();await streamOpenAIChat(value as ChatRequest & {maxOutputTokens:number},key,controller.signal,token=>{if(!win.isDestroyed())win.webContents.send('chat-token',token);},usage=>{if(!win.isDestroyed())win.webContents.send('cloud-usage',usage)});return true;}finally{chatController=undefined;}};
    handlers['capture-sources']=async()=>{if(!store.state().permissions.screen)throw new Error('Screen capture permission is not granted');const sources=await desktopCapturer.getSources({types:['screen','window'],thumbnailSize:{width:1920,height:1080},fetchWindowIcons:false});if(!store.state().permissions.screen)throw new Error('Screen capture permission was revoked');return sources.filter(s=>!s.thumbnail.isEmpty()).map(s=>({id:s.id,name:s.name,image:s.thumbnail.toDataURL()}));};
    handlers.ocr=async value=>{if(!store.state().permissions.screen)throw new Error('Screen capture permission is not granted');const worker=await createWorker('eng',1,{langPath:join(app.getAppPath(),'node_modules','@tesseract.js-data','eng','4.0.0_best_int'),cacheMethod:'none'});try{const data=Buffer.from((value as string).split(',')[1],'base64');const result=await worker.recognize(data);if(!store.state().permissions.screen)throw new Error('Screen permission revoked');return result.data.text;}finally{await worker.terminate();}};
    const roots=()=>store.db.prepare('SELECT path FROM approved_roots ORDER BY path').all().map(row=>String(row.path));
    const allowed=()=>store.state().permissions.folders;
    handlers['finder-roots']=()=>roots();
    handlers['finder-add']=async()=>{if(!allowed())throw new Error('Folder permission required');const result=await dialog.showOpenDialog(win,{properties:['openDirectory'],title:'Choose a folder for SAKA Finder'});if(result.canceled||!result.filePaths[0])return roots();const root=await fs.realpath(result.filePaths[0]);if(root===parse(root).root)throw new Error('Choose a folder rather than an entire drive');if(!allowed())throw new Error('Permission revoked');store.db.prepare('INSERT OR IGNORE INTO approved_roots(path) VALUES (?)').run(root);store.audit('Finder folder approved');return roots();};
    handlers['finder-remove']=value=>{finderController?.abort();finderResults.clear();store.db.prepare('DELETE FROM approved_roots WHERE path=?').run(value as string);store.audit('Finder folder removed');return roots();};
    handlers['finder-search']=async value=>{if(!allowed())throw new Error('Folder permission required');if(finderController)throw new Error('Search already running');const controller=new AbortController();finderController=controller;finderResults.clear();try{const output=await searchRoots(roots(),value as SearchOptions,controller.signal,allowed,count=>{if(!win.isDestroyed())win.webContents.send('finder-progress',count)});if(!allowed()||controller.signal.aborted)throw new Error('Search cancelled');finderResults=new Set(output.results.map(r=>r.path));return output;}finally{finderController=undefined;}};
    handlers['finder-cancel']=()=>finderController?.abort();
    handlers['finder-open']=async value=>{const request=value as {path:string;folder:boolean};if(!allowed()||!finderResults.has(request.path))throw new Error('File not approved');const target=await fs.realpath(request.path);if(target!==request.path||!roots().some(root=>within(root,target)))throw new Error('File outside approved folders');const confirm=await dialog.showMessageBox(win,{type:'question',buttons:['Cancel','Open'],defaultId:0,cancelId:0,message:request.folder?'Open the containing folder?':'Open this file?',detail:request.path});if(confirm.response!==1||!allowed()||!finderResults.has(request.path))return;const rechecked=await fs.realpath(request.path);if(rechecked!==target||!roots().some(root=>within(root,rechecked)))throw new Error('File changed');const error=await shell.openPath(request.folder?dirname(rechecked):rechecked);if(error)throw new Error('Could not open selection');};
    const trustedUrl=pathToFileURL(join(__dirname,'../dist/index.html')).href;
    for(const [channel,handler] of Object.entries(handlers)) ipcMain.handle(channel,(event,...args)=>{const frame=event.senderFrame;if(win.isDestroyed()||!frame||!authorizeSender({sameSender:event.sender===win.webContents,mainFrame:frame===win.webContents.mainFrame,url:frame.url,trustedUrl})) throw new Error('Unauthorized sender');return handler(validateRequest(channel,args));});
    try{changeShortcut(store.get('shortcut')||'CommandOrControl+Shift+Space');}catch{console.error('Global shortcut could not be registered');}
  }).catch(error=>{console.error('Startup failed',error);app.quit();});
  app.on('before-quit',()=>{quitting=true;globalShortcut.unregisterAll();store?.close();tray?.destroy();});
}
