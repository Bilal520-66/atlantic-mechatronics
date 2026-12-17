/* Atlantic Mechatronics — shared behaviour for every page:
   language toggle, header, mobile menu, scroll progress, reveals, line drawing,
   number scramble, card spotlight, method trace, page transitions. */
(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const hasG=()=>!!(window.gsap&&window.ScrollTrigger);
const AM=window.AM={lang:'fr',RM,fns:[]};
try{if(localStorage.getItem('am-lang')==='en')AM.lang='en'}catch(e){}

/* ---------- language ---------- */
function setLang(l){AM.lang=l;document.documentElement.lang=l;
 $$('[data-en]').forEach(el=>{if(el.dataset.fr===undefined)el.dataset.fr=el.innerHTML;el.innerHTML=l==='en'?el.dataset.en:el.dataset.fr});
 $$('[data-ph-en]').forEach(el=>{if(el.dataset.phFr===undefined)el.dataset.phFr=el.placeholder;el.placeholder=l==='en'?el.dataset.phEn:el.dataset.phFr});
 $$('[data-alt-en]').forEach(el=>{if(el.dataset.altFr===undefined)el.dataset.altFr=el.alt;el.alt=l==='en'?el.dataset.altEn:el.dataset.altFr});
 const t=document.querySelector('meta[name="title-en"]');if(t){if(!AM.titleFr)AM.titleFr=document.title;document.title=l==='en'?t.content:AM.titleFr}
 $$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
 try{localStorage.setItem('am-lang',l)}catch(e){}
 AM.fns.forEach(f=>f(l));if(hasG())setTimeout(()=>ScrollTrigger.refresh(),60)}
AM.setLang=setLang;
AM.onLang=f=>{AM.fns.push(f);f(AM.lang)};
$$('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.l)));
setLang(AM.lang);

/* ---------- header, progress, menu ---------- */
const hdr=$('#hdr'),prog=$('.prog');
function onScroll(){const y=scrollY;hdr&&hdr.classList.toggle('scrolled',y>30);
 if(prog){const h=document.documentElement.scrollHeight-innerHeight;prog.style.transform=`scaleX(${h>0?Math.min(1,y/h):0})`}}
addEventListener('scroll',onScroll,{passive:true});onScroll();
const bg=$('.burger');
function menu(open){document.documentElement.classList.toggle('menu-open',open);bg&&bg.setAttribute('aria-expanded',open);
 $$('.mnav a').forEach((a,i)=>a.style.transitionDelay=open?(.12+i*.05)+'s':'0s')}
bg&&bg.addEventListener('click',()=>menu(!document.documentElement.classList.contains('menu-open')));
$$('.mnav a').forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

/* active link */
const page=document.body.dataset.page;
$$('.nav nav a').forEach(a=>{if(page&&a.dataset.page===page)a.classList.add('on')});

/* ---------- card spotlight ---------- */
$$('.pcard').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));

/* ---------- form: preselect area from ?pole= ---------- */
const sel=$('#f-area'),q=new URLSearchParams(location.search).get('pole');
if(sel&&q){[...sel.options].forEach(o=>{if(o.textContent.toLowerCase().includes(q.toLowerCase()))o.selected=true})}

/* ---------- page transitions ---------- */
if(!RM){const cur=document.createElement('div');cur.className='curtain';document.body.appendChild(cur);
 document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;
  const u=new URL(a.href,location.href);if(u.origin!==location.origin||!/\.html$|\/$/.test(u.pathname))return;
  const np=s=>s.replace(/index\.html$/,'');if(np(u.pathname)===np(location.pathname))return;e.preventDefault();document.documentElement.classList.add('leaving');setTimeout(()=>location.href=u.href,320)});
 addEventListener('pageshow',()=>document.documentElement.classList.remove('leaving'))}

/* ---------- motion ---------- */
function scramble(el){const fin=el.dataset.v||el.textContent;el.dataset.v=fin;if(RM){el.textContent=fin;return}
 const chars='0123456789';let f=0;const tot=26;
 (function step(){f++;el.textContent=[...fin].map((c,i)=>/\d/.test(c)&&f<tot*(i+1)/fin.length+8?chars[Math.random()*10|0]:c).join('');if(f<tot+10)requestAnimationFrame(step);else el.textContent=fin})()}

function prepDraw(svg){svg.querySelectorAll('path,circle,line,polyline,rect').forEach(p=>{if(p.dataset.nodraw!==undefined)return;let L=0;try{L=p.getTotalLength()}catch(e){}if(!L)return;p.style.strokeDasharray=L;p.style.strokeDashoffset=L})}
function runDraw(svg,dur=1.6){const els=[...svg.querySelectorAll('path,circle,line,polyline,rect')].filter(p=>p.style.strokeDasharray);
 gsap.to(els,{strokeDashoffset:0,duration:dur,ease:'power2.inOut',stagger:.08});
 svg.querySelectorAll('[data-pop]').forEach((d,i)=>gsap.fromTo(d,{scale:0,transformOrigin:'50% 50%'},{scale:1,duration:.6,ease:'back.out(3)',delay:dur*.7+i*.1}))}

function initMotion(){
 if(!hasG()||RM){$$('.scr').forEach(scramble);$$('.phase').forEach(p=>p.classList.add('on'));return}
 gsap.registerPlugin(ScrollTrigger);
 gsap.from('.rv0',{y:28,opacity:0,stagger:.12,duration:1.4,ease:'power3.out',delay:.2});
 $$('.rv').forEach(el=>gsap.from(el,{y:36,opacity:0,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true}}));
 $$('.rvh').forEach(el=>gsap.fromTo(el,{clipPath:'inset(0 0 100% 0)',y:40},{clipPath:'inset(0 0 -10% 0)',y:0,duration:1.25,ease:'power4.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
 $$('.stg').forEach(g=>gsap.from(g.children,{y:46,opacity:0,duration:1.1,ease:'power3.out',stagger:.09,scrollTrigger:{trigger:g,start:'top 86%',once:true}}));
 $$('svg.draw').forEach(svg=>{prepDraw(svg);if(svg.dataset.now!==undefined){setTimeout(()=>runDraw(svg,2.2),250)}else ScrollTrigger.create({trigger:svg,start:'top 88%',once:true,onEnter:()=>runDraw(svg)})});
 $$('.scr').forEach(el=>ScrollTrigger.create({trigger:el,start:'top 92%',once:true,onEnter:()=>scramble(el)}));
 $$('[data-par]').forEach(el=>gsap.to(el,{yPercent:+el.dataset.par,ease:'none',scrollTrigger:{trigger:el.closest('section')||el,start:'top bottom',end:'bottom top',scrub:true}}));
 /* method trace */
 const tr=$('#trace');if(tr){const L=tr.getTotalLength(),ph=$$('.phase');tr.style.strokeDasharray=L;tr.style.strokeDashoffset=L;
  gsap.to(tr,{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'.method',start:'top 75%',end:'bottom 55%',scrub:.6,onUpdate:s=>ph.forEach((p,i)=>p.classList.toggle('on',s.progress>i/4+.03))}})}

 /* contract signature (Lab page) */
 const sp=$('#sigPath');if(sp){const len=sp.getTotalLength(),node=$('#sigNode'),steps=$$('.step');sp.style.strokeDasharray=len;sp.style.strokeDashoffset=len;
  gsap.to(sp,{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'#sigWrap',start:'top 78%',end:'bottom 62%',scrub:.6,onUpdate:s=>{steps.forEach((st,i)=>st.classList.toggle('on',s.progress>i/4+.02));node.setAttribute('opacity',s.progress>.94?1:0)}}})}
 /* routes (Renew page) */
 $$('.routes .flow').forEach((p,i)=>gsap.fromTo(p,{strokeDashoffset:0},{strokeDashoffset:-60,duration:2.4,ease:'none',repeat:-1,delay:i*.3}));
}
AM.initMotion=initMotion;
if(!document.body.hasAttribute('data-defer-motion'))initMotion();
})();
