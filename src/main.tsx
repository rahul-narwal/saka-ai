import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { permissions, type State, type Permission } from './shared';
import './style.css';

const labels:Record<Permission,string>={screen:'Screen capture',microphone:'Microphone',folders:'Folder access',externalAI:'External AI processing',launch:'Application launching',files:'File operations'};
function App(){
 const [expanded,setExpanded]=useState(false); const [page,setPage]=useState('Chat'); const [state,setState]=useState<State>(); const [input,setInput]=useState(''); const [message,setMessage]=useState('');
 useEffect(()=>{window.saka.getState().then(setState).catch(console.error);return window.saka.onExpanded(setExpanded)},[]);
 const toggle=()=>{window.saka.toggle().catch(console.error)};
 return <main className={state?.theme||'dark'}>
  <div className="top"><button className="orb" aria-label={expanded?'Collapse SAKA':'Open SAKA'} onClick={toggle}><span>✦</span></button>{expanded&&<><div><strong>SAKA</strong><small> Your desktop companion</small></div><button className="icon" onClick={()=>window.saka.hide()} aria-label="Hide SAKA">—</button><button className="icon" onClick={toggle} aria-label="Collapse">×</button></>}</div>
  {expanded&&<section><nav>{['Chat','Settings','Privacy','Activity','About'].map(p=><button key={p} className={p===page?'selected':''} onClick={()=>setPage(p)}>{p}</button>)}</nav>
  {page==='Chat'&&<><div className="welcome"><div className="spark">✧</div><h1>Ready when you are.</h1><p>See. Understand. Assist. Automate.</p><p className="notice">AI, screen, voice and file intelligence are not available yet.</p>{message&&<div className="bubble">{message}</div>}</div><form onSubmit={e=>{e.preventDefault();setMessage(input);setInput('')}}><label htmlFor="chat">Message</label><div className="composer"><input id="chat" value={input} onChange={e=>setInput(e.target.value)} placeholder="Write a note…"/><button>Send</button></div><small>Local demonstration only; no AI response is generated.</small></form></>}
  {page==='Settings'&&<div className="content"><h1>Settings</h1><p>Choose your appearance.</p><button onClick={()=>window.saka.setTheme(state?.theme==='light'?'dark':'light').then(setState)}>Switch to {state?.theme==='light'?'dark':'light'} theme</button><p>Global shortcut: Ctrl + Shift + Space</p><p>Automatic startup is disabled.</p></div>}
  {page==='Privacy'&&<div className="content"><h1>Privacy centre</h1><p>Permissions are off by default. Granting one does not start an operation. These capabilities are not implemented yet.</p>{permissions.map(p=><div className="permission" key={p}><span>{labels[p]}</span><button aria-pressed={!!state?.permissions[p]} onClick={()=>window.saka.setPermission({permission:p,granted:!state?.permissions[p]}).then(setState)}>{state?.permissions[p]?'Revoke':'Grant'}</button></div>)}<button className="stop" onClick={()=>window.saka.stop().then(setState)}>Emergency stop</button></div>}
  {page==='Activity'&&<div className="content"><h1>Activity history</h1><button onClick={()=>window.saka.clearAudit().then(setState)}>Clear history</button>{state?.audit.length?state.audit.map(a=><p key={a.id}><small>{a.time}</small><br/>{a.event}</p>):<p>No activity recorded.</p>}</div>}
  {page==='About'&&<div className="content"><h1>SAKA AI</h1><p>See. Understand. Assist. Automate.</p><p>Phase 02 desktop foundation · Local demonstration</p></div>}</section>}
 </main>;
}
createRoot(document.getElementById('root')!).render(<App/>);
