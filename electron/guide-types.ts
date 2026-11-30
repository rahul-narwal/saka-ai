import { z } from 'zod';
export const annotationSchema=z.object({index:z.number().int().min(0).max(99),shape:z.enum(['circle','rectangle','highlight','underline','arrow']),label:z.string().max(100),step:z.number().int().min(0).max(99)}).strict();
export type Annotation=z.infer<typeof annotationSchema>;
export type GuideBox={x0:number;y0:number;x1:number;y1:number;text:string;confidence:number};
export function mapBox(box:GuideBox,image:{width:number;height:number},display:{width:number;height:number}){
 if(!Number.isFinite(image.width)||!Number.isFinite(image.height)||image.width<=0||image.height<=0||display.width<=0||display.height<=0)throw new Error('Invalid dimensions');
 if(Math.abs(image.width/image.height-display.width/display.height)>0.03)throw new Error('Capture and display aspect ratios do not match');
 const {x0,y0,x1,y1}=box;if(![x0,y0,x1,y1].every(Number.isFinite)||x0<0||y0<0||x1<=x0||y1<=y0||x1>image.width||y1>image.height)throw new Error('Invalid OCR bounds');
 return {x:x0/image.width*display.width,y:y0/image.height*display.height,width:(x1-x0)/image.width*display.width,height:(y1-y0)/image.height*display.height};
}
