import {useEffect,useState} from 'react'
import Hero from './Hero.jsx'
import {links,skills,tools,filters,projects as local,education} from './data.js'
import {initEffects} from './effects.js'
import './styles.css'

const API=import.meta.env.VITE_API_URL||'http://localhost:8080'
const NAV=['about','skills','projects','education','contact']
const HL=[['🧩','Problem Solving'],['🤝','Teamwork'],['💬','Communication'],['🔄','Adaptability'],['⏱','Time Management']]

export default function App(){
  const [light,setLight]=useState(()=>localStorage.getItem('th')==='light')
  const [menu,setMenu]=useState(false)
  const [projects,setProjects]=useState(local)
  const [f,setF]=useState('all')
  const [form,setForm]=useState({name:'',email:'',message:''})
  const [status,setStatus]=useState('')

  useEffect(()=>{document.documentElement.dataset.theme=light?'light':'dark';localStorage.setItem('th',light?'light':'dark')},[light])
  useEffect(()=>initEffects(),[])
  // Projects come from the Spring Boot API; local data is the fallback.
  useEffect(()=>{fetch(`${API}/api/projects`).then(r=>r.ok?r.json():Promise.reject()).then(d=>d.length&&setProjects(d)).catch(()=>{})},[])
  useEffect(()=>{
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('.bar i').forEach(i=>i.style.width=i.dataset.w+'%');io.unobserve(e.target)}}),{threshold:.15})
    document.querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el));return()=>io.disconnect()
  },[projects,f])

  async function send(e){
    e.preventDefault();setStatus('Sending...')
    try{const r=await fetch(`${API}/api/contact`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)})
      if(!r.ok)throw new Error();setStatus('Thanks! Your message was sent.');setForm({name:'',email:'',message:''})}
    catch{setStatus(`Could not send. Please email ${links.email} directly.`)}
  }
  const set=k=>e=>setForm({...form,[k]:e.target.value})

  return(<>
    <div id="pr"/><div id="cg"/><div id="cr"/><div id="cd"/>
    <nav><a className="logo grad" href="#hero">AI.</a>
      <ul id="nl" className={menu?'open':''}>{NAV.map(n=><li key={n}><a href={`#${n}`} onClick={()=>setMenu(false)}>{n[0].toUpperCase()+n.slice(1)}</a></li>)}</ul>
      <span><button className="ib" aria-label="Toggle dark or light mode" onClick={()=>setLight(!light)}>{light?'☾':'☀'}</button> <button className="ib" id="burger" aria-label="Menu" onClick={()=>setMenu(!menu)}>☰</button></span></nav>
    <Hero/>

    <section id="about"><h2 className="rv grad">About Me</h2>
      <div className="ab"><div className="glass rv l" style={{padding:26}}>
        <p style={{margin:0}}>I am a hardworking and motivated university student aspiring to become a software engineer. I have strong typing, teamwork, and communication skills, and I enjoy learning new things while helping others.</p>
        <p>I study BSc (Hons) Software Engineering at IIT, affiliated with the University of Westminster, London, and build full-stack projects with React, Spring Boot and Python.</p></div>
        <div className="hl">{HL.map(([i,t])=><div className="rv" key={t}><div className="glass tilt"><b>{i}</b><span>{t}</span></div></div>)}</div></div></section>

    <section id="skills"><h2 className="rv grad">Skills</h2>
      <div className="sg">{Object.entries(skills).map(([k,v])=><div className="rv" key={k}><div className="glass tilt"><h3>{k}</h3>
        {v.map(([n,p])=><div className="sk" key={n}><div><span>{n}</span><span>{p}%</span></div><div className="bar"><i data-w={p}/></div></div>)}
        {k.startsWith('Data')&&<div className="chips">{tools.map(t=><span key={t}>{t}</span>)}</div>}</div></div>)}</div></section>

    <section id="projects"><h2 className="rv grad">Projects</h2>
      <div className="fl rv">{filters.map(([k,l])=><button key={k} className={f===k?'on':''} onClick={()=>setF(k)}>{l}</button>)}</div>
      <div className="pg">{projects.map(p=><div className="rv f" key={p.id} style={{display:f==='all'||p.filters.includes(f)?undefined:'none'}}>
        <div className="glass tilt pc"><div className="pi" style={{background:p.bg}}>{p.icon}</div>
        <div className="pb"><h3>{p.title}</h3><small>{p.meta}</small><p>{p.description}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div></div></div>)}</div></section>

    <section id="education"><h2 className="rv grad">Education</h2>
      <div className="tl">{education.map(e=><div className="ti rv l" key={e.title}><div className="glass"><small>{e.date}</small><h3>{e.title}</h3><div>{e.place}</div>{e.extra&&<p>{e.extra}</p>}</div></div>)}</div></section>

    <section id="contact"><h2 className="rv grad">Contact</h2>
      <div className="cg"><div className="glass rv l"><form onSubmit={send}>
        <label>Name<input required autoComplete="name" value={form.name} onChange={set('name')}/></label>
        <label>Email<input type="email" required autoComplete="email" value={form.email} onChange={set('email')}/></label>
        <label>Message<textarea rows="5" required value={form.message} onChange={set('message')}/></label>
        <button className="btn p" type="submit">Send</button><p id="st" role="status">{status}</p></form></div>
        <div className="glass ci rv" style={{padding:26}}>
          <a href={`mailto:${links.email}`}><small>Email</small>{links.email}</a>
          <a href={`https://${links.github}`} target="_blank" rel="noopener"><small>GitHub</small>{links.github}</a>
          <a href={`https://${links.linkedin}`} target="_blank" rel="noopener"><small>LinkedIn</small>{links.linkedin}</a></div></div></section>

    <footer>© 2026 Anuja Iduranga - Built with passion</footer>
    <div className="fab"><a href={`mailto:${links.email}`} aria-label="Email me">✉</a><a href={links.whatsapp} target="_blank" rel="noopener" aria-label="WhatsApp">💬</a></div>
  </>)
}
