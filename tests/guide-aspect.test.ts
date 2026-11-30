import { it,expect } from 'vitest';
import { mapBox } from '../electron/guide-types';
it('rejects a capture whose proportions do not match the target display',()=>{expect(()=>mapBox({x0:10,y0:10,x1:100,y1:30,text:'x',confidence:90},{width:1000,height:1000},{width:1920,height:1080})).toThrow('aspect ratios');});
