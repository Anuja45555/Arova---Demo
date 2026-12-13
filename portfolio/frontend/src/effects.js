// Cursor glow, sparkle trail, card tilt, magnetic buttons, ripples, scroll progress.
export function initEffects(){
  const $=s=>document.querySelector(s)
  const fine=matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches
  let cx=innerWidth/2,cy=innerHeight/2,rx=cx,ry=cy,gx=cx,gy=cy,lt=0,tiltEl=null,btnEl=null,raf=0
  const el=e=>e.target.closest?e.target:e.target.parentElement
  const move=e=>{
    const t=el(e)
    const tilt=t&&t.closest('.tilt'),btn=t&&t.closest('.btn')
    if(tiltEl&&tiltEl!==tilt)tiltEl.style.transform=''
    if(btnEl&&btnEl!==btn)btnEl.style.transform=''
    tiltEl=tilt;btnEl=btn
    if(tilt){const r=tilt.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5
      tilt.style.transform=`perspective(800px) rotateY(${x*14}deg) rotateX(${-y*14}deg) translateZ(6px)`
      tilt.style.setProperty('--x',e.clientX-r.left+'px');tilt.style.setProperty('--y',e.clientY-r.top+'px')}
    if(btn){const r=btn.getBoundingClientRect();btn.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.3}px)`}
    if(!fine)return
    cx=e.clientX;cy=e.clientY;$('#cd').style.transform=`translate(${cx}px,${cy}px)`
    const now=performance.now()
    if(now-lt>45){lt=now;const s=document.createElement('i');s.className='sp';s.style.left=cx+'px';s.style.top=cy+'px'
      s.style.setProperty('--dx',(Math.random()-.5)*40+'px');s.style.setProperty('--dy',(Math.random()-.5)*40+20+'px')
      document.body.appendChild(s);setTimeout(()=>s.remove(),800)}
    $('#cr').classList.toggle('h',!!(t&&t.closest('a,button,input,textarea,.glass')))
  }
  const click=e=>{const b=el(e)?.closest('.btn');if(!b)return
    const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height),s=document.createElement('span');s.className='rp'
    s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`
    b.appendChild(s);setTimeout(()=>s.remove(),600)}
  const scroll=()=>{$('#pr').style.width=scrollY/(document.documentElement.scrollHeight-innerHeight)*100+'%'
    let c='';document.querySelectorAll('section[id]').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)c=s.id})
    document.querySelectorAll('#nl a').forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+c))}
  const loop=()=>{raf=requestAnimationFrame(loop);rx+=(cx-rx)*.18;ry+=(cy-ry)*.18;gx+=(cx-gx)*.07;gy+=(cy-gy)*.07
    $('#cr').style.transform=`translate(${rx}px,${ry}px)`;$('#cg').style.transform=`translate(${gx}px,${gy}px)`}
  addEventListener('mousemove',move);addEventListener('click',click);addEventListener('scroll',scroll,{passive:true})
  if(fine)loop()
  return()=>{removeEventListener('mousemove',move);removeEventListener('click',click);removeEventListener('scroll',scroll);cancelAnimationFrame(raf)}
}
