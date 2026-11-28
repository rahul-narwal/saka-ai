import { app, BrowserWindow, globalShortcut, ipcMain, Menu, nativeImage, screen, Tray } from 'electron';
import { join } from 'node:path';
import { z } from 'zod';
import { permissionChange } from '../src/shared';
import { Store } from './store';

let win:BrowserWindow; let tray:Tray; let store:Store; let expanded=false; let quitting=false;
const icon = nativeImage.createFromDataURL('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAIUlEQVQ4T2NkoBAwUqifgWEmGJgYGBgY/4fRMAwGhgEA5zQCHxAvZ1MAAAAASUVORK5CYII=');
function toggle(){ expanded=!expanded; const bounds=win.getBounds(); const area=screen.getDisplayMatching(bounds).workArea; const width=Math.min(expanded?390:120,area.width),height=Math.min(expanded?620:120,area.height); win.setBounds({width,height,x:Math.max(area.x,Math.min(bounds.x,area.x+area.width-width)),y:Math.max(area.y,Math.min(bounds.y,area.y+area.height-height))},true); win.webContents.send('expanded',expanded); win.show(); if(expanded) win.focus(); }
function create(){
  const area=screen.getPrimaryDisplay().workArea; let x=Number(store.get('x')); let y=Number(store.get('y'));
  if(!Number.isFinite(x)||!Number.isFinite(y)||!screen.getAllDisplays().some(d=>x>=d.workArea.x&&y>=d.workArea.y&&x+120<=d.workArea.x+d.workArea.width&&y+120<=d.workArea.y+d.workArea.height)){x=area.x+area.width-150;y=area.y+area.height-160;}
  win=new BrowserWindow({width:120,height:120,x,y,frame:false,transparent:true,alwaysOnTop:true,show:false,skipTaskbar:true,webPreferences:{preload:join(__dirname,'preload.cjs'),contextIsolation:true,nodeIntegration:false,sandbox:true}});
  win.loadFile(join(__dirname,'../dist/index.html')); win.once('ready-to-show',()=>win.showInactive());
  win.on('moved',()=>{const [px,py]=win.getPosition();store.setting('x',String(px));store.setting('y',String(py));});
  win.on('close',e=>{if(!quitting){e.preventDefault();win.hide();}});
  win.webContents.setWindowOpenHandler(()=>({action:'deny'})); win.webContents.on('will-navigate',e=>e.preventDefault());
  tray=new Tray(icon); tray.setToolTip('SAKA AI'); tray.setContextMenu(Menu.buildFromTemplate([{label:'Show SAKA',click:()=>win.show()},{label:'Hide SAKA',click:()=>win.hide()},{label:'Open settings',click:()=>{if(!expanded)toggle();else win.show();}},{type:'separator'},{label:'Quit',click:()=>{quitting=true;app.quit();}}])); tray.on('double-click',()=>win.show());
}
if(!app.requestSingleInstanceLock()) app.quit(); else {
  app.on('second-instance',()=>win?.show());
  app.whenReady().then(()=>{
    store=new Store(join(app.getPath('userData'),'saka.sqlite')); create();
    const handlers:Record<string,(_value:unknown)=>unknown>={state:()=>store.state(),permission:value=>{const v=permissionChange.parse(value);store.permission(v.permission,v.granted);return store.state();},theme:value=>{const v=z.enum(['dark','light']).parse(value);store.setting('theme',v);return store.state();},'clear-audit':()=>{store.db.exec('DELETE FROM audit');return store.state();},stop:()=>{store.audit('Emergency stop requested; no active operations');return store.state();},toggle:()=>toggle(),hide:()=>win.hide()};
    for(const [channel,handler] of Object.entries(handlers)) ipcMain.handle(channel,(event,value)=>{if(event.sender!==win.webContents || event.senderFrame!==win.webContents.mainFrame || event.senderFrame.url!==win.webContents.getURL() || !event.senderFrame.url.startsWith('file://')) throw new Error('Unauthorized sender');return handler(value);});
    globalShortcut.register('CommandOrControl+Shift+Space',()=>toggle());
  }).catch(error=>{console.error('Startup failed',error);app.quit();});
  app.on('before-quit',()=>{quitting=true;globalShortcut.unregisterAll();store?.close();tray?.destroy();});
}
