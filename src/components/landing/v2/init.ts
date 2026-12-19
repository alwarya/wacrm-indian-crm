/* eslint-disable */
// @ts-nocheck
/**
 * Runtime for the approved landing page (Dec 2026): hero sample chats,
 * pricing savings calculator, EN / हिं / मरा switch, reveal and count-up animations.
 * Ported as-is from the approved preview; everything is scoped to `root`,
 * and the returned function stops every timer, observer and listener.
 */
import COPY from "./copy.json";
import { WHATSAPP_DEMO_URL } from "@/lib/legal/business";
import { CHAT_STEPS, inr, PLANS, REFERRAL_SHOP_STEPS, referralMonthly, savingPercent, savingsFor } from "./savings";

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
const Q=[["Will my number get banned?","Official Meta API. Opted-in offers only."],["Keep my existing number?","Usually yes. App 2.24.17 or newer."],["How long is setup?","One call. Live same day."],["Which languages?","Hindi, Marathi, English, Hinglish."],["What if I stop?","Cancel anytime. Your plan runs till the end of the period you paid for."],["Is there a free plan?","Yes. Free for 15 days, no card needed."]];

const BZ=[["Pharmacy",3],["Real Estate",4],["Restaurant",6],["Gym",7],["Services",8],["Repair",9],["Jewellery",11],["Furniture",12],["Travel",13],["Events",14]];
$("#bizGrid").innerHTML=BZ.map(([n,idx],k)=>'<div class="bz rv" style="--d:'+(k*.04).toFixed(2)+'s"><b data-k="bz'+idx+'">'+(T[LANG0]["bz"+idx]||n)+'</b></div>').join("");
$("#faqList").innerHTML=[["q0","a0"],["q1","a1"],["qPay","aPay"],["qTop","aTop"],["q2","a2"],["q3","a3"],["q5","a5"],["q4","a4"]].map(([qk,ak],i)=>'<details'+(i===0?" open":"")+'><summary data-k="'+qk+'">'+(T[LANG0][qk]||"")+'</summary><p data-k="'+ak+'">'+(T[LANG0][ak]||"")+'</p></details>').join("");
/* Old vs New enquiry toggle */
const cmpOld=$("#cmpOld"),cmpNew=$("#cmpNew");
$$(".cmp-tog button").forEach(btn=>btn.addEventListener("click",()=>{
  const mode=btn.dataset.cmp;
  $$(".cmp-tog button").forEach(b=>b.setAttribute("aria-selected",b===btn));
  if(cmpOld)cmpOld.hidden=mode!=="old";
  if(cmpNew)cmpNew.hidden=mode!=="new";
}));
/* Business category tabs */
let btIdx=0;
function setBizTab(i){
  btIdx=i;
  $$(".bztabs button").forEach(b=>b.setAttribute("aria-selected",+b.dataset.bt===i));
  const tEl=$("#bzCardT"),dEl=$("#bzCardD"),rEl=$("#bzCardR");
  if(tEl){tEl.dataset.k="bt"+i+"T";tEl.textContent=T[LANG0]["bt"+i+"T"]||""}
  if(dEl){dEl.dataset.k="bt"+i+"D";dEl.textContent=T[LANG0]["bt"+i+"D"]||""}
  if(rEl){rEl.dataset.k="bt"+i+"R";rEl.textContent=T[LANG0]["bt"+i+"R"]||""}
}
$$(".bztabs button").forEach(b=>b.addEventListener("click",()=>setBizTab(+b.dataset.bt)));
/* reveal on scroll */
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");ro.unobserve(e.target)}}),{threshold:.2});
$$(".rv").forEach(e=>RM?e.classList.add("in"):ro.observe(e));
/* ---- hero: 4 sample chats in one phone ---- */
const WV=n=>Array.from({length:n},(_,i)=>'<i style="--i:'+i+'"></i>').join("");
const PLAYI='<span class="play"><svg width="12" height="12" viewBox="0 0 24 24" fill="#fff"><path d="M7 4l13 8-13 8z"/></svg></span>';
const TK='<svg class="tk blue" width="16" height="11" viewBox="0 0 16 11" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M1 6l3 3 6-7M6 9l1 1 6-8"/></svg>';
const exChat=(tm,turns,tag,k,ic,bg)=>{
 let t=0,h="",tagged=false;
 turns.forEach(([who,txt])=>{
  const isK=who==="k";
  if(isK){
   if(!tagged&&tag){
    h+='<span class="aitag it" data-t="'+t+'"><i></i>'+tag+'</span>';
    t+=550;
    tagged=true;
   }
   h+='<div class="m me rep it" data-t="'+t+'"><div class="dots"><i></i><i></i><i></i></div><div class="t">'+txt+'<time>'+tm+' '+TK+'</time></div></div>';
   t+=1350;
  }else{
   h+='<div class="m it" data-t="'+t+'">'+txt+'<time>'+tm+'</time></div>';
   t+=650;
  }
 });
 h+='<div class="cardm ok it" data-t="'+t+'"><span class="ic" style="background:'+(bg||"#25D366")+';color:#fff">'+(ic||"✓")+'</span>'+k+'</div>';
 return{h,d:t+2600};
};
const EX=[
 {l:"Text · Coaching",k:"hs_s1Chip",ck:"hs_s1Cap",n:"Sharma Classes",a:"S",bg:"linear-gradient(135deg,#1D4ED8,#3B82F6)",ic:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/></svg>',...exChat("10:15 am",[
  ["k","Namaste, main Kaka, Sharma Classes se. Aapne fees puchi thi, kal 11 baje free demo hai, book kar du?"],
  ["c","Fees kitni hai?"],
  ["k","₹15,000 poora course, 3 installment me de sakte ho. Demo kal 11 baje pakka karu?"],
  ["c","Ha kar do"],
 ],"","Demo booked · Reminder set","⏰","#F4A62A")},
 {l:"Voice Note · Medical",k:"hs_s2Chip",ck:"hs_s2Cap",n:"Meera Medical",a:"M",bg:"linear-gradient(135deg,#DC2626,#EF4444)",ic:'<svg viewBox="0 0 24 24" width="18" height="18" fill="#fff"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z"/></svg>',...exChat("8:05 pm",[
  ["c",'<div class="hc-vn"><span class="hc-vn-row">'+PLAYI+'<span class="wv">'+WV(14)+'</span><span class="hc-dur">0:14</span></span><span class="hc-tr">&ldquo;Bhaiya BP wali dawai khatam ho gayi, kal bhej dena&rdquo;</span></div>'],
  ["k","Ji, wahi wali kal subah bhej deta hu. Address purana wala hi hai na?"],
  ["c","Ha wahi hai, paisa UPI kar dunga"],
  ["k","Theek hai ji, bhej ke UPI link bhej dunga"],
 ],"","Voice note samjha · Order confirm","✓","#25D366")},
 {l:"Photo · Printing",k:"hs_s3Chip",ck:"hs_s3Cap",n:"Gupta Printing",a:"G",bg:"linear-gradient(135deg,#D97706,#F59E0B)",ic:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M6 17h12v4H6z"/></svg>',...exChat("4:20 pm",[
  ["c",'<div class="hc-vc"><strong>Rahul Sharma</strong><span>+91 98XXX XXXXX</span><i></i></div><span class="hc-cap">Isi design me 500 card, sirf number change hoga</span>'],
  ["k","Ji, design mil gaya. Naam Rahul Sharma hi rahega na?"],
  ["c","Ha, naya number bhej raha hu"],
  ["k","Done ji, 500 card ₹450 me kal shaam tak ready"],
 ],"","Photo padha · Rate de diya","✓","#25D366")},
 {l:"Mol-bhaav · Kirana",k:"hs_s4Chip",ck:"hs_s4Cap",n:"Patel Kirana",a:"P",bg:"linear-gradient(135deg,#047857,#10B981)",ic:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 10h14l-1.5 9h-11L5 10z"/><path d="M9 10V7a3 3 0 016 0v3"/></svg>',...exChat("6:42 pm",[
  ["c","Bhaiya sarso tel ₹740 zyada hai, ₹650 me de do. Dusri dukaan sasta de rahi hai"],
  ["k","Ji ye wala quality me best hai. Aapke liye ₹700 last kar deta hu, delivery bhi free"],
  ["c","680 final karo"],
  ["k","700 se kam owner mana karte hai ji, ye mera last hai. Pack karu?"],
  ["c","Theek hai bhej do"],
 ],"","₹700 me deal pakki · Margin safe","✓","#25D366")}];
(()=>{const box=$("#hero"),lbl=$("#exLbl"),scr=$("#exScreen"),dw=$("#exDots");let cur=0,T0=[],paused=false,pending=false,rt,vis=false,x0=null;
 dw.innerHTML=EX.map((e,i)=>'<button role="tab" aria-selected="'+(i?"false":"true")+'" aria-label="Sample chat '+(i+1)+': '+e.l+'"></button>').join("");
 const dots=[...dw.children];
 const at=(ms,f)=>T0.push(setTimeout(f,ms)),clr=()=>{T0.forEach(clearTimeout);T0=[]};
 function fill(i){const e=EX[i];box.innerHTML=e.h;lbl.dataset.k=e.k;lbl.textContent=T[LANG0][e.k]||e.l;$("#exName").textContent=e.n;const av=$("#exAv");if(av){av.style.background=e.bg||"#0B5D4F";av.innerHTML=e.ic||e.a}const cap=$(".sample");if(cap){cap.dataset.k=e.ck;cap.textContent=T[LANG0][e.ck]||""}dots.forEach((d,k)=>d.setAttribute("aria-selected",k===i));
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
const cu=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cu.unobserve(e.target);e.target.querySelectorAll(".num").forEach(n=>{if(n.dataset.n==null)return;const to=+n.dataset.n,x=n.dataset.x||"";if(RM){n.textContent=to.toLocaleString("en-IN")+x;return}const t0=performance.now();const f=now=>{const p=Math.min(1,(now-t0)/900);n.textContent=Math.round(to*(1-(1-p)**3)).toLocaleString("en-IN")+x;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}),{threshold:.4});
cu.observe($("#trust"));
/* language + pricing */
let lang="en";
const waUrl=()=>WHATSAPP_DEMO_URL+"?text="+encodeURIComponent(T[lang].wa);
/* number tween: rolls a number from what is shown to `to`, ease-out, cancels a running roll */
const ease=p=>1-(1-p)**3;
function tw(el,to,f=inr,ms=700){if(!el)return;window.cancelAnimationFrame(el._r);const from=el._c!=null?el._c:+(el.textContent.replace(/[^\d]/g,"")||0);el._c=to;if(RM||from===to){el.textContent=f(to);return}const lr=el.closest("[aria-live]");lr&&lr.setAttribute("aria-busy","true");const t0=performance.now();const st=now=>{const p=Math.min(1,(now-t0)/ms);const v=Math.round(from+(to-from)*ease(p));el._c=v;el.textContent=f(v);if(p<1)el._r=requestAnimationFrame(st);else{el._c=to;lr&&lr.removeAttribute("aria-busy")}};el._r=requestAnimationFrame(st)}
const setKey=(el,k)=>{if(!el)return;el.dataset.k=k;el.textContent=T[lang][k]};
/* pricing table: pick a plan, monthly / yearly, column and row highlight */
const WA=WHATSAPP_DEMO_URL+"?text=";
const PT=$("#ptw"),TG=$("#ptTog");let per="m",sel=1;
function knob(){if(!TG)return;const b=TG.querySelector("[aria-pressed=true]"),k=TG.querySelector(".knob");if(b&&k){k.style.left=b.offsetLeft+"px";k.style.width=b.offsetWidth+"px"}}
function ptCta(){if(!PT)return;const P=PLANS[sel],btn=$("#ptBtn"),lab=btn.firstElementChild;$("#ptName").textContent=P.name;tw($("#ptPrice"),per==="y"?P.yearly:P.monthly);setKey($("#ptPer"),sel===0?"prForever":per==="y"?"prPerY":"prPerM");
if(sel===0){btn.href="/signup";btn.className="btn b-ghost";btn.removeAttribute("target");btn.removeAttribute("rel");setKey(lab,"prCtaFree")}else{btn.href=WA+encodeURIComponent("Hi, I want a demo of the FolloUp "+P.name+" plan ("+inr(per==="y"?P.yearly:P.monthly)+(per==="y"?"/year":"/month")+")");btn.className="btn b-acc";btn.target="_blank";btn.rel="noopener";setKey(lab,"prCtaDemo")}}
if(PT){PT.addEventListener("click",e=>{const c=e.target.closest("[data-c]");if(!c)return;sel=+c.dataset.c;PT.dataset.col=sel;$$("#ptw thead button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.c===sel));ptCta()});
PT.addEventListener("mouseover",e=>{const c=e.target.closest("[data-c]");PT.dataset.hov=c?c.dataset.c:""});
PT.addEventListener("mouseleave",()=>{PT.dataset.hov=""})}
if(TG){TG.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{per=b.dataset.b;TG.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));knob();
$$("#ptw [data-p]").forEach(el=>{const P=PLANS[+el.dataset.p];tw(el,per==="y"?P.yearly:P.monthly)});$$("#ptw .pper").forEach(el=>setKey(el,per==="y"?"prPerY":"prPerM"));ptCta()}));
addEventListener("resize",knob);document.fonts&&document.fonts.ready.then(()=>{if(alive)knob()})}
/* savings calculator (pricing section) */
const calcSel=$("#calcChats");
function calcTxt(){if(calcSel)calcSel.setAttribute("aria-valuetext",CHAT_STEPS[+calcSel.value].toLocaleString("en-IN")+" "+T[lang].calcUnit)}
function calc(){if(!calcSel)return;const c=CHAT_STEPS[+calcSel.value],s=savingsFor(c),p=savingPercent(c);tw($("#calcN"),c,n=>n.toLocaleString("en-IN"));tw($("#calcOther"),s.other);tw($("#calcUs"),s.folloup);tw($("#calcSaveM"),s.monthly);tw($("#calcSaveY"),s.yearly);tw($("#calcPct"),p,n=>n+"%");$("#calcBar").style.width=p+"%";calcTxt()}
calcSel&&calcSel.addEventListener("input",calc);
/* referral: shop picker and a one-time count-up when the section comes into view */
let ri=REFERRAL_SHOP_STEPS.indexOf(10);
const rMinus=$("#refMinus"),rPlus=$("#refPlus");
function refUpd(){const n=REFERRAL_SHOP_STEPS[ri];tw($("#refN"),n,String);tw($("#refEarn"),referralMonthly(n));if(rMinus)rMinus.setAttribute("aria-disabled",ri===0);if(rPlus)rPlus.setAttribute("aria-disabled",ri===REFERRAL_SHOP_STEPS.length-1)}
rMinus&&rMinus.addEventListener("click",()=>{if(ri>0){ri--;refUpd()}});
rPlus&&rPlus.addEventListener("click",()=>{if(ri<REFERRAL_SHOP_STEPS.length-1){ri++;refUpd()}});
if(rMinus)refUpd();
const RF=$("#referral");
if(RF&&!RM){const rn=[...RF.querySelectorAll(".rn"),$("#refEarn")].filter(Boolean);rn.forEach(n=>{n._t=+(n.dataset.n||0);n._c=0;n.textContent=inr(0)});
const ro3=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;ro3.disconnect();rn.forEach(n=>tw(n,n.id==="refEarn"?referralMonthly(REFERRAL_SHOP_STEPS[ri]):n._t,inr,900))}),{threshold:.35});ro3.observe(RF)}
function setLang(l,silent){lang=l;LANG0=l;document.documentElement.lang=l;$$("[data-k]").forEach(e=>{const v=T[l][e.dataset.k];if(v)e.textContent=v});$$(".lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===l));$$(".wa-link").forEach(a=>a.href=waUrl());calcTxt();knob();if(!silent)onLang(l);}
$$(".lang button").forEach(b=>b.addEventListener("click",()=>setLang(b.dataset.l)));
setLang(T[initial]?initial:"en",true);
calc();
}

return () => {
  alive = false;
  _t.forEach((id) => window.clearTimeout(id));
  _o.forEach((o) => o.disconnect());
  _l.forEach(([ev, f, o]) => window.removeEventListener(ev, f, o));
};
}
