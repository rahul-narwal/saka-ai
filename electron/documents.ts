import { promises as fs } from 'node:fs';
import { extname } from 'node:path';

const textExtensions=new Set(['txt','md','csv','json','html','css','js','jsx','ts','tsx','py','c','h','cpp','hpp','java','cs','rs','go','sql','xml','yaml','yml']);
export const searchableTypes=[...textExtensions,'pdf','docx','xlsx'];

// Refuse archives with oversized declared expansions, ZIP64 metadata or excessive entries.
function checkOfficeZip(data:Buffer){
 let end=-1;for(let i=data.length-22;i>=Math.max(0,data.length-65557);i--){if(data.readUInt32LE(i)===0x06054b50){end=i;break;}}
 if(end<0||end+22>data.length)throw new Error('Invalid document archive');
 const count=data.readUInt16LE(end+10),offset=data.readUInt32LE(end+16),size=data.readUInt32LE(end+12);
 if(count===0xffff||count>1000||offset+size>end)throw new Error('Document archive exceeds limits');
 let at=offset,total=0;
 for(let n=0;n<count;n++){if(at+46>data.length||data.readUInt32LE(at)!==0x02014b50)throw new Error('Invalid document archive');const unpacked=data.readUInt32LE(at+24);const compressed=data.readUInt32LE(at+20);if(unpacked===0xffffffff||compressed===0xffffffff||unpacked>5_000_000)throw new Error('Document archive exceeds limits');total+=unpacked;if(total>15_000_000)throw new Error('Document archive exceeds limits');at+=46+data.readUInt16LE(at+28)+data.readUInt16LE(at+30)+data.readUInt16LE(at+32);if(at>offset+size)throw new Error('Invalid document archive');}
}
export async function extractDocument(path:string,signal:AbortSignal):Promise<{text:string;kind:string;note?:string}>{
 const ext=extname(path).slice(1).toLowerCase();if(!searchableTypes.includes(ext))return {text:'',kind:ext||'file',note:'Unsupported content format'};
 const handle=await fs.open(path,'r');let buffer:Buffer;try{const stat=await handle.stat();if(!stat.isFile()||stat.size>2_000_000)throw new Error('Document exceeds 2 MB');const bytes=Buffer.alloc(2_000_001);let length=0;while(length<bytes.length){if(signal.aborted)throw new Error('Cancelled');const result=await handle.read(bytes,length,bytes.length-length,null);if(!result.bytesRead)break;length+=result.bytesRead;}if(length>2_000_000)throw new Error('Document exceeds 2 MB');buffer=bytes.subarray(0,length);}finally{await handle.close();}if(signal.aborted)throw new Error('Cancelled');
 if(textExtensions.has(ext))return {text:buffer.toString('utf8').slice(0,200_000),kind:ext};
 if(ext==='pdf'){
  const pdfjs=await import('pdfjs-dist/legacy/build/pdf.mjs');
  const task=pdfjs.getDocument({data:new Uint8Array(buffer),isEvalSupported:false,disableFontFace:true,useSystemFonts:false});
  const abort=()=>{void task.destroy()};signal.addEventListener('abort',abort,{once:true});
  try{const pdf=await task.promise;const chunks:string[]=[];for(let i=1;i<=Math.min(pdf.numPages,40);i++){if(signal.aborted)throw new Error('Cancelled');const page=await pdf.getPage(i);const content=await page.getTextContent();chunks.push(content.items.map(item=>'str' in item?item.str:'').join(' '));page.cleanup();if(chunks.join('').length>200_000)break;}const text=chunks.join('\n').slice(0,200_000);return {text,kind:'pdf',...(!text.trim()?{note:'No embedded text found; this PDF may be scanned. PDF OCR is not available.'}:{}),...(pdf.numPages>40?{note:'Only the first 40 pages were inspected.'}:{})};}finally{signal.removeEventListener('abort',abort);await task.destroy();}
 }
 checkOfficeZip(buffer);
 if(ext==='docx'){const mammoth=await import('mammoth');const result=await mammoth.extractRawText({buffer});return {text:result.value.slice(0,200_000),kind:'docx'};}
 const ExcelJS=(await import('exceljs')).default;const workbook=new ExcelJS.Workbook();await workbook.xlsx.load(buffer as unknown as Parameters<typeof workbook.xlsx.load>[0]);let text='';let cells=0;for(const sheet of workbook.worksheets){sheet.eachRow(row=>{row.eachCell(cell=>{if(cells++<30000&&text.length<200_000)text+=String(cell.text)+' ';});});if(signal.aborted)throw new Error('Cancelled');}return {text:text.slice(0,200_000),kind:'xlsx'};
}
