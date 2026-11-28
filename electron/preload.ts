import { contextBridge, ipcRenderer } from 'electron';
contextBridge.exposeInMainWorld('saka', {
  getState:()=>ipcRenderer.invoke('state'), setPermission:(value:unknown)=>ipcRenderer.invoke('permission',value),
  setTheme:(value:unknown)=>ipcRenderer.invoke('theme',value), setShortcut:(value:string)=>ipcRenderer.invoke('shortcut',value), clearAudit:()=>ipcRenderer.invoke('clear-audit'),
  stop:()=>ipcRenderer.invoke('stop'), toggle:()=>ipcRenderer.invoke('toggle'), hide:()=>ipcRenderer.invoke('hide'),
  chat:(value:unknown)=>ipcRenderer.invoke('chat',value), stopChat:()=>ipcRenderer.invoke('chat-stop'), testChat:()=>ipcRenderer.invoke('chat-test'), discoverChat:()=>ipcRenderer.invoke('chat-discover'),
  captureSources:()=>ipcRenderer.invoke('capture-sources'), ocr:(image:string)=>ipcRenderer.invoke('ocr',image),
  onToken:(callback:(value:string)=>void)=>{const listener=(_event:Electron.IpcRendererEvent,value:string)=>callback(value);ipcRenderer.on('chat-token',listener);return ()=>ipcRenderer.removeListener('chat-token',listener);},
  onExpanded:(callback:(value:boolean)=>void)=>{const listener=(_event:Electron.IpcRendererEvent,value:boolean)=>callback(value);ipcRenderer.on('expanded',listener);return ()=>ipcRenderer.removeListener('expanded',listener);},
  onPage:(callback:(value:string)=>void)=>{const listener=(_event:Electron.IpcRendererEvent,value:string)=>callback(value);ipcRenderer.on('page',listener);return ()=>ipcRenderer.removeListener('page',listener);}
});
