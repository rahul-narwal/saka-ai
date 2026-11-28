import { contextBridge, ipcRenderer } from 'electron';
contextBridge.exposeInMainWorld('saka', {
  getState:()=>ipcRenderer.invoke('state'), setPermission:(value:unknown)=>ipcRenderer.invoke('permission',value),
  setTheme:(value:unknown)=>ipcRenderer.invoke('theme',value), clearAudit:()=>ipcRenderer.invoke('clear-audit'),
  stop:()=>ipcRenderer.invoke('stop'), toggle:()=>ipcRenderer.invoke('toggle'), hide:()=>ipcRenderer.invoke('hide'),
  onExpanded:(callback:(value:boolean)=>void)=>{const listener=(_event:Electron.IpcRendererEvent,value:boolean)=>callback(value);ipcRenderer.on('expanded',listener);return ()=>ipcRenderer.removeListener('expanded',listener);}
});
