import { _electron as electron } from '@playwright/test';
import { mkdtemp,rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const profile=await mkdtemp(join(tmpdir(),'saka-preview-'));
const app=await electron.launch({args:['.',`--user-data-dir=${profile}`]});
try{const page=await app.firstWindow();await page.screenshot({path:'evidence/local/companion-collapsed.png',omitBackground:true});await page.getByRole('button',{name:'Open SAKA'}).click();await page.getByPlaceholder('Ask SAKA…').waitFor();await page.screenshot({path:'evidence/local/companion-expanded.png',omitBackground:true});}finally{await app.close();await rm(profile,{recursive:true,force:true,maxRetries:3,retryDelay:100});}
