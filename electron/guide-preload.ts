import { contextBridge,ipcRenderer } from 'electron';
contextBridge.exposeInMainWorld('sakaGuide',{onDraw:(callback:(value:unknown)=>void)=>ipcRenderer.once('guide-draw',(_event,value)=>callback(value))});
