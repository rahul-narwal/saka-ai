import { describe,it,expect } from 'vitest';
import { Store } from '../electron/store';
import { permissionChange, permissions } from '../src/shared';
describe('permission persistence and audit',()=>{
 it('defaults to denied, grants, revokes and clears audit',()=>{const s=new Store(':memory:'); expect(Object.values(s.state().permissions)).toEqual(permissions.map(()=>false)); s.permission('screen',true); expect(s.state().permissions.screen).toBe(true); s.permission('screen',false); expect(s.state().permissions.screen).toBe(false); expect(s.state().audit).toHaveLength(2); s.db.exec('DELETE FROM audit'); expect(s.state().audit).toHaveLength(0); s.setting('theme','light'); expect(s.state().theme).toBe('light'); s.close();});
 it('rejects malformed permission changes',()=>{expect(permissionChange.safeParse({permission:'shell',granted:true}).success).toBe(false); expect(permissionChange.safeParse({permission:'screen',granted:'yes'}).success).toBe(false);});
});
