/* eslint-disable */
// @ts-nocheck
/**
 * Runtime for the approved landing page (Dec 2026): hero sample chats,
 * pricing toggle, EN / हिं / मरा switch, reveal and count-up animations.
 * Ported as-is from the approved preview; everything is scoped to `root`,
 * and the returned function stops every timer, observer and listener.
 */
import COPY from "./copy.json";

export type LandingLang = "en" | "hi" | "mr";

export function initLandingV2(root: HTMLElement, initial: LandingLang, onLang: (lang: LandingLang) => void): () => void {
const T = COPY;
let alive = true, LANG0 = initial;
const _t = [], _o = [], _l = [];
const setTimeout = (f, ms) => { const id = window.setTimeout(() => { if (alive) f(); }, ms); _t.push(id); return id; };
const clearTimeout = (id) => window.clearTimeout(id);
const requestAnimationFrame = (f) => window.requestAnimationFrame((t) => { if (alive) f(t); });
class IntersectionObserver extends window.IntersectionObserver { constructor(cb, o) { super(cb, o); _o.push(this); } }
const addEventListener = (ev, f, o) => { window.addEventListener(ev, f, o); _l.push([ev, f, o]); };
const document = {
  querySelector: (s) => root.querySelector(s),
  querySelectorAll: (s) => root.querySelectorAll(s),
  documentElement: window.document.documentElement,
  fonts: window.document.fonts,
};
{
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const tick='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const svg=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
/* Plans and prices copied from folloup.in/pricing on 17 Dec 2026 */
const P=[{n:"Starter",p:{m:0,q:0,y:0},f:["fS1"],c:"c0",h:"https://folloup.in"},{n:"Pro",p:{m:999,q:2997,y:9990},was:{m:2000,q:6000,y:24000},f:["fP1","fP2","fP3","fP4"],c:"c1",h:"https://folloup.in",hi:1},{n:"Enterprise",p:{m:1999,q:5997,y:19990},f:["fE1"],c:"c2",h:"wa"}];
const Q=[["Will my number get banned?","Official Meta API. Opted-in offers only."],["Keep my existing number?","Usually yes. App 2.24.17 or newer."],["How long is setup?","One call. Live same day."],["Which languages?","Hindi, Marathi, English, Hinglish."],["What if I stop?","Prepaid. No auto-renewal."],["Is there a free plan?","Yes. Starter, free for 2 users."]];

const BZ=[["📚","Coaching"],["💇","Salon"],["🩺","Clinic"],["💊","Pharmacy"],["🏠","Real Estate"],["🛍️","Shop"],["🍽️","Restaurant"],["🏋️","Gym"],["🧰","Services"],["🔧","Repair"],["✏️","Classes"],["💍","Jewellery"],["🛋️","Furniture"],["✈️","Travel"],["🎉","Events"]];
$("#bizGrid").innerHTML=BZ.map(([e,n],k)=>'<div class="bz rv" style="--d:'+(k*.04).toFixed(2)+'s"><span aria-hidden="true">'+e+'</span><b data-k="bz'+k+'">'+n+'</b></div>').join("");
$("#faqList").innerHTML=Q.map(([q,a],k)=>'<details><summary data-k="q'+k+'">'+q+'</summary><p data-k="a'+k+'">'+a+'</p></details>').join("");
/* reveal on scroll */
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");ro.unobserve(e.target)}}),{threshold:.2});
$$(".rv").forEach(e=>RM?e.classList.add("in"):ro.observe(e));
/* ---- hero: 4 sample chats in one phone ---- */
const WV=n=>Array.from({length:n},(_,i)=>'<i style="--i:'+i+'"></i>').join("");
const PLAYI='<span class="play"><svg width="12" height="12" viewBox="0 0 24 24" fill="#fff"><path d="M7 4l13 8-13 8z"/></svg></span>';
const TK='<svg class="tk blue" width="16" height="11" viewBox="0 0 16 11" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1 6l3 3 6-7M6 9l1 1 6-8"/></svg>';
const exAI=(c,tm,u,r,k,ic,bg)=>'<div class="m it" data-t="0">'+c+'<time>'+tm+'</time></div><span class="aitag it" data-t="900"><i></i>'+u+'</span><div class="m me rep it" data-t="1600"><div class="dots"><i></i><i></i><i></i></div><div class="t"><span style="display:block;font-size:11px;font-weight:700;color:#0b5d4f;margin-bottom:2px">Kakaji</span>'+r+'<time>'+tm+' '+TK+'</time></div></div><div class="cardm ok it" data-t="3600"><span class="ic" style="background:'+(bg||"#25D366")+';color:#fff">'+(ic||"✓")+'</span>'+k+'</div>';
const EX=[
 {l:"Salon",k:"bz1",n:"Priya",a:"P",d:7200,h:exAI('<div class="vn">'+PLAYI+'<span class="wave">'+WV(18)+'</span>0:12</div><div class="vt">“Bhaiya, kal appointment milega kya?”</div>',"9:41 pm","Kakaji understood: voice note, appointment","Ji haan, kal 11 baje free hai. Book kar diya 👍","Booked · Reminder set","⏰","#F4A62A")},
 {l:"Real Estate",k:"bz4",n:"Rohit",a:"R",d:7200,h:exAI("2BHK Wardha Road, Sunday site visit ho sakta hai?","6:20 pm","Kakaji understood: site visit","Haan ji, ₹48 lakh se start. Sunday 11 AM visit fix kiya 📍","Visit booked · Sun 11 AM")},
 {l:"Clinic",k:"bz2",n:"Meena",a:"M",d:7200,h:exAI("Doctor sahab kal available hain?","8:05 pm","Kakaji understood: appointment","Ji, kal 10:30 AM slot free hai. Book kar diya.","Appointment booked · Reminder set","⏰","#F4A62A")},
 {l:"Coaching",k:"bz0",n:"Arjun",a:"A",d:7200,h:exAI("Class 10 maths batch ki fees kitni hai?","7:40 pm","Kakaji understood: fees question","₹2,500/month. Kal 5 PM free demo class hai, aaoge?","Follow-up set · Demo tomorrow")}];
(()=>{const box=$("#hero"),lbl=$("#exLbl"),scr=$("#exScreen"),dw=$("#exDots");let cur=0,T0=[],paused=false,pending=false,rt,vis=false,x0=null;
 dw.innerHTML=EX.map((e,i)=>'<button role="tab" aria-selected="'+(i?"false":"true")+'" aria-label="Sample chat '+(i+1)+': '+e.l+'"></button>').join("");
 const dots=[...dw.children];
 const at=(ms,f)=>T0.push(setTimeout(f,ms)),clr=()=>{T0.forEach(clearTimeout);T0=[]};
 function fill(i){const e=EX[i];box.innerHTML=e.h;lbl.dataset.k=e.k;lbl.textContent=T[LANG0][e.k];$("#exName").textContent=e.n;$("#exAv").textContent=e.a;dots.forEach((d,k)=>d.setAttribute("aria-selected",k===i));
}
 function run(i){const e=EX[i],items=[...box.querySelectorAll(".it")];
  if(RM){items.forEach(x=>x.classList.add("on","txt"));return}
  items.forEach(x=>{const t=+x.dataset.t;at(t,()=>x.classList.add("on"));if(x.classList.contains("rep"))at(t+1000,()=>x.classList.add("txt"))});
  at(e.d,()=>{if(paused)pending=true;else go(cur+1)})}
 function go(i){clr();pending=false;i=(i+EX.length)%EX.length;cur=i;
  if(RM){fill(i);run(i);return}
  box.classList.add("out");lbl.classList.add("out");
  at(450,()=>{fill(i);box.classList.remove("out");lbl.classList.remove("out");if(vis)run(i)})}
 function hold(){paused=true;clearTimeout(rt);rt=setTimeout(()=>{paused=false;if(pending)go(cur+1)},5000)}
 dots.forEach((d,i)=>d.addEventListener("click",()=>{hold();go(i)}));
 scr.addEventListener("pointerdown",ev=>{hold();x0=ev.clientX});
 scr.addEventListener("pointerup",ev=>{if(x0===null)return;const dx=ev.clientX-x0;x0=null;if(Math.abs(dx)>40)go(cur+(dx<0?1:-1))});
 scr.addEventListener("pointercancel",()=>{x0=null});
 scr.addEventListener("touchstart",ev=>{hold();x0=ev.touches[0].clientX},{passive:true});
 scr.addEventListener("touchend",ev=>{if(x0===null)return;const dx=ev.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40)go(cur+(dx<0?1:-1))});
 fill(0);if(RM){run(0);return}
 new IntersectionObserver(es=>es.forEach(en=>{vis=en.isIntersecting;if(vis){clr();fill(cur);run(cur)}else clr()}),{threshold:.3}).observe(scr)})();

/* ---- what you get: outcome cards ---- */
const OC=[
 ['<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',"Every enquiry answered instantly",'<div class="m">Price kya hai?</div><div class="m me">₹300. Aaj 6 PM free hai.</div><span class="mt" data-k="ocm0">⚡ Instant reply</span>'],
 ['<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 20a2 2 0 004 0"/>',"Follow-up never forgotten",'<div class="cardm"><span class="ic" style="background:#FFF4D6">⏰</span>Rahul · follow-up 10 AM</div><span class="mt" data-k="ocm1">On your list every morning</span>'],
 ['<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',"Reminders sent automatically",'<div class="m me">Reminder: kal 10:30 AM appointment 🙂</div><span class="mt" data-k="ocm2">✓✓ Delivered</span>'],
 ['<path d="M3 11v2a1 1 0 001 1h2l5 4V6L6 10H4a1 1 0 00-1 1z"/><path d="M15 9a4 4 0 010 6M18 6a8 8 0 010 12"/>',"Offers sent to old customers",'<div class="m me">🎉 Diwali offer: 20% off this week</div><span class="mt" data-k="ocm3">Only to opted-in customers</span>'],
 ['<path d="M3 13l3-8h12l3 8v6H3z"/><path d="M3 13h5l1 2h6l1-2h5"/>',"All chats in one place",'<div class="avs"><i style="background:#F9DC8B">R</i><i style="background:#BDEBCB">S</i><i style="background:#BFE3F7">A</i><b data-k="ocm4">One inbox, whole team</b></div>'],
 ['<path d="M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.5 2.5-2.5-2.5z"/>',"Setup done for you",'<div class="cardm ok"><span class="ic" style="background:#25D366;color:#fff">✓</span><span data-k="occ5">WhatsApp number connected</span></div><span class="mt" data-k="ocm5">We set it up on one call</span>']];
$("#ocRow").innerHTML=OC.map(([i,t,v],k)=>'<article class="oc" style="--d:'+(k%3*.12)+'s"><div class="oc-top"><div class="oci">'+svg(i)+'</div><h3 data-k="oc'+k+'">'+t+'</h3><span class="ck">'+tick+'</span></div><div class="ocv" aria-hidden="true">'+v+'</div></article>').join("");

const ro2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");ro2.unobserve(e.target)}}),{threshold:.05});
$$(".oc").forEach(e=>RM?e.classList.add("in"):ro2.observe(e));
(()=>{const row=$("#ocRow"),pd=$("#ocDots");pd.innerHTML=OC.map(()=>'<i></i>').join("");const ds=[...pd.children];const upd=()=>{const w=row.firstElementChild.offsetWidth+14;const i=Math.min(OC.length-1,Math.round(row.scrollLeft/w));ds.forEach((d,k)=>d.classList.toggle("on",k===i))};row.addEventListener("scroll",upd,{passive:true});upd()})();

/* count up */
const cu=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cu.unobserve(e.target);e.target.querySelectorAll(".num").forEach(n=>{const to=+n.dataset.n,x=n.dataset.x||"";if(RM){n.textContent=to.toLocaleString("en-IN")+x;return}const t0=performance.now();const f=now=>{const p=Math.min(1,(now-t0)/900);n.textContent=Math.round(to*(1-(1-p)**3)).toLocaleString("en-IN")+x;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}),{threshold:.4});
cu.observe($("#trust"));
/* language + pricing */
let lang="en",bill="m";
const fmt=n=>"₹"+n.toLocaleString("en-IN");
const waUrl=()=>"https://wa.me/919699626418?text="+encodeURIComponent(T[lang].wa);
const suf=t=>({m:t.pm,q:t.pq,y:t.py})[bill];
const STW="https://wa.me/919699626418?text="+encodeURIComponent("Hi, I want to start with the FolloUp Starter plan"),ENW="https://wa.me/919699626418?text="+encodeURIComponent("Hi, I want to talk about the FolloUp Enterprise plan");
const NAG="https://wa.me/919699626418?text="+encodeURIComponent("Hi, I want the Nagpur 50 offer at ₹999 with free installation");
function plans(){const t=T[lang],[st,pro,en]=P,v=pro.p[bill],w=pro.was[bill],arr=' →';
$("#plans").innerHTML='<div class="pro"><span class="pbadge">★ NAGPUR 50 · '+t.oH+'</span><h3>'+pro.n+'</h3><div class="prow"><s aria-label="Regular price">'+fmt(w)+'</s><span class="pv" data-i="1">'+fmt(v)+'</span></div><p class="per"><span class="off">'+Math.round((1-v/w)*100)+'% '+t.off+'</span>'+t["per"+bill]+'</p><ul>'+pro.f.map(x=>'<li>'+tick+'<span>'+t[x]+'</span></li>').join("")+'</ul><a class="btn" id="nagpur" href="'+NAG+'" target="_blank" rel="noopener">'+t.oB+arr+'</a><p class="pnote">'+t.oL+'</p></div>'
+'<div class="mini"><div class="mp"><span class="pn">'+st.n+'</span><div class="pb">'+t.free+'</div><span class="pf">'+t[st.f[0]]+'</span><a class="btn b-ghost" href="'+STW+'" target="_blank" rel="noopener">'+t.cS+arr+'</a></div><div class="mp"><span class="pn">'+en.n+'</span><div class="pb"><span class="pv" data-i="2">'+fmt(en.p[bill])+'</span><small>'+suf(t)+'</small></div><span class="pf">'+t[en.f[0]]+'</span><a class="btn b-teal" href="'+ENW+'" target="_blank" rel="noopener">'+t.c2+arr+'</a></div></div>'}
function animPrices(from){$$(".pv").forEach(el=>{const p=P[+el.dataset.i],a=p.p[from],b=p.p[bill];if(RM||!a||!b||a===b)return;const t0=performance.now();const f=now=>{const k=Math.min(1,(now-t0)/450);el.textContent=fmt(Math.round(a+(b-a)*(1-(1-k)**3)));if(k<1)requestAnimationFrame(f);else el.textContent=fmt(b)};requestAnimationFrame(f)})}
function knob(){const b=$('.tog button[data-b="'+bill+'"]'),k=$("#knob");if(!b||!k)return;k.style.left=b.offsetLeft+"px";k.style.width=b.offsetWidth+"px"}
function setBill(b){if(b===bill)return;const was=bill;bill=b;$$(".tog button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.b===b));plans();animPrices(was);knob()}
$$(".tog button").forEach(x=>x.addEventListener("click",()=>setBill(x.dataset.b)));
function setLang(l,silent){lang=l;LANG0=l;document.documentElement.lang=l;$$("[data-k]").forEach(e=>{const v=T[l][e.dataset.k];if(v)e.textContent=v});$$(".lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===l));$$(".wa-link").forEach(a=>a.href=waUrl());plans();knob();if(!silent)onLang(l);}
$$(".lang button").forEach(b=>b.addEventListener("click",()=>setLang(b.dataset.l)));
setLang(T[initial]?initial:"en",true);
addEventListener("resize",knob);document.fonts&&document.fonts.ready.then(()=>{if(alive)knob()});
}

return () => {
  alive = false;
  _t.forEach((id) => window.clearTimeout(id));
  _o.forEach((o) => o.disconnect());
  _l.forEach(([ev, f, o]) => window.removeEventListener(ev, f, o));
};
}
