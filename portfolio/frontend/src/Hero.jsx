import {useEffect,useRef,useState} from 'react'
import * as THREE from 'three'
import {links} from './data.js'

const PH=['Undergraduate | Aspiring Software Engineer','Building with React, Spring Boot and Python']
function Typing(){
  const [t,setT]=useState('')
  useEffect(()=>{let pi=0,ci=0,del=false,id
    const tp=()=>{const p=PH[pi];ci+=del?-1:1;setT(p.slice(0,ci));let d=del?35:70
      if(!del&&ci===p.length){del=true;d=2200}else if(del&&ci===0){del=false;pi=(pi+1)%PH.length;d=400}
      id=setTimeout(tp,d)}
    tp();return()=>clearTimeout(id)},[])
  return <div className="t">{t}<span className="cur"/></div>
}

export default function Hero(){
  const cv=useRef(),hero=useRef(),av=useRef()
  useEffect(()=>{
    let rd;try{rd=new THREE.WebGLRenderer({canvas:cv.current,alpha:true,antialias:true})}catch{return}
    const h=hero.current,sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(55,1,.1,100);cam.position.z=8
    const cols=[0x8b5cf6,0x3b82f6,0x22d3ee]
    const G=[new THREE.IcosahedronGeometry(1.1),new THREE.TorusKnotGeometry(.7,.22,80,12),new THREE.OctahedronGeometry(.9),new THREE.TorusGeometry(.8,.25,12,40),new THREE.BoxGeometry(1.2,1.2,1.2),new THREE.TetrahedronGeometry(.9)]
    const P=[[-5,2.5,-1],[4.5,2.8,-2],[-3.5,-2.8,0],[5.5,-2,-1],[0,3.8,-4],[-6.5,-.2,-3]]
    const M=G.map((g,i)=>{const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:cols[i%3],wireframe:true,transparent:true,opacity:.7}));m.position.set(...P[i]);sc.add(m);return m})
    const pa=new Float32Array(2100).map(()=>(Math.random()-.5)*22),pg=new THREE.BufferGeometry()
    pg.setAttribute('position',new THREE.BufferAttribute(pa,3))
    const pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0x22d3ee,size:.04,transparent:true,opacity:.8}));sc.add(pts)
    const rs=()=>{rd.setPixelRatio(Math.min(devicePixelRatio,2));rd.setSize(h.clientWidth,h.clientHeight,false);cam.aspect=h.clientWidth/h.clientHeight;cam.updateProjectionMatrix()}
    rs();addEventListener('resize',rs)
    let mx=0,my=0,vis=true,raf
    const mm=e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(av.current)av.current.style.transform=`rotateY(${mx*10}deg) rotateX(${-my*8}deg)`}
    addEventListener('mousemove',mm)
    const io=new IntersectionObserver(e=>{vis=e[0].isIntersecting});io.observe(h)
    const still=matchMedia('(prefers-reduced-motion:reduce)').matches
    const f=t=>{raf=requestAnimationFrame(f);if(!vis)return;t*=.001
      if(!still){M.forEach((m,i)=>{m.rotation.x=t*.3+i;m.rotation.y=t*.4;m.position.y=P[i][1]+Math.sin(t+i)*.4});pts.rotation.y=t*.03}
      cam.position.x+=(mx*2-cam.position.x)*.05;cam.position.y+=(-my*1.4-cam.position.y)*.05;cam.lookAt(0,0,0);rd.render(sc,cam)}
    f(0)
    return()=>{cancelAnimationFrame(raf);removeEventListener('resize',rs);removeEventListener('mousemove',mm);io.disconnect();rd.dispose()}
  },[])
  return(
  <section id="hero" ref={hero}><canvas id="bg" ref={cv} aria-hidden="true"/>
    <div className="hw"><div>
      <Typing/>
      <h1><span className="w grad" style={{'--d':'.2s'}}>ANUJA</span> <span className="w grad" style={{'--d':'.5s'}}>IDURANGA</span></h1>
      <p>I am a hardworking and motivated university student aspiring to become a software engineer. I have strong typing, teamwork, and communication skills, and I enjoy learning new things while helping others.</p>
      <div className="cta"><a className="btn p" href="#projects">View My Projects</a><a className="btn" href={`mailto:${links.email}?subject=CV%20request`}>Download CV</a><a className="btn" href="#contact">Contact Me</a></div>
      <div className="soc"><a href={`https://${links.github}`} target="_blank" rel="noopener">{links.github}</a><a href={`https://${links.linkedin}`} target="_blank" rel="noopener">{links.linkedin}</a><a href={`mailto:${links.email}`}>{links.email}</a></div>
    </div>
    <div className="av" ref={av} aria-hidden="true">
      <svg viewBox="0 0 300 340" fill="none"><defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8b5cf6"/><stop offset=".5" stopColor="#3b82f6"/><stop offset="1" stopColor="#22d3ee"/></linearGradient></defs>
        <circle cx="150" cy="95" r="52" fill="url(#gg)"/><path d="M100 80c6-34 94-34 100 0-20-14-80-14-100 0z" fill="#1b1750"/>
        <path d="M60 250c0-60 40-95 90-95s90 35 90 95z" fill="url(#gg)" opacity=".9"/>
        <rect x="55" y="230" width="190" height="14" rx="6" fill="#1b1750" stroke="#22d3ee"/><path d="M80 230l15-65h110l15 65z" fill="#0e0c2b" stroke="#22d3ee" strokeWidth="2"/>
        <path d="M120 190l-14 12 14 12M180 190l14 12-14 12M162 186l-24 32" stroke="#22d3ee" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg>
      <div className="ic glass" style={{color:'#61dafb'}}>⚛ React</div><div className="ic glass" style={{color:'#f89820'}}>☕ Java</div><div className="ic glass" style={{color:'#ffd43b'}}>🐍 Python</div><div className="ic glass" style={{color:'#f7df1e'}}>JS JavaScript</div>
    </div></div></section>)
}
