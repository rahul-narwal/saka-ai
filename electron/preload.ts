import { contextBridge, ipcRenderer } from 'electron';
contextBridge.exposeInMainWorld('saka', {
  getState:()=>ipcRenderer.invoke('state'), setPermission:(value:unknown)=>ipcRenderer.invoke('permission',value),
  setTheme:(value:unknown)=>ipcRenderer.invoke('theme',value), setAlwaysOnTop:(value:boolean)=>ipcRenderer.invoke('always-on-top',value), setShortcut:(value:string)=>ipcRenderer.invoke('shortcut',value), clearAudit:()=>ipcRenderer.invoke('clear-audit'),
  stop:()=>ipcRenderer.invoke('stop'),clearGuide:()=>ipcRenderer.invoke('guide-clear'), toggle:()=>ipcRenderer.invoke('toggle'), hide:()=>ipcRenderer.invoke('hide'),
  chat:(value:unknown)=>ipcRenderer.invoke('chat',value), stopChat:()=>ipcRenderer.invoke('chat-stop'), testChat:()=>ipcRenderer.invoke('chat-test'), discoverChat:()=>ipcRenderer.invoke('chat-discover'),
  cloudKeyStatus:()=>ipcRenderer.invoke('cloud-key-status'),cloudKeySave:()=>ipcRenderer.invoke('cloud-key-save'),cloudKeyDelete:()=>ipcRenderer.invoke('cloud-key-delete'),cloudTest:()=>ipcRenderer.invoke('cloud-test'),cloudChat:(value:unknown)=>ipcRenderer.invoke('cloud-chat',value),
  onCloudUsage:(callback:(value:{inputTokens:number;outputTokens:number})=>void)=>{const listener=(_event:Electron.IpcRendererEvent,value:{inputTokens:number;outputTokens:number})=>callback(value);ipcRenderer.on('cloud-usage',listener);return ()=>ipcRenderer.removeListener('cloud-usage',listener);},
  captureSources:()=>ipcRenderer.invoke('capture-sources'), ocr:(image:string)=>ipcRenderer.invoke('ocr',image),
  finderRoots:()=>ipcRenderer.invoke('finder-roots'),finderAdd:()=>ipcRenderer.invoke('finder-add'),finderRemove:(path:string)=>ipcRenderer.invoke('finder-remove',path),finderSearch:(value:unknown)=>ipcRenderer.invoke('finder-search',value),finderCancel:()=>ipcRenderer.invoke('finder-cancel'),finderOpen:(value:unknown)=>ipcRenderer.invoke('finder-open',value),
  onFinderProgress:(callback:(count:number)=>void)=>{const listener=(_event:Electron.IpcRendererEvent,count:number)=>callback(count);ipcRenderer.on('finder-progress',listener);return ()=>ipcRenderer.removeListener('finder-progress',listener);},
  onAgentFolderHelp:(callback:(value:'permission'|'folders')=>void)=>{const listener=(_event:Electron.IpcRendererEvent,value:'permission'|'folders')=>callback(value);ipcRenderer.on('agent-folder-help',listener);return ()=>ipcRenderer.removeListener('agent-folder-help',listener);},
  onAgentStatus:(callback:(value:string)=>void)=>{const listener=(_event:Electron.IpcRendererEvent,value:string)=>callback(value);ipcRenderer.on('agent-status',listener);return ()=>ipcRenderer.removeListener('agent-status',listener);},
  onToken:(callback:(value:string)=>void)=>{const listener=(_event:Electron.IpcRendererEvent,value:string)=>callback(value);ipcRenderer.on('chat-token',listener);return ()=>ipcRenderer.removeListener('chat-token',listener);},
  onExpanded:(callback:(value:boolean)=>void)=>{const listener=(_event:Electron.IpcRendererEvent,value:boolean)=>callback(value);ipcRenderer.on('expanded',listener);return ()=>ipcRenderer.removeListener('expanded',listener);},
  onPage:(callback:(value:string)=>void)=>{const listener=(_event:Electron.IpcRendererEvent,value:string)=>callback(value);ipcRenderer.on('page',listener);return ()=>ipcRenderer.removeListener('page',listener);}
});
