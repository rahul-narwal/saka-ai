import { DatabaseSync } from 'node:sqlite';
import { permissions, type Permission, type State } from '../src/shared';
export class Store {
  db: DatabaseSync;
  constructor(path: string) {
    this.db = new DatabaseSync(path);
    const version=Number(this.db.prepare('PRAGMA user_version').get()?.user_version);
    if(version>2){this.db.close();throw new Error('Unsupported future database version');}
    try {
      this.db.exec('BEGIN IMMEDIATE');
      if(version<1) this.db.exec('CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL); CREATE TABLE IF NOT EXISTS permissions (name TEXT PRIMARY KEY, granted INTEGER NOT NULL DEFAULT 0); CREATE TABLE IF NOT EXISTS approved_roots (path TEXT PRIMARY KEY); CREATE TABLE IF NOT EXISTS audit (id INTEGER PRIMARY KEY, time TEXT NOT NULL, event TEXT NOT NULL); PRAGMA user_version=1;');
      if(version<2) this.db.exec("ALTER TABLE permissions ADD COLUMN scope TEXT NOT NULL DEFAULT 'persistent'; PRAGMA user_version=2;");
      this.db.exec('COMMIT');
    } catch(error) {this.db.exec('ROLLBACK');this.db.close();throw error;}
    const insert = this.db.prepare('INSERT OR IGNORE INTO permissions(name,granted) VALUES (?,0)');
    for (const name of permissions) insert.run(name);
  }
  audit(event:string) { this.db.prepare('INSERT INTO audit(time,event) VALUES (?,?)').run(new Date().toISOString(),event); }
  state():State {
    const values = Object.fromEntries(this.db.prepare('SELECT name,granted FROM permissions').all().map(row=>[row.name,!!row.granted])) as Record<Permission,boolean>;
    const theme = this.db.prepare("SELECT value FROM settings WHERE key='theme'").get()?.value === 'light' ? 'light' : 'dark';
    return {permissions:values,theme,shortcut:this.get('shortcut') || 'CommandOrControl+Shift+Space',alwaysOnTop:this.get('alwaysOnTop')!=='false',audit:this.db.prepare('SELECT id,time,event FROM audit ORDER BY id DESC LIMIT 200').all() as State['audit']};
  }
  permission(name:Permission,granted:boolean) { this.db.exec('BEGIN IMMEDIATE'); try {this.db.prepare('UPDATE permissions SET granted=? WHERE name=?').run(Number(granted),name); this.audit(`Permission ${name}: ${granted?'granted':'revoked'}`); this.db.exec('COMMIT');} catch(error){this.db.exec('ROLLBACK');throw error;} }
  setting(key:string,value:string) { this.db.prepare('INSERT INTO settings(key,value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').run(key,value); }
  get(key:string) { return this.db.prepare('SELECT value FROM settings WHERE key=?').get(key)?.value as string|undefined; }
  close(){this.db.close();}
}
