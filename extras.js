import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

/* Added on top of the original portfolio: identity bubbles + moving 3D robots.
   The page can be replaced by the live editor content (content.js), so wait until that has run. */
await new Promise(res=>{const t0=performance.now();(function chk(){if(document.querySelector('script[src^="script.js"]')||performance.now()-t0>6000)res();else setTimeout(chk,60)})()});
const IC={"bolt": "<path d=\"M13 2 4 14h7l-1 8 9-12h-7z\"/>", "code": "<path d=\"m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14\"/>", "paw": "<circle cx=\"12\" cy=\"15\" r=\"4\"/><circle cx=\"6\" cy=\"9\" r=\"1.8\"/><circle cx=\"10\" cy=\"6\" r=\"1.8\"/><circle cx=\"14\" cy=\"6\" r=\"1.8\"/><circle cx=\"18\" cy=\"9\" r=\"1.8\"/>", "key": "<circle cx=\"8\" cy=\"15\" r=\"4\"/><path d=\"m11 12 9-9M17 6l3 3M14 9l2 2\"/>", "check": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m8 12 3 3 5-6\"/>", "sat": "<path d=\"m13 7 4 4-6 6-4-4z\"/><path d=\"m7 13-4 4M17 11l4-4M4 20a4 4 0 0 0 4-4M9 4l2 2M18 13l2 2\"/>", "wave": "<path d=\"M12 3v18M7 6v4a5 5 0 0 0 10 0V6\"/><path d=\"M3 20c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0\"/>", "rover": "<rect x=\"5\" y=\"7\" width=\"12\" height=\"6\" rx=\"1.5\"/><path d=\"M17 9h3l1 4\"/><circle cx=\"6\" cy=\"17\" r=\"2\"/><circle cx=\"12\" cy=\"17\" r=\"2\"/><circle cx=\"18\" cy=\"17\" r=\"2\"/><path d=\"M9 7V4h4\"/>"};
const ITEMS=[["k7", "bolt", "#ffd23f", "Built", "Xeno firmware", 0, 18], ["k8", "code", "#5aa9ff", "Also", "Front-end dev", 0, -16], ["k1", "paw", "#00e6ab", "Founder", "Xenopeats", 1, 26], ["k2", "key", "#00d4ef", "Founder", "KeyDify", 1, -30], ["k3", "check", "#b98cff", "Founder", "UltraHabit", 1, 34], ["k6", "sat", "#ff9f5a", "Member", "UIU CanSat", 1, -24], ["k5", "wave", "#2fd3ff", "Research", "TritonZ", 1, 30], ["k4", "rover", "#ff7a6b", "Former · Mech. designer", "UIU Mars Rover", 0, -20]];
(function bubbles(){const hero=document.querySelector('#introduction');if(!hero||hero.querySelector('.id-bubbles'))return;
 const box=document.createElement('div');box.className='id-bubbles';box.setAttribute('aria-hidden','true');
 box.innerHTML=ITEMS.map(([k,ic,hue,lab,name,live,d])=>`<div class="id-chip ${k}${lab.startsWith('Former')?' ex':''}" data-d="${d}" style="--hue:${hue}"><span class="ci"><em class="ico"><svg viewBox="0 0 24 24">${IC[ic]}</svg></em><span class="tx"><small${lab.startsWith('Former')?' data-m="Ex · Mech. designer"':''}>${lab}</small><b>${name}</b></span>${live?'<i class="live"></i>':''}</span></div>`).join('');hero.appendChild(box);
 const mq=matchMedia('(max-width:1279px)'),mqp=matchMedia('(max-width:760px)'),hv=hero.querySelector('.hero-visual'),place=()=>{const t=mq.matches&&hv?hv:hero;if(box.parentNode!==t)t.appendChild(box);box.classList.toggle('orbit-mode',mqp.matches&&!!hv);if(!mqp.matches)[...box.children].forEach(c=>{c.style.left=c.style.top='';c.style.transform='';c.style.zIndex='';c.classList.remove('open');c.querySelector('.ci').style.scale='';c.style.opacity=''})};place();mq.addEventListener('change',place);mqp.addEventListener('change',place);
 const show=()=>box.classList.add('on');if(document.documentElement.classList.contains('lit'))show();else{addEventListener('portfolio-lit',show,{once:true});setTimeout(show,12500)}
 // phones: bubbles orbit around the photo on two rings, passing behind it
 const RMO=matchMedia('(prefers-reduced-motion: reduce)').matches;
 // Orbit on phones: GPU transforms only; layout is read on resize, never per frame.
 let G=null;const geo=()=>{if(!hv)return;const r=hv.getBoundingClientRect();G={W:hv.clientWidth,H:hv.clientHeight,vw:document.documentElement.clientWidth,hvL:r.left,ow:new Map()}};
 addEventListener('resize',()=>{G=null});setInterval(()=>{G=null},2000);
 const openW=c=>{if(!G.ow.has(c)){const tx=c.querySelector('.tx');G.ow.set(c,(tx?tx.scrollWidth:90)+51)}return G.ow.get(c)};
 (function orbit(now){requestAnimationFrame(orbit);if(!box.classList.contains('orbit-mode')||!hv)return;if(!G)geo();const {W,H,vw,hvL}=G,t=RMO?1.2:now/1000,on=box.classList.contains('on');
  [...box.children].forEach((c,i)=>{const ring=i%2,j=i>>1,dir=ring?-1:1,th=dir*t*.32+j*Math.PI/2+ring*.8,rx=W/2-16,ry=ring?16:20,cy=H*(ring?.76:.5),sn=Math.sin(th);
   let x=W/2+rx*Math.cos(th);const y=cy+ry*sn,k=(sn+1)/2,open=sn>.72;
   if(open){const hw=openW(c)/2;x=Math.max(hw+2,Math.min(x,vw-hvL-hw-6))}
   if(c.classList.contains('open')!==open)c.classList.toggle('open',open);
   const z=String(open?7:(sn>0?5:0));if(c.style.zIndex!==z)c.style.zIndex=z;
   c.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;c.querySelector('.ci').style.scale=open?'1':(.7+.3*k).toFixed(3);c.style.opacity=on?(open?1:.45+.5*k).toFixed(3):''});})(0);
 const chips=[...box.children];let tx=0,ty=0,cx=0,cy=0;addEventListener('mousemove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
 let pl=performance.now();(function par(now){now=now||performance.now();const f=Math.min(4,(now-pl)/16.667);pl=now;const k=1-Math.pow(.94,f);cx+=(tx-cx)*k;cy+=(ty-cy)*k;if(!box.classList.contains('orbit-mode'))chips.forEach(c=>{const d=+c.dataset.d;c.style.transform=`translate(${cx*d}px,${cy*d}px)`});;requestAnimationFrame(par)})()})();
(function dotName(){const sig=document.querySelector('.signature');if(!sig||sig.querySelector('.fx-word'))return;
 const G={F:['11111','10000','10000','11110','10000','10000','10000'],A:['01110','10001','10001','11111','10001','10001','10001'],R:['11110','10001','10001','11110','10100','10010','10001'],D:['11110','10001','10001','10001','10001','10001','11110'],I:['11111','00100','00100','00100','00100','00100','11111'],N:['10001','10001','11001','10101','10011','10001','10001']};
 const word=(sig.textContent.trim()||'Fardin').toUpperCase();if([...word].some(ch=>!G[ch]))return;
 const NS='http://www.w3.org/2000/svg',ON='#edf1f3',HOT='#9fd0ff',OFF='rgba(237,241,243,0.06)',RED='#ff3d6e';
 const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const svg=document.createElementNS(NS,'svg');svg.setAttribute('class','fx-word');svg.setAttribute('aria-hidden','true');svg.setAttribute('shape-rendering','crispEdges');
 const cells=[];let x0=0;
 [...word].forEach((ch,li)=>{G[ch].forEach((row,y)=>[...row].forEach((b,x)=>{const r=document.createElementNS(NS,'rect');r.setAttribute('x',x0+x+.04);r.setAttribute('y',y+.04);r.setAttribute('width',.92);r.setAttribute('height',.92);r.setAttribute('rx',.08);const lit=b==='1';r.setAttribute('fill',lit&&RM?ON:OFF);svg.appendChild(r);cells.push({r,x:x0+x,y,lit,li})}));x0+=6});
 const W=x0-1;svg.setAttribute('viewBox',`-0.2 -0.2 ${W+2} 7.4`);
 svg.insertAdjacentHTML('beforeend',`<defs><filter id="fxBeamGlow" x="-200%" y="-20%" width="500%" height="140%"><feGaussianBlur stdDeviation="0.35"/></filter></defs><g class="fx-beam" opacity="0"><rect x="-0.25" y="-0.6" width="0.5" height="8.2" fill="${HOT}" opacity="0.5" filter="url(#fxBeamGlow)"/><rect x="-0.05" y="-0.6" width="0.1" height="8.2" fill="#fff"/></g><rect class="fx-cursor" x="${W+0.6}" y="6.04" width="0.92" height="0.92" rx="0.08" fill="#00e6ab" opacity="0"/>`);
 sig.innerHTML=`<span class="sr-only">${word[0]+word.slice(1).toLowerCase()}</span>`;sig.appendChild(svg);sig.classList.add('dm-on');
 if(RM)return;
 const beam=svg.querySelector('.fx-beam'),cursor=svg.querySelector('.fx-cursor'),lit=cells.filter(c=>c.lit),wait=ms=>new Promise(r=>setTimeout(r,ms)),N=word.length;
 async function boot(){for(let y=0;y<7;y++){for(const c of lit.filter(c=>c.y===y).sort((a,b)=>a.x-b.x)){c.r.setAttribute('fill',HOT);setTimeout(()=>c.r.setAttribute('fill',ON),140)}await wait(85)}}
 async function scan(){beam.setAttribute('opacity','1');for(let x=-1;x<=W+1;x++){beam.setAttribute('transform',`translate(${x+.5} 0)`);for(const c of lit)if(c.x===x){c.r.setAttribute('fill',HOT);setTimeout(()=>c.r.setAttribute('fill',ON),220)}await wait(42)}beam.setAttribute('opacity','0')}
 async function reboot(){const li=Math.floor(Math.random()*N),mine=lit.filter(c=>c.li===li);for(const c of mine)c.r.setAttribute('fill',OFF);await wait(260);for(let y=0;y<7;y++){for(const c of mine)if(c.y===y)c.r.setAttribute('fill',y%2?ON:HOT);await wait(55)}for(const c of mine)c.r.setAttribute('fill',ON)}
 async function glitch(strong){const frames=strong?7:4;for(let f=0;f<frames;f++){const rows=new Set(),n=1+Math.floor(Math.random()*(strong?3:2));while(rows.size<n)rows.add(Math.floor(Math.random()*7));for(const c of lit){if(rows.has(c.y)){const dx=(Math.random()<.5?-1:1)*(.3+Math.random()*(strong?1.4:.8));c.r.setAttribute('transform',`translate(${dx.toFixed(2)} 0)`);c.r.setAttribute('fill',dx>0?RED:HOT)}else{c.r.removeAttribute('transform');c.r.setAttribute('fill',Math.random()<(strong?.08:.04)?OFF:ON)}}await wait(40+Math.random()*50)}for(const c of lit){c.r.removeAttribute('transform');c.r.setAttribute('fill',ON)}}
 let busy=false;
 const run=async()=>{
  let blink=true;setInterval(()=>{cursor.setAttribute('opacity',blink?'1':'0');blink=!blink},530);
  setInterval(()=>{if(document.hidden||busy||Math.random()<.5)return;const few=lit.filter(()=>Math.random()<.05);few.forEach(c=>c.r.setAttribute('fill',Math.random()<.5?OFF:HOT));setTimeout(()=>few.forEach(c=>c.r.getAttribute('transform')||c.r.setAttribute('fill',ON)),70)},400);
  busy=true;await wait(200);await boot();await glitch(true);busy=false;await wait(700);
  sig.addEventListener('pointerenter',async()=>{if(busy)return;busy=true;await glitch(true);await scan();busy=false});
  while(true){if(document.hidden||scrollY>innerHeight||busy){await wait(800);continue}
   busy=true;await glitch(true);busy=false;await wait(900+Math.random()*900);
   busy=true;await scan();busy=false;await wait(1200+Math.random()*1000);
   busy=true;await glitch(false);busy=false;await wait(1400+Math.random()*1200);
   if(Math.random()<.6){busy=true;await reboot();await wait(700);await glitch(false);busy=false}
   await wait(1500+Math.random()*1500)}};
 if(document.documentElement.classList.contains('lit-done'))run();else{let done=false;const once=()=>{if(!done){done=true;run()}};addEventListener('portfolio-lit',once,{once:true});setTimeout(once,12500)}
})();
(function travel(){if(document.getElementById('travel'))return;const after=document.getElementById('achievements');if(!after)return;
 const P={bd:[90.41,23.81],th:[100.5,13.75],my:[101.69,3.14]},xy=([lo,la])=>[(lo-86)*19.3,(27.5-la)*20],W=656.2,H=580;
 const [bx,by]=xy(P.bd),[tx,ty]=xy(P.th),[mx,my]=xy(P.my);
 const route=`M${bx},${by} Q${bx+150},${by+40} ${tx},${ty} Q${tx+48},${ty+100} ${mx},${my}`;
 let star='';for(let i=0;i<28;i++){const r=i%2?0.8:1.9,a=-Math.PI/2+i*Math.PI/14;star+=(10.6+r*Math.cos(a)).toFixed(2)+','+(4+r*Math.sin(a)).toFixed(2)+' '}
 let stripes='';for(let i=0;i<14;i++)stripes+=`<rect y="${i}" width="28" height="1" fill="${i%2?'#fff':'#cc0001'}"/>`;
 const FL={bd:'<svg viewBox="0 0 10 6"><rect width="10" height="6" fill="#006a4e"/><circle cx="4.5" cy="3" r="2" fill="#f42a41"/></svg>',
  th:'<svg viewBox="0 0 9 6"><rect width="9" height="6" fill="#a51931"/><rect y="1" width="9" height="4" fill="#f4f5f8"/><rect y="2" width="9" height="2" fill="#2d2a4a"/></svg>',
  my:`<svg viewBox="0 0 28 14">${stripes}<rect width="14" height="8" fill="#010066"/><circle cx="6" cy="4" r="3.1" fill="#fc0"/><circle cx="6.85" cy="4" r="2.55" fill="#010066"/><polygon points="${star}" fill="#fc0"/></svg>`};
 const C=[['bd','Bangladesh','Home base','BD',6],['th','Thailand','Visited','TH',7],['my','Malaysia','Visited','MY',8]];
 const pin=(k,x,y,lab,side)=>`<g class="tv-pin" data-k="${k}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle class="tv-ring" r="7"/><circle class="tv-dot" r="4.4"/><text x="${side>0?12:-12}" y="4.5" text-anchor="${side>0?'start':'end'}">${lab}</text></g>`;
 const lat=[0,5,10,15,20,25],lon=[90,95,100,105,110,115];
 const sec=document.createElement('section');sec.id='travel';sec.className='section wrap travel';sec.setAttribute('aria-labelledby','travel-title');
 sec.innerHTML=`<div class="section-heading"><div><p class="eyebrow">TRAVEL LOG</p><h2 id="travel-title">Places I’ve <span class="gradient-text">been.</span></h2></div><p>Three countries so far, and counting.</p></div>
 <div class="tv-grid"><figure class="tv-map" aria-label="Map of Bangladesh, Thailand and Malaysia with a route between them"><svg viewBox="-8 -8 ${W+16} ${H+16}" aria-hidden="true"><defs><pattern id="tvdots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="rgba(170,190,215,.1)"/></pattern><linearGradient id="tvroute" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00e9ac"/><stop offset=".55" stop-color="#00bdd4"/><stop offset="1" stop-color="#5aa9ff"/></linearGradient><linearGradient id="tvland" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00e6ab" stop-opacity=".26"/><stop offset="1" stop-color="#00bdd4" stop-opacity=".14"/></linearGradient><clipPath id="tvclip"><rect x="-8" y="-8" width="${W+16}" height="${H+16}" rx="18"/></clipPath></defs>
  <g clip-path="url(#tvclip)"><rect x="-8" y="-8" width="${W+16}" height="${H+16}" fill="url(#tvdots)"/>
  ${lat.map(la=>`<g class="tv-grat"><line x1="-8" x2="${W+8}" y1="${(27.5-la)*20}" y2="${(27.5-la)*20}"/><text x="${W-2}" y="${(27.5-la)*20-5}" text-anchor="end">${la}°${la?'N':''}</text></g>`).join('')}
  ${lon.map(lo=>`<g class="tv-grat"><line y1="-8" y2="${H+8}" x1="${(lo-86)*19.3}" x2="${(lo-86)*19.3}"/><text x="${(lo-86)*19.3+5}" y="${H-6}">${lo}°E</text></g>`).join('')}
  <g class="tv-land"></g>
  <path class="tv-route-bg" d="${route}"/><path class="tv-route" d="${route}" pathLength="1"/>
  <g class="tv-plane"><path d="M8 0 L-5 -5 L-2 0 L-5 5 Z" fill="#eaf6ff"/><animateMotion dur="7s" repeatCount="indefinite" rotate="auto" path="${route}"/></g>
  ${pin('bd',bx,by,'Bangladesh',1)}${pin('th',tx,ty,'Thailand',-1)}${pin('my',mx,my,'Malaysia',-1)}</g>
 </svg></figure>
 <div class="tv-cards">${C.map(([k,n,tag,code,tz],i)=>`<article class="tv-card" data-k="${k}" data-tz="${tz}"><span class="tv-flag">${FL[k]}</span><div class="tv-tx"><small>${String(i+1).padStart(2,'0')} · ${code}${i===0?' · home':''}</small><h3>${n}</h3><p><span class="tv-tag${i===0?' home':''}">${tag}</span><span class="tv-time" aria-label="Local time"></span></p></div></article>`).join('')}
  <p class="tv-note">${C.length} countries · ${C.length} time zones</p></div></div>`;
 after.after(sec);
 const land=sec.querySelector('.tv-land');
 fetch('assets/travel-shapes.json?v=1').then(r=>r.ok?r.json():null).then(g=>{if(!g)return;land.innerHTML=`<path class="tv-ctx" d="${g.ctx}"/>`+Object.entries(g.hl).map(([k,d])=>`<path class="tv-cty" data-k="${k}" d="${d}"/>`).join('');land.querySelectorAll('[data-k]').forEach(bind)}).catch(()=>{});
 const tick=()=>{const now=Date.now();sec.querySelectorAll('.tv-card').forEach(c=>{const d=new Date(now+(+c.dataset.tz)*3600e3);c.querySelector('.tv-time').textContent=d.toISOString().slice(11,16)+' local'})};tick();setInterval(tick,15000);
 const hl=k=>{sec.querySelectorAll('[data-k]').forEach(e=>e.classList.toggle('hl',e.dataset.k===k))};
 const bind=e=>{e.addEventListener('pointerenter',()=>hl(e.dataset.k));e.addEventListener('pointerleave',()=>hl(null))};
 sec.querySelectorAll('[data-k]').forEach(bind);
})();
(function hdrScroll(){const f=()=>document.documentElement.classList.toggle('scrolled',scrollY>24);addEventListener('scroll',f,{passive:true});f()})();
(function navIcons(){const I={introduction:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',projects:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',experience:'<rect x="3" y="7.5" width="18" height="12" rx="2"/><path d="M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2M3 13h18"/>',achievements:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4"/>',contact:'<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>'};
 document.querySelectorAll('.main-nav a').forEach(l=>{if(l.querySelector('.nav-ico'))return;const k=(l.hash||'').slice(1),svg=I[k];if(!svg)return;const t=l.textContent.trim();l.setAttribute('aria-label',t);l.title=t;
  l.innerHTML=`<svg class="nav-ico" viewBox="0 0 24 24" aria-hidden="true">${svg}</svg><span class="nav-txt">${t}</span>`})})();
(function band(){const hero=document.querySelector('#introduction');if(!hero||document.querySelector('.mq-wrap'))return;
 const w=['Robotics','Firmware','Web apps','3D design','Brands','Film'];const wrap=document.createElement('div');wrap.className='mq-wrap';wrap.setAttribute('aria-hidden','true');
 const w2=['Xenopeats','KeyDify','UltraHabit','TritonZ','UIU Mars Rover','UIU CanSat'];wrap.innerHTML=`<div class="mq alt"><div>${[...w2,...w2].map(x=>`<span>${x}</span>`).join('')}</div></div><div class="mq"><div>${[...w,...w].map(x=>`<span>${x}</span>`).join('')}</div></div>`;hero.after(wrap)})();
(function upgrade(){if(document.querySelector('.ambient'))return;const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const amb=document.createElement('div');amb.className='ambient';amb.setAttribute('aria-hidden','true');amb.innerHTML='<i></i><i></i><i></i><b></b>';document.body.prepend(amb);
 addEventListener('mousemove',e=>{amb.style.setProperty('--mx',e.clientX+'px');amb.style.setProperty('--my',e.clientY+'px')},{passive:true});
 const bar=document.createElement('div');bar.className='scroll-prog';document.body.appendChild(bar);
 const prog=()=>{const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?scrollY/h:0})`};addEventListener('scroll',prog,{passive:true});prog();
 // reveal on scroll (hero is already visible, so start below it)
 const groups=[['.section-heading',0],['.about>div',.12],['.skills-grid li',.04],['.gallery-heading',0],['.project-card',.07],['.experience-card',.08],['.milestones article',.12],['.tv-map',0],['.tv-card',.12],['.contact-grid>div',.12],['.footer',0]];
 let pend=[];const show=el=>{el.classList.add('in');if(el.matches('.milestones article'))count(el)};
 const check=()=>{const lim=innerHeight*.94;pend=pend.filter(el=>{const r=el.getBoundingClientRect();if(r.top<lim){show(el);return false}return true})};
 const io={observe:el=>pend.push(el)};addEventListener('scroll',check,{passive:true});addEventListener('resize',check);setInterval(check,500);setTimeout(check,50);
 if(!RM)groups.forEach(([sel,st])=>{const els=[...document.querySelectorAll(sel)];els.forEach((el,i)=>{if(el.closest('#introduction'))return;el.classList.add('up');el.style.setProperty('--d',Math.min(i,8)*st+'s');io.observe(el)})});
 else document.querySelectorAll('.milestones article').forEach(a=>a.classList.add('in'));
 // count-up for numeric milestones
 function count(art){const n=art.querySelector('.milestone-number:not(.word)');if(!n||RM)return;const t=[...n.childNodes].find(x=>x.nodeType===3&&/\d/.test(x.textContent));if(!t)return;const end=parseInt(t.textContent,10),t0=performance.now();
  (function f(now){const k=Math.min(1,(now-t0)/1400),e=1-Math.pow(1-k,3);t.textContent=Math.round(end*e);if(k<1)requestAnimationFrame(f)})(t0);setTimeout(()=>t.textContent=end,1700)}
 // project cards: 3D tilt + glare following the mouse
 if(!RM&&matchMedia('(hover:hover)').matches)document.querySelectorAll('.project-card').forEach(c=>{
  c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--ry',(x-.5)*9+'deg');c.style.setProperty('--rx',(.5-y)*7+'deg');c.style.setProperty('--gx',x*100+'%');c.style.setProperty('--gy',y*100+'%')});
  c.addEventListener('mouseleave',()=>{c.style.setProperty('--ry','0deg');c.style.setProperty('--rx','0deg')})});
 // magnetic buttons
 if(!RM&&matchMedia('(hover:hover)').matches)document.querySelectorAll('.hero-actions .button').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.3-3}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')});
})();
(function eye(){if(document.querySelector('.hero-net'))return;const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
 const hero=document.querySelector('#introduction'),hv=document.querySelector('.hero-visual');
 if(hv){const o=document.createElement('div');o.className='orbit';o.setAttribute('aria-hidden','true');o.innerHTML='<i></i><i></i><i></i>';hv.prepend(o)}
 // headings that are already on screen get the sweep too
 document.querySelectorAll('.section-heading h2,.about h2').forEach(h=>{const io=new IntersectionObserver(e=>{if(e[0].isIntersecting){h.classList.add('swept');io.disconnect()}});io.observe(h);
  const chk=()=>{const r=h.getBoundingClientRect();if(r.top<innerHeight*.9){h.classList.add('swept');removeEventListener('scroll',chk)}};addEventListener('scroll',chk,{passive:true});setTimeout(chk,300)});
 // constellation particles in the hero
 if(hero&&!RM){const c=document.createElement('canvas');c.className='hero-net';c.setAttribute('aria-hidden','true');hero.prepend(c);const g=c.getContext('2d');let W,H,dpr,pts=[],mx=-1e4,my=-1e4,vis=true;
  const size=()=>{dpr=Math.min(devicePixelRatio,2);W=hero.clientWidth;H=hero.clientHeight;c.width=W*dpr;c.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0);const n=Math.round(Math.min(90,W*H/14000));pts=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.6+.6}))};
  size();addEventListener('resize',size);hero.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top},{passive:true});hero.addEventListener('mouseleave',()=>{mx=my=-1e4});
  new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(hero);
  let nl=performance.now();(function draw(now){requestAnimationFrame(draw);now=now||performance.now();const f=Math.min(4,(now-nl)/16.667);nl=now;if(!vis)return;g.clearRect(0,0,W,H);const dec=Math.pow(.985,f);
   for(const p of pts){const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<140&&d>0){p.vx+=dx/d*.06*f;p.vy+=dy/d*.06*f}p.vx*=dec;p.vy*=dec;if(Math.hypot(p.vx,p.vy)<.12){p.vx+=(Math.random()-.5)*.05*f;p.vy+=(Math.random()-.5)*.05*f}
    p.x+=p.vx*f;p.y+=p.vy*f;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}
   for(let i=0;i<pts.length;i++){const a=pts[i];for(let j=i+1;j<pts.length;j++){const b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<120){g.strokeStyle=`rgba(0,212,239,${(1-d/120)*.22})`;g.lineWidth=1;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}}
    const dm=Math.hypot(a.x-mx,a.y-my);if(dm<180){g.strokeStyle=`rgba(0,233,172,${(1-dm/180)*.45})`;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(mx,my);g.stroke()}
    g.fillStyle='rgba(120,240,255,.75)';g.beginPath();g.arc(a.x,a.y,a.r,0,7);g.fill()}})()}
 // cursor ring + dot
 if(fine&&!RM){const ring=document.createElement('div'),dot=document.createElement('div');ring.className='cur-ring';dot.className='cur-dot';document.body.append(ring,dot);
  let x=0,y=0,rx=0,ry=0;addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;dot.style.transform=`translate(${x}px,${y}px)`;ring.classList.add('on');dot.classList.add('on');
   ring.classList.toggle('big',!!e.target.closest('a,button,.project-card,.experience-card')||document.body.classList.contains('onbot'))},{passive:true});
  document.addEventListener('mouseleave',()=>{ring.classList.remove('on');dot.classList.remove('on')});
  let cl=performance.now();(function f(now){now=now||performance.now();const k=1-Math.pow(.82,Math.min(4,(now-cl)/16.667));cl=now;rx+=(x-rx)*k;ry+=(y-ry)*k;ring.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(f)})()}
})();
const flyCanvas=document.createElement('canvas');flyCanvas.id='fly';flyCanvas.setAttribute('aria-hidden','true');document.body.appendChild(flyCanvas);
const V3=THREE.Vector3,UP=new V3(0,1,0);
const dl=new DRACOLoader();dl.setDecoderPath('assets/draco/');
const gl=new GLTFLoader();gl.setDRACOLoader(dl);
const cv=document.getElementById('fly'),small=innerWidth<700;
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:'high-performance'});R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.15;
const S=new THREE.Scene();S.environment=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;
S.add(new THREE.HemisphereLight(0xffffff,0x334,1.1));const key=new THREE.DirectionalLight(0xffffff,2);key.position.set(3,5,6);S.add(key);
const C=new THREE.PerspectiveCamera(30,innerWidth/innerHeight,.1,100);C.position.z=14;
// The canvas keeps the tallest screen height (100vh), so a phone's address bar sliding away never resizes it.
// CW/CH = canvas size, VB = bottom edge of what is really visible right now (eased while the bar moves).
let CW=0,CH=0,VB=innerHeight;
function size(){const w=innerWidth,h=cv.clientHeight||innerHeight;if(w===CW&&h===CH)return;CW=w;CH=h;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()}size();addEventListener('resize',size);
const H=()=>Math.tan(C.fov*Math.PI/360)*C.position.z,W=()=>H()*C.aspect,LIFT=small?.5:.35,GROUND=()=>pyToWorld(VB)+LIFT;
const pyToWorld=py=>H()-(py/CH)*2*H(),pxToWorld=px=>(px/innerWidth*2-1)*W();
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
let T=0,DT=0.016,SV=0;const mouse=new V3(99,99,0);
addEventListener('mousemove',e=>mouse.set(pxToWorld(e.clientX),pyToWorld(e.clientY),0));
function* wait(s){let t=0;while(t<s){t+=DT;yield}}

/* ---------- particles ---------- */
class PS{constructor(n,color,size,grav,drag,add){this.n=n;this.p=new Float32Array(n*3).fill(999);this.v=new Float32Array(n*3);this.l=new Float32Array(n);this.i=0;this.grav=grav;this.drag=drag;
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(this.p,3));this.g=g;
 S.add(new THREE.Points(g,new THREE.PointsMaterial({color,size,transparent:true,opacity:.85,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending})))}
 emit(p,v,spread,life){const k=this.i++%this.n;this.p.set([p.x,p.y,p.z],k*3);this.v.set([v.x+(Math.random()-.5)*spread,v.y+(Math.random()-.5)*spread,v.z+(Math.random()-.5)*spread*.3],k*3);this.l[k]=life*(.6+Math.random()*.6)}
 step(){const gr=GROUND();for(let k=0;k<this.n;k++){if(this.l[k]<=0){this.p[k*3+1]=999;continue}const i=k*3;this.v[i+1]+=this.grav*DT;const d=1-this.drag*DT;this.v[i]*=d;this.v[i+1]*=d;this.v[i+2]*=d;
  this.p[i]+=this.v[i]*DT;this.p[i+1]+=this.v[i+1]*DT;this.p[i+2]+=this.v[i+2]*DT;if(this.grav<0&&this.p[i+1]<gr){this.p[i+1]=gr;this.v[i+1]*=-.3;this.v[i]*=.5}this.l[k]-=DT}this.g.attributes.position.needsUpdate=true}}
const mist=new PS(700,0xdff6ff,.07,-3.2,1.4),bubbles=new PS(300,0xbfefff,.07,1.6,1.2),dust=new PS(300,0xb99a78,.09,-2.4,1.8),sparks=new PS(160,0xffb03a,.09,-9,.6,true);
const PSALL=[mist,bubbles,dust,sparks];

/* ---------- rigid boxes (crates, books) ---------- */
const rigid=[];
function spawnBox(sx,sy,sz,color,p,v,av){const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),new THREE.MeshStandardMaterial({color,roughness:.6,metalness:.1}));m.position.copy(p);S.add(m);const b={m,v:v.clone(),av,hh:Math.max(sx,sy)/2,life:7,rest:0};rigid.push(b);return b}
function stepRigid(){const g=GROUND();for(let i=rigid.length-1;i>=0;i--){const b=rigid[i];b.v.y-=9.8*.75*DT;b.m.position.addScaledVector(b.v,DT);b.m.rotation.z+=b.av*DT;
 if(b.m.position.y-b.hh<g){b.m.position.y=g+b.hh;if(Math.abs(b.v.y)>.6){b.v.y*=-.42;b.av*=.6}else{b.v.y=0;b.av*=Math.pow(.85,DT*60);b.m.rotation.z+=(Math.round(b.m.rotation.z/(Math.PI/2))*Math.PI/2-b.m.rotation.z)*(1-Math.pow(.8,DT*60))}b.v.x*=Math.pow(.82,DT*60)}
 b.life-=DT;if(b.life<1){b.m.material.transparent=true;b.m.material.opacity=Math.max(0,b.life)}if(b.life<=0){S.remove(b.m);rigid.splice(i,1)}}}

/* ---------- model prep: recentre every part, group spinning parts ---------- */
function prepParts(root){root.updateMatrixWorld(true);const seen=new Set();root.traverse(m=>{if(!m.isMesh)return;if(seen.has(m.geometry))m.geometry=m.geometry.clone();seen.add(m.geometry);
 m.geometry.computeBoundingBox();const c=m.geometry.boundingBox.getCenter(new V3());m.geometry.translate(-c.x,-c.y,-c.z);m.geometry.computeBoundingBox();m.position.copy(c.applyMatrix4(m.matrix));m.updateMatrix()})}
function spinGroups(root,anchorRe,partRe,withAnchor,longAxis){const ms=[];root.traverse(o=>o.isMesh&&ms.push(o));
 const anchors=ms.filter(typeof anchorRe==='function'?anchorRe:m=>anchorRe.test(m.name)),parts=partRe?ms.filter(m=>partRe.test(m.name)&&!anchors.includes(m)):[];
 const gs=anchors.map(a=>{const pv=new THREE.Group();pv.position.copy(a.position);a.parent.add(pv);const s=a.geometry.boundingBox.getSize(new V3());
  const ax=longAxis?(s.x>s.y&&s.x>s.z?'x':s.y>s.z?'y':'z'):(s.x<s.y&&s.x<s.z?'x':s.y<s.z?'y':'z');const own=a.parent.name;if(withAnchor){a.position.set(0,0,0);pv.add(a)}return{pv,ax,a,dir:/propeller_ccw/i.test(own)?1:/propeller_cw/i.test(own)?-1:0}});
 parts.forEach(p=>{let best=null,bd=1e9;gs.forEach(g=>{if(g.pv.parent!==p.parent)return;const d=p.position.distanceTo(g.pv.position);if(d<bd){bd=d;best=g}});if(best){p.position.sub(best.pv.position);best.pv.add(p)}});
 return gs}
const SPIN={drone2:[m=>/propeller/i.test(m.parent.name),null,true],sixrov:[/thruster_shroud/i,/rotor_blade|spinner/i,false],rov:[/thruster_duct/i,/impeller/i,false],rover:[/orange_tire/i,/chevron|turbine_spoke/i,true],redbot:[/rubber_tire/i,/wheel_spoke|tread/i,true],battlebot:[m=>{const q=m.geometry.boundingBox.getSize(new V3()).toArray().sort((a,b)=>a-b);return Math.abs(q[0]-q[1])<q[1]*.06&&q[2]>q[1]*1.8&&q[1]>.07&&!/roller/i.test(m.name)},null,true,true]};
const WEAPON={battlebot:/^roller(?!_mount)/i};
const FB={rov:[/pincer|manipulator|viewport/i,/tether|aft_housing/i],sixrov:[/jaw|gripper|front_collar|manipulator/i,/rear_cap/i]};
const CFG={drone2:{s:.8,alt:1},sprayer:{s:.85},sixrov:{s:.85,alt:1},rov:{s:.8,alt:1},rover:{s:.78,ground:1},redbot:{s:.7,ground:1},battlebot:{s:.6,ground:1,rx:-Math.PI/2},noodle:{s:.62,ground:1,keep:1},bookatm:{s:.75,ground:1}};
const ACT={};
const GONE=new Set();
function mergeParts(root,sg){root.updateMatrixWorld(true);const pvs=new Map(sg.map(g=>[g.pv,[]])),rest=[];root.traverse(o=>{if(!o.isMesh)return;(pvs.get(o.parent)||rest).push(o)});
 const join=(into,list)=>{const inv=into.matrixWorld.clone().invert(),by=new Map();list.forEach(m=>{if(!by.has(m.material))by.set(m.material,[]);by.get(m.material).push(m)});
  by.forEach((ms,mat)=>{if(ms.length<2)return;const gs=ms.map(m=>{const mx=inv.clone().multiply(m.matrixWorld),g=m.geometry.clone().applyMatrix4(mx);if(mx.determinant()<0&&g.index){const ix=g.index.array;for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+2];ix[i+2]=t}}return g});
   const g=mergeGeometries(gs);gs.forEach(x=>x.dispose());if(!g)return;ms.forEach(m=>{m.parent.remove(m);m.geometry.dispose()});into.add(new THREE.Mesh(g,mat))})};
 pvs.forEach((l,pv)=>join(pv,l));join(root,rest)}
function silverBlade(root){root.traverse(o=>{if(o.isMesh&&/^roller(?!_?mount)/i.test(o.name)){o.material=o.material.clone();o.material.color.set(0xd9dee5);o.material.metalness=1;o.material.roughness=.22;o.material.envMapIntensity=1.2}})}
function build(name){return new Promise(RES=>gl.load('assets/models/'+name+'.glb?v=5',g=>{const root=g.scene,cfg=CFG[name];prepParts(root);const sg=SPIN[name]?spinGroups(root,...SPIN[name]):[];
 const wg=WEAPON[name]?spinGroups(root,WEAPON[name],null,true,true):[];
 let front=null;if(FB[name]){const bf=new THREE.Box3(),bk=new THREE.Box3();root.traverse(o=>{if(!o.isMesh)return;if(FB[name][0].test(o.name))bf.expandByObject(o);else if(FB[name][1].test(o.name))bk.expandByObject(o)});if(!bf.isEmpty()&&!bk.isEmpty())front=bf.getCenter(new V3()).sub(bk.getCenter(new V3()))}
 let hood=null;root.traverse(o=>{if(/faceted_hood/i.test(o.name))hood=o});
 if(name==='noodle')root.traverse(o=>{if(!o.isMesh)return;const m=o.material,n=m.name;m.envMapIntensity=.6;
  if(n==='fur'){m.color.set(0xd48a1c);m.roughness=.6;m.metalness=0}else if(n==='spot'){m.color.set(0x6b2f14);m.roughness=.55;m.metalness=0}
  else if(n==='screen'){m.color.set(0x050506);m.roughness=.9;m.metalness=0;m.envMapIntensity=0}else if(/^eye/.test(n)){m.color.set(0xffffff);m.emissive.set(0xeaf4ff);m.emissiveIntensity=1.4;m.toneMapped=false}});
 if(name==='battlebot')silverBlade(root);
 if(name==='rover')mergeParts(root,sg);
 if(cfg.rx){root.rotation.x=cfg.rx;root.updateMatrixWorld(true)}
 const bb=new THREE.Box3().setFromObject(root),c=bb.getCenter(new V3()),sz=bb.getSize(new V3());root.position.sub(c);if(cfg.ground)root.position.y+=sz.y/2;
 const fwdX=front?Math.abs(front.x)>=Math.abs(front.z):sz.x>=sz.z;const flip=front?(fwdX?front.x<0:front.z>0):!!cfg.flip;const base=new THREE.Group();base.add(root);if(!cfg.keep){if(!fwdX)base.rotation.y=-Math.PI/2;if(flip)base.rotation.y+=Math.PI}
 const yaw=new THREE.Group();yaw.add(base);const w=new THREE.Group();w.add(yaw);w.scale.setScalar(cfg.s);w.visible=false;S.add(w);
 const len=(fwdX?sz.x:sz.z)*cfg.s,hgt=sz.y*cfg.s;
 ACT[name]={name,w,yaw,base,root,sg,front,cfgS:cfg.s,hood,hoodY:hood&&hood.position.y,fwdX,len,hgt,seed:Math.random()*10,
  spin(rate){sg.forEach((g,i)=>g.pv.rotation[g.ax]+=rate*(g.dir||(cfg.alt&&i%2?-1:1)))},
  weapon(rate){wg.forEach(g=>g.pv.rotation[g.ax]+=rate)},wg,
  face(dir){yaw.rotation.y=dir>0?-.42:Math.PI+.42}};RES()},undefined,()=>{GONE.add(name);RES()}))}
build('rov');
(async()=>{const de=document.documentElement;await new Promise(r=>{if(de.classList.contains('lit'))r();else{addEventListener('portfolio-lit',r,{once:true});setTimeout(r,5000)}});
 for(const n of small?['drone2','rover','sixrov']:['drone2','rover','sixrov','noodle','battlebot','redbot'])await build(n)})();

/* ---------- flight & swim physics ---------- */
const G=6;
function mouseForce(p,acc,r=1.8,k=7){const d=p.clone().sub(mouse);const L=d.length();if(L<r&&L>.01)acc.addScaledVector(d.normalize(),k*(1-L/r))}
function fly(a,b,tgt,{kp=2,kd=2.2,amax=5.5,maxTilt=.6}={}){const acc=tgt.clone().sub(b.p).multiplyScalar(kp).sub(b.v.clone().multiplyScalar(kd));if(acc.length()>amax)acc.setLength(amax);
 acc.x+=Math.sin(T*1.7+a.seed)*.5;acc.y+=Math.sin(T*2.3+a.seed)*.4;mouseForce(b.p,acc);b.v.y-=SV*2.5;
 b.v.addScaledVector(acc,DT);b.p.addScaledVector(b.v,DT);
 const th=acc.clone();th.y+=G;const tilt=clamp(Math.atan2(th.x,th.y),-maxTilt,maxTilt);
 b.tilt=(b.tilt||0)+(-tilt-(b.tilt||0))*.2;a.w.rotation.set(0,0,b.tilt);a.w.position.copy(b.p);a.yaw.rotation.y+=DT*.25;a.spin(DT*(8+th.length()*4));return th.length()}
function swim(a,b,tgt,dir){const acc=tgt.clone().sub(b.p).multiplyScalar(1.1).sub(b.v.clone().multiplyScalar(1.5));if(acc.length()>2.6)acc.setLength(2.6);mouseForce(b.p,acc,1.8,5);
 b.v.y-=SV*1.5;b.v.addScaledVector(acc,DT);b.v.multiplyScalar(1-.9*DT);b.v.y+=Math.sin(T*.8+a.seed)*.15*DT;b.p.addScaledVector(b.v,DT);
 const pitch=clamp(b.v.y*.35,-.45,.45);b.pitch=(b.pitch||0)+(pitch-(b.pitch||0))*.08;a.w.rotation.set(0,0,b.pitch*dir+Math.sin(T*1.3+a.seed)*.03);a.w.position.copy(b.p);
 const power=acc.length();a.spin(DT*(3+power*9));if(power>.4&&Math.random()<power*.35)bubbles.emit(b.p.clone().add(new V3(-dir*a.len*.45,0,0)),new V3(-dir*power*.6,.3,0),.25,2.2)}
function waterBand(){const el=document.getElementById('bhwater');if(!el)return null;const r=el.getBoundingClientRect();if(r.bottom>80&&r.top<innerHeight-80)return{y:pyToWorld(r.top+r.height/2),half:Math.min(1.2,r.height/CH*H()*.7),x0:pxToWorld(r.left),x1:pxToWorld(r.right)};return null}

/* ---------- ground vehicle physics ---------- */
function drive(a,b,xT,{vmax=1.6,amax=1.8,terrain=()=>0,dustOn=true}={}){const d=xT-b.x;const want=clamp(Math.sign(d)*Math.sqrt(2*amax*Math.abs(d)),-vmax,vmax);const ac=clamp((want-b.v)*4,-amax*1.6,amax);
 b.v+=ac*DT;b.x+=b.v*DT;const L=a.len*.75,hf=terrain(b.x+b.dir*L/2),hr=terrain(b.x-b.dir*L/2);
 const tp=Math.atan2(hf-hr,L)+ac*b.dir*.035;b.pv=(b.pv||0)+((tp-(b.p||0))*60-(b.pv||0)*9)*DT;b.p=(b.p||0)+b.pv*DT;
 const ty=GROUND()+(hf+hr)/2;b.yv=(b.yv||0)+((ty-(b.y??ty))*90-(b.yv||0)*12)*DT;b.y=(b.y??ty)+b.yv*DT;
 a.w.position.set(b.x,b.y,.6);a.w.rotation.set(0,0,b.p*b.dir);a.spin(-b.v*DT*b.dir*3.2);
 if(dustOn&&Math.abs(b.v)>.4&&Math.random()<Math.abs(b.v)*.5)dust.emit(new V3(b.x-b.dir*L/2,GROUND()+.05,.6),new V3(-b.v*.4,.9,0),.5,1);
 return Math.abs(d)<.03&&Math.abs(b.v)<.03}

/* ---------- missions: each robot doing its real job ---------- */
const M={};
// Camera drone: flies in, lands on the page floor, waits, takes off and leaves
M.drone2=function*(a){const dir=Math.random()<.5?1:-1,w=W(),h=H(),b={p:new V3(-dir*(w+2),h*.55,0),v:new V3(dir*2,0,0)};a.w.visible=true;
 const lx=dir*(Math.random()*.4-.1)*w,hh=a.hgt/2,landY=()=>GROUND()+hh;
 for(let t=0;t<5&&b.p.distanceTo(new V3(lx,h*.2,0))>.25;t+=DT){fly(a,b,new V3(lx,h*.2,0));yield}
 for(let t=0;t<4&&b.p.y>landY()+.02;t+=DT){fly(a,b,new V3(lx,landY()-.2,0),{kp:1.4,kd:2.6,amax:3});if(b.p.y<landY()){b.p.y=landY();break}yield}
 let rot=1;for(let t=0;t<2.2;t+=DT){b.p.y=landY();b.v.set(0,0,0);a.w.position.copy(b.p);a.w.rotation.z*=Math.pow(.85,DT*60);rot=Math.max(.3,rot-DT*.8);a.spin(DT*20*rot);yield}
 for(let t=0;t<1;t+=DT){rot=Math.min(1,rot+DT);a.spin(DT*30*rot);dust.emit(new V3(b.p.x,GROUND()+.05,0),new V3((Math.random()-.5)*3,.4,0),.6,.8);yield}
 for(let t=0;t<7;t+=DT){fly(a,b,new V3(dir*(w+3),h*.7,0),{amax:6});if(Math.abs(b.p.x)>w+2.5)break;yield}}
// Sprayer drone: low pass over the page spraying mist like over a crop field
M.sprayer=function*(a){const dir=Math.random()<.5?1:-1,w=W(),b={p:new V3(-dir*(w+2),GROUND()+2.4,0),v:new V3()};a.w.visible=true;let x=-dir*(w+2);
 for(let t=0;t<14;t+=DT){x+=dir*1.5*DT;const y=GROUND()+2.1+Math.sin(T*.7)*.15;fly(a,b,new V3(x,y,0),{kp:2.4,kd:2.6});
  if(Math.abs(b.p.x)<w+.5)for(let k=0;k<4;k++)mist.emit(b.p.clone().add(new V3((Math.random()-.5)*a.len*.8,-a.hgt*.45,0)),new V3(b.v.x*.4,-2.2,0),.9,1.6);
  if(dir*b.p.x>w+2)break;yield}}
// Six-thruster ROV: dives, inspects the bottom with its light, grabs a sample, surfaces
M.sixrov=function*(a){const dir=Math.random()<.5?1:-1,w=W();let band=waterBand()||{y:H()*.05,half:1.1};const b={p:new V3(-dir*(w+2),band.y+band.half*.6,0),v:new V3()};a.w.visible=true;a.face(dir);a.beam.visible=true;
 const sx=dir*w*(Math.random()*.3);const B=()=>{band=waterBand()||band;return band};
 for(let t=0;t<9;t+=DT){swim(a,b,new V3(sx,B().y+B().half*.5,0),dir);if(Math.abs(b.p.x-sx)<.3)break;yield}
 for(let t=0;t<3;t+=DT){swim(a,b,new V3(sx,B().y-B().half,0),dir);a.beam.rotation.z=-.5+Math.sin(T*1.5)*.25;yield}
 for(let t=0;t<1.6;t+=DT){swim(a,b,new V3(sx,B().y-B().half,0),dir);a.jaw(Math.sin(Math.min(1,t/1.6)*Math.PI));if(Math.random()<.4)bubbles.emit(b.p.clone().add(new V3(dir*a.len*.5,-.2,0)),new V3(0,.4,0),.5,1.5);yield}
 for(let t=0;t<2.5;t+=DT){swim(a,b,new V3(sx,B().y+B().half*.6,0),dir);a.beam.rotation.z=Math.sin(T)*.2;yield}
 for(let t=0;t<9;t+=DT){swim(a,b,new V3(dir*(w+3),B().y+B().half*.4,0),dir);if(dir*b.p.x>w+2)break;yield}a.beam.visible=false}
// ROV: tethered inspection run with a sweeping searchlight
M.rov=function*(a){const dir=Math.random()<.5?1:-1,w=W(),h=H();const b={p:new V3(-dir*(w+2),h*.1,0),v:new V3()};a.w.visible=true;a.face(dir);a.beam.visible=true;
 const stops=[-dir*w*.3,dir*w*.25];for(const sx of stops){for(let t=0;t<7;t+=DT){swim(a,b,new V3(sx,h*.05+Math.sin(T*.4)*.4,0),dir);if(Math.abs(b.p.x-sx)<.25)break;yield}
  for(let t=0;t<2.4;t+=DT){swim(a,b,new V3(sx,h*.05,0),dir);a.beam.rotation.z=Math.sin(t*2.6)*.5-.15;yield}}
 for(let t=0;t<8;t+=DT){swim(a,b,new V3(dir*(w+3),h*.1,0),dir);if(dir*b.p.x>w+2)break;yield}a.beam.visible=false}
// Mars rover: crawls across rocky ground, suspension climbing over rocks
M.rover=function*(a){const dir=Math.random()<.5?1:-1,w=W();a.w.visible=true;a.face(dir);const rocks=[];
 for(const f of [-.35,.15,.5]){const r=new THREE.Mesh(new THREE.DodecahedronGeometry(1,0),new THREE.MeshStandardMaterial({color:0x8a5a3c,roughness:.95,flatShading:true}));const rx=dir*f*w,rh=.12+Math.random()*.12;r.scale.set(rh*3.2,rh,rh*1.6);r.position.set(rx,GROUND(),.6);S.add(r);rocks.push({r,rx,rh,rw:rh*3})}
 const terrain=x=>rocks.reduce((s,k)=>Math.max(s,k.rh*Math.max(0,1-((x-k.rx)/k.rw)**2)),0);
 const b={x:-dir*(w+2),v:0,dir};for(let t=0;t<26;t+=DT){drive(a,b,dir*(w+2.5),{vmax:1.1,amax:.8,terrain});rocks.forEach(k=>k.r.position.y=GROUND());if(dir*b.x>w+2)break;yield}
 rocks.forEach(k=>S.remove(k.r))}
// RedBot: delivery robot - drives in, brakes, opens its hood and pops out a parcel, drives off
M.redbot=function*(a){const dir=Math.random()<.5?1:-1,w=W();a.w.visible=true;a.yaw.rotation.y=0;a.w.rotation.set(0,0,0);a.w.updateMatrixWorld(true);
 const gauge=new THREE.Box3().setFromObject(a.root).getSize(new V3()).z*.82;a.yaw.rotation.y=dir>0?-.2:Math.PI+.2;
 const L=2*w+8,trk=new THREE.Group(),rm=new THREE.MeshStandardMaterial({color:0xb8c0ca,metalness:.9,roughness:.3,transparent:true,opacity:0}),sm=new THREE.MeshStandardMaterial({color:0x5a3d28,roughness:.8,transparent:true,opacity:0});
 [-1,1].forEach(k=>{const r=new THREE.Mesh(new THREE.BoxGeometry(L,.035,.04),rm);r.position.set(0,.0175,k*gauge/2);trk.add(r)});
 const sg=new THREE.BoxGeometry(.09,.02,gauge*1.35);for(let x=-L/2;x<L/2;x+=.42){const q=new THREE.Mesh(sg,sm);q.position.set(x,.01,0);trk.add(q)}
 trk.position.set(0,GROUND(),.6);trk.rotation.y=dir>0?-.2:.2;S.add(trk);
 const fade=k=>{rm.opacity=k;sm.opacity=k*.9;trk.position.y=GROUND()};
 for(let t=0;t<.6;t+=DT){fade(t/.6);yield}fade(1);
 const b={x:-dir*(w+2),v:0,dir},stop=dir*w*(Math.random()*.3-.1);const clack=()=>{trk.position.y=GROUND();a.w.position.y+=Math.max(0,Math.cos(b.x/.42*Math.PI*2))**12*.012};
 for(let t=0;t<12;t+=DT){const done=drive(a,b,stop,{vmax:2.6,amax:1.4,dustOn:false});clack();
  if(Math.abs(b.v)>.3&&dir*(stop-b.x)<1.6&&Math.random()<.5)sparks.emit(new V3(b.x-dir*a.len*.3,GROUND()+.04,.6+(Math.random()<.5?-1:1)*gauge/2),new V3(-b.v*.6,.8+Math.random(),0),1.2,.35);if(done)break;yield}
 for(let t=0;t<1.3;t+=DT){drive(a,b,stop,{dustOn:false});yield}
 for(let t=0;t<10;t+=DT){drive(a,b,dir*(w+2.5),{vmax:2.8,amax:1.2,dustOn:false});clack();if(dir*b.x>w+2)break;yield}
 for(let t=0;t<.6;t+=DT){fade(1-t/.6);yield}S.remove(trk);trk.traverse(o=>o.geometry&&o.geometry.dispose());rm.dispose();sm.dispose()}
// Battle bot: charges a crate, spins up its roller weapon, smashes it and recoils
M.battlebot=function*(a){const dir=Math.random()<.5?1:-1,w=W();a.w.visible=true;a.face(dir);const cx=dir*w*(Math.random()*.3);
 const crate=spawnBox(.55,.55,.55,0x7a6a55,new V3(cx,GROUND()+.28,.6),new V3(),0);crate.life=99;
 const b={x:-dir*(w+2),v:0,dir};let wpn=0;
 for(let t=0;t<10;t+=DT){wpn=Math.min(1,wpn+DT*.6);a.weapon(DT*40*wpn);drive(a,b,cx+dir*3,{vmax:4.2,amax:3});if(dir*(cx-b.x)<a.len/2+.3)break;yield}
 crate.v.set(dir*(3.5+Math.abs(b.v)),5.5,0);crate.av=-dir*9;crate.life=6;b.v=-b.v*.35;b.pv=-dir*6;
 for(let k=0;k<60;k++)sparks.emit(new V3(cx-dir*.3,GROUND()+.3,.7),new V3(dir*2*Math.random(),3+Math.random()*3,0),3.5,.7);SHAKE=.18;
 for(let t=0;t<1.4;t+=DT){wpn=Math.max(.3,wpn-DT*.3);a.weapon(DT*40*wpn);drive(a,b,b.x+b.v*.2,{amax:3});yield}
 for(let t=0;t<9;t+=DT){a.weapon(DT*20);drive(a,b,dir*(w+2.5),{vmax:3.4,amax:2.5});if(dir*b.x>w+2)break;yield}}
// Book ATM: rises from the floor and dispenses books
M.bookatm=function*(a){const side=Math.random()<.5?1:-1,w=W(),x=side*(w-a.len*.6);a.w.visible=true;a.yaw.rotation.y=side>0?-.55:.55;let y=GROUND()-a.hgt-.2;a.w.rotation.set(0,0,0);
 for(let t=0;t<1.4;t+=DT){y+=(GROUND()-y)*(1-Math.pow(.92,DT*60));a.w.position.set(x,y,.4);yield}a.w.position.y=GROUND();
 const cols=[0xc6ff3d,0x8b5cff,0xff7a45,0x3ad1ff];for(let i=0;i<4;i++){for(let t=0;t<.15;t+=DT){a.w.position.x=x+Math.sin(t*90)*.015;yield}
  spawnBox(.42,.1,.3,cols[i],new V3(x-side*a.len*.45,GROUND()+a.hgt*.45,.9),new V3(-side*(1.6+Math.random()),2.4+Math.random(),0),side*(3+Math.random()*4));yield* wait(1.1)}
 yield* wait(1.2);for(let t=0;t<1.2;t+=DT){a.w.position.y-=DT*a.hgt*1.2;yield}}

// Noodle's screen: Xeno firmware faces (modern style)
function noodleFace(a){let scr=null;a.root.traverse(o=>{if(!o.isMesh)return;if(o.material.name==='screen')scr=o;if(/^eye/.test(o.material.name))o.visible=false});
 const c=document.createElement('canvas');c.width=256;c.height=192;const g=c.getContext('2d');const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;
 scr.geometry.computeBoundingBox();scr.updateMatrix();const bb=scr.geometry.boundingBox.clone().applyMatrix4(scr.matrix),sz=bb.getSize(new V3()),ctr=bb.getCenter(new V3());const ph=sz.y*.94,pw=Math.min(sz.x*.96,ph*4/3);
 const pl=new THREE.Mesh(new THREE.PlaneGeometry(pw,ph),new THREE.MeshBasicMaterial({map:tex,toneMapped:false}));
 pl.position.set(ctr.x,ctr.y,bb.max.z+.008);scr.parent.add(pl);
 let ex='neutral',bl=1,lx=0;const rr=(x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);g.beginPath();g.roundRect(x-w/2,y-h/2,w,h,r);g.fill()};
 const arc=(x,y)=>{g.lineWidth=13;g.lineCap='round';g.beginPath();g.arc(x,y+22,34,Math.PI*1.13,Math.PI*1.87);g.stroke()};
 const cut=(x,y,side,sad)=>{const hi=y-30,lo=y+2,inner=sad?hi:lo,outer=sad?lo:hi;const yl=side<0?outer:inner,yr=side<0?inner:outer;
  g.save();g.beginPath();g.moveTo(x-44,yl);g.lineTo(x+44,yr);g.lineTo(x+44,y+70);g.lineTo(x-44,y+70);g.closePath();g.clip();g.beginPath();g.arc(x,y+2,37,0,7);g.fill();g.restore()};
 function draw(){g.fillStyle='#040506';g.fillRect(0,0,256,192);g.fillStyle=g.strokeStyle='#f2f6ff';
  [-1,1].forEach(sd=>{const x=128+sd*60+lx,y=96;
   if(ex==='happy'||(ex==='wink'&&sd>0))arc(x,y);
   else if(ex==='wow')rr(x,y,72,112*bl,30);
   else if(ex==='sad'||ex==='angry')cut(x,y,sd,ex==='sad');
   else rr(x,y,66,74*bl,30)});tex.needsUpdate=true}
 draw();return{set(e){if(e!==ex){ex=e;draw()}},blink(k){if(Math.abs(k-bl)>.01){bl=Math.max(.07,k);draw()}},look(v){lx=v;draw()}}}
// Noodle: waddles across the floor, stops to face you, shows a mood, hops, winks, waddles off
M.noodle=function*(a){const dir=Math.random()<.5?1:-1,w=W();a.w.visible=true;const F=a.faceUI||(a.faceUI=noodleFace(a));F.set('neutral');F.look(dir*6);
 let x=-dir*(w+1.5),ph=0,yaw=dir*.75,bt=0;const stop=dir*w*(Math.random()*.4-.2);
 const step=(v)=>{x+=v*DT;ph+=Math.abs(v)*DT*7.5;const gr=GROUND();a.w.position.set(x,gr+Math.abs(Math.sin(ph))*.09,.7);a.w.rotation.set(0,0,Math.sin(ph)*.13*Math.min(1,Math.abs(v)*1.5));a.yaw.rotation.y+=(yaw-a.yaw.rotation.y)*(1-Math.pow(.88,DT*60));
  if(bt<=0&&Math.random()<DT*.3)bt=.18;if(bt>0){bt-=DT;F.blink(1-Math.sin((1-bt/.18)*Math.PI))}else F.blink(1);
  if(Math.abs(v)>.2&&Math.abs(Math.sin(ph))<.06&&Math.random()<.5)dust.emit(new V3(x+Math.sign(Math.sin(ph*2))*.12,gr+.03,.7),new V3(-v*.2,.35,0),.25,.5)};
 const hold=function*(s,shake=0){for(let t=0;t<s;t+=DT){step(0);if(shake)a.w.rotation.z=Math.sin(t*40)*shake;yield}};
 const hop=function*(){let vy=3.2,y=0;while(true){vy-=9.8*DT;y+=vy*DT;if(y<0)break;a.w.position.y=GROUND()+y;a.w.rotation.z=0;a.w.scale.setScalar(.62*(1+vy*.015));yield}
  for(let t=0;t<.16;t+=DT){a.w.scale.set(.62*1.08,.62*.88,.62);a.w.position.y=GROUND();yield}a.w.scale.setScalar(.62)};
 for(let t=0;t<14;t+=DT){step(dir*.85);if(dir*(stop-x)<.05)break;yield}
 yaw=0;F.look(0);yield* hold(.5);F.set('wow');yield* hold(.8);
 const mood=['happy','sad','angry'][Math.floor(Math.random()*3)];
 if(mood==='sad'){F.set('sad');yield* hold(1.3)}else if(mood==='angry'){F.set('angry');yield* hold(1.1,.05)}
 F.set('happy');yield* hold(.5);yield* hop();yield* hold(.3);F.set('wink');yield* hold(.9);F.set('neutral');
 yaw=dir*.75;F.look(dir*6);for(let t=0;t<14;t+=DT){step(dir*.95);if(dir*x>w+1.5)break;yield}}
/* ---------- extras attached after load: beams, jaws, hood ---------- */
function makeBeam(a){let vp=null;a.root.traverse(o=>{if(o.isMesh&&/viewport/i.test(o.name))vp=o});
 const f=(a.front||new V3(1,0,0)).clone();f.y=0;f.normalize();
 a.w.updateMatrixWorld(true);const holder=new THREE.Group();if(vp){holder.position.copy(a.root.worldToLocal(vp.getWorldPosition(new V3())))}a.root.add(holder);
 holder.position.addScaledVector(f,.06);holder.rotation.y=-Math.atan2(f.z,f.x);
 const L=3.6/a.cfgS,g=new THREE.ConeGeometry(L*.32,L,40,1,true);g.translate(0,-L/2,0);g.rotateZ(Math.PI/2);
 const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{c:{value:new THREE.Color(0xfff4d0)},L:{value:L},o:{value:1}},
  vertexShader:'varying float d;varying vec3 n;varying vec3 v;void main(){d=position.x;vec4 mv=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform vec3 c;uniform float L;uniform float o;varying float d;varying vec3 n;varying vec3 v;void main(){float t=clamp(d/L,0.,1.);float e=pow(abs(dot(n,v)),2.2);float a=pow(1.-t,1.7)*e*.65*o*smoothstep(0.,.04,t);gl_FragColor=vec4(c,a);}'});
 const cone=new THREE.Mesh(g,mat);holder.add(cone);
 const lens=new THREE.Mesh(new THREE.SphereGeometry(.06,16,12),new THREE.MeshBasicMaterial({color:0xfff6dc,toneMapped:false}));holder.add(lens);
 cone.visible=lens.visible=false;
 return{get visible(){return cone.visible},set visible(b){cone.visible=lens.visible=b},rotation:cone.rotation,tip:k=>cone.localToWorld(new V3(L*k,0,0)),set power(v){mat.uniforms.o.value=v}}}
function decorate(){for(const n of ['sixrov','rov']){const a=ACT[n];if(!a||a.beam)continue;a.beam=n==='rov'?makeBeam(a):new THREE.Object3D();
  const jaws=[];a.root.traverse(o=>{if(o.isMesh&&/^jaw|pincer/i.test(o.name))jaws.push({o,r:o.rotation.clone()})});a.jaw=k=>jaws.forEach((j,i)=>{j.o.rotation.y=j.r.y+(i%2?1:-1)*k*.35})}
 const r=ACT.redbot;if(r&&!r.hoodOpen)r.hoodOpen=k=>{if(!r.hood)return;r.hood.position.y=r.hoodY+k*.35;r.hood.rotation[r.fwdX?'z':'x']=k*.6};
 ['drone2','sprayer','rover','battlebot','bookatm'].forEach(n=>{const a=ACT[n];if(a&&!a.face)a.face=()=>{}});}

/* ---------- director: three lanes (air, water, ground) ---------- */
function* lane(list,st){let i=0;if(!list.length)while(true)yield;const ready=n=>{const a=ACT[n];return a&&(a.beam||!/^(six)?rov$/.test(n))?a:null};
 while(true){decorate();for(let k=0;k<list.length&&GONE.has(list[i%list.length]);k++)i++;let a=ready(list[i%list.length]);if(a)i++;else a=list.map(ready).find(Boolean);if(!a){yield* wait(.4);continue}
 st.cur=a;yield* M[a.name](a);st.cur=null;a.w.visible=false;yield* wait(1.2+Math.random()*2)}}
const pick=l=>l;
const mk=l=>{const st={cur:null};st.g=lane(l,st);return st};
/* ---------- intro: page starts dark, the ROV's searchlight lights it up ---------- */
const RT=document.documentElement;let LIT=false,SKIP=false;
const RMOT=matchMedia('(prefers-reduced-motion: reduce)').matches;
function setLight(x,y,r,dk){RT.style.setProperty('--lx',x+'px');RT.style.setProperty('--ly',y+'px');RT.style.setProperty('--lr',Math.max(1,r)+'px');if(dk!=null)RT.style.setProperty('--dk',dk)}
function markLit(){if(LIT)return;LIT=true;RT.classList.add('lit');dispatchEvent(new Event('portfolio-lit'))}
['pointerdown','wheel','keydown','touchstart'].forEach(ev=>addEventListener(ev,()=>{SKIP=true},{passive:true,once:true}));
function* flare(x,y,r0){const D=Math.hypot(innerWidth,innerHeight)*1.3;for(let t=0;t<1.3;t+=DT){const k=t/1.3,e=1-Math.pow(1-k,3);setLight(x,y,r0+(D-r0)*e,.94*(1-Math.pow(k,1.6)));if(k>.45)markLit();yield}setLight(x,y,D,0);markLit();RT.classList.add('lit-done')}
M.intro=function*(a){const w=W(),h=H(),dir=1,b={p:new V3(-w-1.2,h*.42,0),v:new V3()};a.w.visible=true;a.face(dir);a.beam.visible=true;a.beam.power=2.4;
 let sx=0,sy=0,r=120;const track=(k,rr)=>{a.w.updateMatrixWorld(true);const tp=a.beam.tip(k).project(C);sx=(tp.x+1)/2*innerWidth;sy=(1-tp.y)/2*CH;r+=(rr-r)*(1-Math.pow(.92,DT*60));setLight(sx,sy,r)};
 for(let t=0;t<.9&&!SKIP;t+=DT){swim(a,b,new V3(-w*.74,h*.4,0),dir);a.beam.rotation.z=Math.sin(T*1.3)*.12-.04;track(.58,230);yield}
 for(let t=0;t<.9&&!SKIP;t+=DT){swim(a,b,new V3(-w*.58,h*.36,0),dir);a.beam.rotation.z=Math.sin(t*2.4)*.32-.12;track(.62,300);yield}
 for(let t=0;t<.5&&!SKIP;t+=DT){swim(a,b,new V3(-w*.3,h*.3,0),dir);a.beam.rotation.z*=Math.pow(.9,DT*60);track(.7,380);yield}
 const fl=flare(sx,sy,r);for(let t=0;t<1.3;t+=DT){swim(a,b,new V3(-w*.15,h*.3,0),dir);a.beam.power=2.4-1.4*Math.min(1,t/1.3);fl.next();yield}while(!fl.next().done){}
 a.beam.power=1;for(let t=0;t<9;t+=DT){swim(a,b,new V3(w+3,h*.2,0),dir);if(b.p.x>w+2)break;yield}a.beam.visible=false}
function* introLane(st){let waited=0;while(true){decorate();const a=ACT.rov;if(a&&a.beam)break;waited+=DT;if(waited>3.5||SKIP){yield* flare(innerWidth*.3,innerHeight*.35,120);yield* lane(pick(['sixrov','rov']),st);return}yield}
 const a=ACT.rov;st.cur=a;yield* M.intro(a);st.cur=null;a.w.visible=false;yield* wait(1.5);yield* lane(pick(['sixrov','rov']),st)}
const waterLane={cur:null,intro:1};
if(RMOT){markLit();RT.classList.add('lit-done');waterLane.g=lane(pick(['sixrov','rov']),waterLane)}else waterLane.g=introLane(waterLane);
const lanes=[mk(pick(['drone2'])),waterLane];lanes.push(mk(pick(small?['rover']:['rover','noodle','battlebot','rover','noodle','redbot'])));
/* ---------- touch a robot: pause it and show its details ---------- */
const INFO={
 drone2:{k:'Aerial · Quadcopter',t:'Camera Drone',p:'A quadcopter I modelled in CAD: four arms with counter-rotating propeller pairs, motor hubs and landing pads.',tg:['CAD design','Quadcopter','CW + CCW props'],d:'Flies in, lands on the page, then takes off again.'},
 sixrov:{k:'Underwater · ROV',t:'Six-Thruster ROV',p:'A compact underwater vehicle with six shrouded thrusters, a pressure tube for the electronics and a gripper jaw on a manipulator arm.',tg:['6 thrusters','Gripper jaw','Pressure tube'],d:'Dives, grabs a sample with its jaw and surfaces.'},
 rov:{k:'Underwater · ROV',t:'Inspection ROV',p:'A tethered ROV with eight ducted thrusters, a pressure hull with a viewport, skids and a manipulator with pincers.',tg:['8 thrusters','Tethered','Manipulator'],d:'Runs an inspection pass, stopping to check two spots.'},
 rover:{k:'UIU Mars Rover',t:'Mars Rover',p:'The UIU Mars Rover. I was a mechanical designer on the team, working on fabrication and R&D.',tg:['Six wheels','Suspension','Robotic arm'],d:'Crawls over rocks while its suspension tilts the body.'},
 redbot:{k:'Railway robot',t:'RedBot',p:'A railway robot on four spoked wheels, with red side frames, a geared drive, a clear electronics bay and a faceted hood.',tg:['Railway','4 wheels','Geared drive'],d:'Rolls in along its track, brakes at a stop, then rolls on.'},
 battlebot:{k:'Combat robot',t:'Battle Bot',p:'A compact combat robot with a front roller weapon, 12 V DC gearmotors, a battery bay and a locking hood.',tg:['Roller weapon','12 V gearmotors','CAD design'],d:'Spins up its roller and rams a crate.'},
 noodle:{k:'Xenopeats · Desk robot',t:'Noodle',p:'A small furry desk robot with a screen for a face. It runs my own Xeno firmware on ESP32-C3 / S3, with an Android app over Bluetooth and Wi-Fi.',tg:['Xeno firmware','ESP32-C3 / S3','BLE + Wi-Fi'],d:'Shows its real screen faces: neutral, wow, happy, sad, angry and wink.',go:['xenopeats.com ↗','https://www.xenopeats.com/']}};
let PAUSE=null,swallow=false;const card=document.createElement('div');card.className='botcard';card.setAttribute('role','dialog');card.setAttribute('aria-live','polite');document.body.appendChild(card);
const hint=document.createElement('div');hint.className='bothint';hint.textContent='Tap me';document.body.appendChild(hint);
function screenOf(a){const c=a.w.position.clone();if(CFG[a.name].ground)c.y+=a.hgt/2;const p=c.clone().project(C);const q=c.clone();q.x+=Math.max(a.len,a.hgt)*.55;q.project(C);
 const sx=(p.x+1)/2*innerWidth,sy=(1-p.y)/2*CH;return{sx,sy,r:Math.max(36,Math.abs((q.x+1)/2*innerWidth-sx))}}
function hit(px,py){let best=null,bd=1e9;for(const st of lanes){const a=st.cur;if(!a||!a.w.visible)continue;const o=screenOf(a),d=Math.hypot(px-o.sx,py-o.sy);if(d<o.r&&d<bd){bd=d;best=a}}return best}
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function openCard(a,x,y){const I=INFO[a.name];if(!I)return;PAUSE=a;
 card.innerHTML=`<button class="x" aria-label="Close">✕</button><div class="k">${esc(I.k)}</div><h3>${esc(I.t)}</h3><p>${esc(I.p)}</p><div class="tg">${I.tg.map(t=>`<span>${esc(t)}</span>`).join('')}</div><div class="do"><b>What it's doing:</b> ${esc(I.d)}</div>${I.go?`<a class="go" href="${I.go[1]}" target="_blank" rel="noopener">${esc(I.go[0])}</a>`:''}`;
 card.querySelector('.x').onclick=closeCard;card.classList.add('on');const w=card.offsetWidth,h=card.offsetHeight;
 const o=screenOf(a);const left=o.sx+o.r+18+w<innerWidth-12?o.sx+o.r+18:o.sx-o.r-18-w;card.style.left=Math.max(12,left)+'px';card.style.top=Math.max(12,Math.min(innerHeight-h-12,o.sy-h/2))+'px';
 if(a.faceUI){a.faceUI.set('happy');a.faceUI.look(0);a.faceUI.blink(1)}}
function closeCard(){if(PAUSE&&PAUSE.faceUI)PAUSE.faceUI.set('neutral');PAUSE=null;card.classList.remove('on')}
addEventListener('pointerdown',e=>{if(card.contains(e.target))return;const a=hit(e.clientX,e.clientY);if(a){e.preventDefault();e.stopPropagation();swallow=true;if(PAUSE===a)closeCard();else openCard(a,e.clientX,e.clientY)}else if(PAUSE)closeCard()},true);
addEventListener('click',e=>{if(swallow){e.preventDefault();e.stopPropagation();swallow=false}},true);
addEventListener('keydown',e=>{if(e.key==='Escape')closeCard()});addEventListener('scroll',()=>{if(PAUSE&&Math.abs(SV)>.02)closeCard()},{passive:true});
let hx=-1,hy=-1;addEventListener('mousemove',e=>{hx=e.clientX;hy=e.clientY},{passive:true});
let hintShown=0;function hoverStep(){const a=hx<0?null:hit(hx,hy);document.body.classList.toggle('onbot',!!a);
 let show=null;if(a&&!PAUSE)show=a;if(show){const o=screenOf(show);hint.style.left=o.sx+'px';hint.style.top=(o.sy-o.r*.9)+'px'}hint.classList.toggle('on',!!show)}

let SHAKE=0,last=0,lastScroll=scrollY;
// Adaptive resolution: keep frames inside the screen's refresh budget (8.3 ms at 120 Hz).
const PR_MAX=Math.min(devicePixelRatio,1.5);let PRc=PR_MAX,FT=1/60,RI=1/60,slow=0,fast=0;
function adapt(raw){if(!(raw>0&&raw<.1))return;FT+=(raw-FT)*.05;RI=Math.min(RI*1.002,raw);
 if(FT>RI*1.35){if(++slow>90&&PRc>1){PRc=Math.max(1,PRc-.25);R.setPixelRatio(PRc);slow=0;fast=0}}else slow=0;
 if(FT<RI*1.08){if(++fast>900&&PRc<PR_MAX){PRc=Math.min(PR_MAX,PRc+.25);R.setPixelRatio(PRc);fast=0}}else fast=0}

(function loop(ms){requestAnimationFrame(loop);const t=ms/1000;adapt(t-last);DT=Math.min(.033,Math.max(.001,t-last));last=t;T=t;
 const vb=Math.min(innerHeight,CH);VB=Math.abs(vb-VB)<.5?vb:VB+(vb-VB)*(1-Math.exp(-DT*10));
 SV=(scrollY-lastScroll)/CH*2*H();lastScroll=scrollY;
 
 lanes.forEach(l=>{if(!LIT&&!l.intro)return;if(!(PAUSE&&l.cur===PAUSE))l.g.next()});if(PAUSE&&/^(drone2|sixrov|rov)$/.test(PAUSE.name))PAUSE.spin(DT*14);if(PAUSE&&PAUSE.name==='drone2')PAUSE.w.position.y+=Math.sin(T*3)*.002;hoverStep();PSALL.forEach(p=>p.step());stepRigid();
 C.position.x=(Math.random()-.5)*SHAKE;C.position.y=(Math.random()-.5)*SHAKE;SHAKE*=Math.pow(.88,DT*60);
 R.render(S,C)})(0);

/* ---------- 3D Works: rendered thumbnails + an interactive viewer in the project dialog ---------- */
function styleModel(name,root){if(name==='noodle-stand')root.traverse(o=>{if(!o.isMesh)return;o.material.envMapIntensity=.5;if(/^eye/.test(o.material.name)){o.material.emissiveIntensity=1.6;o.material.toneMapped=false}});
 if(name==='battlebot'){silverBlade(root);root.rotation.set(-Math.PI/2,0,Math.PI);root.updateMatrixWorld(true)}
 if(name==='noodle')root.traverse(o=>{if(!o.isMesh)return;const m=o.material,n=m.name;m.envMapIntensity=.6;
  if(n==='fur'){m.color.set(0xd48a1c);m.roughness=.6;m.metalness=0}else if(n==='spot'){m.color.set(0x6b2f14);m.roughness=.55;m.metalness=0}
  else if(n==='screen'){m.color.set(0x050506);m.roughness=.9;m.metalness=0;m.envMapIntensity=0}else if(/^eye/.test(n)){m.color.set(0xffffff);m.emissive.set(0xeaf4ff);m.emissiveIntensity=1.4;m.toneMapped=false}})}
function studio(canvas){const r=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.15;
 const s=new THREE.Scene();s.environment=new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;
 s.add(new THREE.HemisphereLight(0xffffff,0x223344,1.1));const k=new THREE.DirectionalLight(0xffffff,2.2);k.position.set(3,5,6);s.add(k);const rim=new THREE.DirectionalLight(0x7fe9ff,1.4);rim.position.set(-5,2,-4);s.add(rim);
 return {r,s,cam:new THREE.PerspectiveCamera(28,4/3,.01,100)}}
function frameModel(cam,root,az=.8,el=.3){const b=new THREE.Box3().setFromObject(root),c=b.getCenter(new V3());const holder=new THREE.Group();root.position.sub(c);holder.add(root);
 const rad=b.getBoundingSphere(new THREE.Sphere()).radius,d=rad/Math.sin(cam.fov*Math.PI/360)*.8;
 cam.position.set(Math.sin(az)*Math.cos(el)*d,Math.sin(el)*d,Math.cos(az)*Math.cos(el)*d);cam.near=d/100;cam.far=d*10;cam.lookAt(0,0,0);cam.updateProjectionMatrix();return {holder,rad,d}}
const loadGLB=name=>new Promise((res,rej)=>gl.load('assets/models/'+name+'.glb?v=5',g=>res(g.scene),undefined,rej));
const disposeTree=o=>o.traverse(m=>{if(m.geometry)m.geometry.dispose();if(m.material)[].concat(m.material).forEach(x=>x.dispose())});

(function viewer(){const host=document.getElementById('dialog-content'),dlg=document.getElementById('project-dialog');if(!host||!dlg)return;let cur=null;
 const stop=()=>{if(!cur)return;cancelAnimationFrame(cur.raf);cur.ro&&cur.ro.disconnect();cur.ctl&&cur.ctl.dispose();if(cur.holder)disposeTree(cur.holder);cur.st.r.dispose();cur.st.r.forceContextLoss();cur=null};
 dlg.addEventListener('close',stop);
 new MutationObserver(async()=>{stop();const box=host.querySelector('.glb-view[data-glb]');if(!box)return;
  const name=box.dataset.glb,cv=document.createElement('canvas');box.prepend(cv);box.classList.add('loading');
  let st;try{st=studio(cv)}catch(e){box.classList.add('no-gl');return}
  const me=cur={st,raf:0};const size=()=>{const w=box.clientWidth,h=box.clientHeight;st.r.setPixelRatio(Math.min(devicePixelRatio,2));st.r.setSize(w,h,false);st.cam.aspect=w/h;st.cam.updateProjectionMatrix()};size();
  me.ro=new ResizeObserver(size);me.ro.observe(box);
  const [{OrbitControls},root]=await Promise.all([import('three/addons/controls/OrbitControls.js'),loadGLB(name)]).catch(()=>[{},null]);
  if(cur!==me)return;if(!root||!OrbitControls){box.classList.add('no-gl');return}
  styleModel(name,root);let props=[];if(name==='drone2'){prepParts(root);props=spinGroups(root,...SPIN.drone2)}const f=frameModel(st.cam,root,/^noodle/.test(name)?.35:.8,.28);st.s.add(f.holder);me.holder=f.holder;size();
  const ctl=me.ctl=new OrbitControls(st.cam,cv);ctl.enableDamping=true;ctl.enablePan=false;const still=matchMedia('(prefers-reduced-motion: reduce)').matches;ctl.autoRotate=!still;ctl.autoRotateSpeed=1.6;ctl.minDistance=f.d*.45;ctl.maxDistance=f.d*1.8;
  ctl.addEventListener('start',()=>{ctl.autoRotate=false;box.classList.add('touched')});
  box.classList.remove('loading');box.classList.add('ready');
  (function tick(){if(cur!==me)return;me.raf=requestAnimationFrame(tick);if(ctl.autoRotate&&isFinite(ctl.maxAzimuthAngle)){const az=ctl.getAzimuthalAngle();if(az>ctl.maxAzimuthAngle-.02)ctl.autoRotateSpeed=Math.abs(ctl.autoRotateSpeed);else if(az<ctl.minAzimuthAngle+.02)ctl.autoRotateSpeed=-Math.abs(ctl.autoRotateSpeed)}const now=performance.now(),dt=Math.min(.05,(now-(me.t||now))/1000);me.t=now;if(!still)props.forEach(g=>g.pv.rotation[g.ax]+=18*dt*g.dir);ctl.update();st.r.render(st.s,st.cam)})()}).observe(host,{childList:true})})();
