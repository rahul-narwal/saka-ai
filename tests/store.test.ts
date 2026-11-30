import { describe,it,expect } from 'vitest';
import { Store } from '../electron/store';
import { permissionChange, permissions } from '../src/shared';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
describe('permission persistence and audit',()=>{
 it('defaults to denied, grants, revokes and clears audit',()=>{const s=new Store(':memory:'); expect(Object.values(s.state().permissions)).toEqual(permissions.map(()=>false)); s.permission('screen',true); expect(s.state().permissions.screen).toBe(true); s.permission('screen',false); expect(s.state().permissions.screen).toBe(false); expect(s.state().audit).toHaveLength(2); s.db.exec('DELETE FROM audit'); expect(s.state().audit).toHaveLength(0); s.setting('theme','light'); expect(s.state().theme).toBe('light'); s.close();});
 it('rejects malformed permission changes',()=>{expect(permissionChange.safeParse({permission:'shell',granted:true}).success).toBe(false); expect(permissionChange.safeParse({permission:'screen',granted:'yes'}).success).toBe(false);});
 it('upgrades version 1 and preserves settings across reopen',()=>{const dir=mkdtempSync(join(tmpdir(),'saka-test-')); const path=join(dir,'test.db'); try {const db=new DatabaseSync(path);db.exec("CREATE TABLE settings(key TEXT PRIMARY KEY,value TEXT NOT NULL); CREATE TABLE permissions(name TEXT PRIMARY KEY,granted INTEGER NOT NULL DEFAULT 0); CREATE TABLE approved_roots(path TEXT PRIMARY KEY); CREATE TABLE audit(id INTEGER PRIMARY KEY,time TEXT NOT NULL,event TEXT NOT NULL); INSERT INTO settings VALUES('theme','light'); INSERT INTO permissions VALUES('screen',1); PRAGMA user_version=1;");db.close();const s=new Store(path);expect(s.state().theme).toBe('light');expect(s.state().permissions.screen).toBe(true);s.close();const reopened=new Store(path);expect(reopened.state().theme).toBe('light');expect(reopened.db.prepare('PRAGMA user_version').get()?.user_version).toBe(2);reopened.close();} finally {rmSync(dir,{recursive:true,force:true});}});
 it('rejects an unsupported future version',()=>{const dir=mkdtempSync(join(tmpdir(),'saka-test-'));const path=join(dir,'test.db');try{const db=new DatabaseSync(path);db.exec('PRAGMA user_version=99');db.close();expect(()=>new Store(path)).toThrow('Unsupported future');}finally{rmSync(dir,{recursive:true,force:true});}});
});
