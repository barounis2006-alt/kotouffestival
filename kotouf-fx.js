(function(){"use strict";
var D=document,$=function(s){return D.querySelector(s)},$$=function(s){return Array.prototype.slice.call(D.querySelectorAll(s))},G=window.gsap,RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
var SCENE=`<svg id="kfx-scene" viewBox="-260 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs>
 <linearGradient id="kfx-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc7e4"/><stop offset=".55" stop-color="#f9e6c8"/><stop offset="1" stop-color="#f6d3a4"/></linearGradient>
 <linearGradient id="kfx-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f78b4"/><stop offset="1" stop-color="#a9d3e6"/></linearGradient>
 <linearGradient id="kfx-mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf8" stop-opacity="0"/><stop offset="1" stop-color="#fffdf8" stop-opacity=".75"/></linearGradient>
 <radialGradient id="kfx-sun"><stop offset="0" stop-color="#fff6dc"/><stop offset="1" stop-color="#fff6dc" stop-opacity="0"/></radialGradient>
 <g id="kfx-c"><rect width="100" height="80" fill="#fffdf8"/><rect x="72" width="28" height="80" fill="#e6d8bd"/><path d="M36 80V52a14 14 0 0 1 28 0V80Z" fill="#1d4f91"/></g>
 <g id="kfx-d"><use href="#kfx-c"/><path d="M14 0a36 36 0 0 1 72 0Z" fill="#fffdf8"/><path d="M62 -35a36 36 0 0 1 24 35H62Z" fill="#e6d8bd"/></g>
 <g id="kfx-p"><path d="M0 0Q8-70 0-130" stroke="#6b4a2b" stroke-width="7" fill="none"/><g fill="#2f6b4f"><ellipse rx="46" ry="9" transform="translate(0,-130) rotate(-25)"/><ellipse rx="46" ry="9" transform="translate(0,-130) rotate(25)"/><ellipse rx="46" ry="9" transform="translate(0,-130) rotate(-70)"/><ellipse rx="46" ry="9" transform="translate(0,-130) rotate(70)"/></g></g>
</defs>
<rect width="1600" height="900" fill="url(#kfx-sky)"/>
<circle cx="1120" cy="330" r="190" fill="url(#kfx-sun)"/><circle cx="1120" cy="330" r="62" fill="#fff6dc"/>
<g id="kfx-far"><rect y="520" width="1600" height="140" fill="url(#kfx-sea)"/>
 <g transform="translate(300,545) scale(.5)"><use href="#kfx-c"/></g><g transform="translate(380,538) scale(.55)"><use href="#kfx-d" y="40"/></g><g transform="translate(560,548) scale(.45)"><use href="#kfx-c"/></g><g transform="translate(700,540) scale(.5)"><use href="#kfx-d" y="40"/></g><g transform="translate(900,546) scale(.5)"><use href="#kfx-c"/></g><g transform="translate(1030,538) scale(.55)"><use href="#kfx-d" y="40"/></g><g transform="translate(1220,548) scale(.45)"><use href="#kfx-c"/></g></g>
<rect y="560" width="1600" height="140" fill="url(#kfx-mist)"/>
<g id="kfx-mid"><rect y="640" width="1600" height="260" fill="#f1e2c4"/>
 <g transform="translate(250,590) scale(1.1)"><use href="#kfx-d" y="40"/></g><g transform="translate(450,610) scale(.9)"><use href="#kfx-c"/></g><g transform="translate(980,600) scale(1)"><use href="#kfx-d" y="40"/></g><g transform="translate(1180,612) scale(.9)"><use href="#kfx-c"/></g>
 <use href="#kfx-p" x="780" y="650"/><use href="#kfx-p" x="1380" y="660" transform="translate(0,0)"/></g>
<rect y="640" width="1600" height="120" fill="url(#kfx-mist)" opacity=".6"/>
<g id="kfx-near"><path d="M720 640L330 900H1270L880 640Z" fill="#ead6b2"/>
 <g transform="translate(560,640) scale(1.6)"><use href="#kfx-c"/></g><g transform="translate(850,610) scale(1.7)"><use href="#kfx-d" y="40"/></g></g>
<g id="kfx-arch"><path fill="#efe1c6" fill-rule="evenodd" d="M-1600 -1200H3200V2100H-1600Z M540 900V560A260 260 0 0 1 1060 560V900Z"/>
 <path d="M540 900V560A260 260 0 0 1 1060 560V900" fill="none" stroke="#1d4f91" stroke-width="16"/>
 <path d="M514 900V560A286 286 0 0 1 1086 560V900" fill="none" stroke="#fffdf8" stroke-width="10"/></g>
</svg>`;
/* ---------- Intro : portes qui s'ouvrent, puis zoom à travers l'arche (une fois par visite) ---------- */
var hero=$(".hero"),seen=false;try{seen=sessionStorage.getItem("kfx-intro")==="1"}catch(e){}
if(G&&!RM&&!seen&&hero){try{sessionStorage.setItem("kfx-intro","1")}catch(e){}
 var o=D.createElement("div");o.className="kfx-intro";o.setAttribute("role","dialog");o.setAttribute("aria-label","Introduction animée");
 o.innerHTML=SCENE+'<div class="kfx-title"><b>قطوف</b><span>Kotouf · Festival des Littératures du Sud</span></div><div class="kfx-doors"><div class="kfx-door l"><i>Ko</i></div><div class="kfx-door r"><i>touf</i></div></div><div class="kfx-veil"></div><button class="kfx-skip" type="button">Passer l\u2019intro</button>';
 D.body.appendChild(o);D.documentElement.classList.add("kfx-lock");
 if(innerWidth<760)o.querySelector("svg").setAttribute("viewBox","0 0 1600 900");
 var q=function(s){return o.querySelector(s)},blk=function(e){e.preventDefault();e.stopImmediatePropagation()},done=false,tl;
 addEventListener("wheel",blk,{capture:true,passive:false});addEventListener("touchmove",blk,{capture:true,passive:false});
 var els=".hero h1, .hero .lead, .hero-actions .btn, .hero .scroll-cue";
 var end=function(){if(done)return;done=true;tl&&tl.kill();
  removeEventListener("wheel",blk,{capture:true});removeEventListener("touchmove",blk,{capture:true});removeEventListener("keydown",esc);
  G.set(q(".kfx-veil"),{opacity:1});G.set(els,{opacity:0,y:24});
  G.to(o,{opacity:0,duration:.8,ease:"power2.out",onComplete:function(){o.remove();D.documentElement.classList.remove("kfx-lock");window.ScrollTrigger&&ScrollTrigger.refresh()}});
  G.to(els,{opacity:1,y:0,duration:1,stagger:.1,delay:.2,ease:"power3.out",clearProps:"transform,opacity"})};
 var esc=function(e){if(e.key==="Escape")end()};addEventListener("keydown",esc);
 o.addEventListener("click",end);q(".kfx-skip").addEventListener("click",function(e){e.stopPropagation();end()});
 var so="800 600";tl=G.timeline({onComplete:end});
 tl.from(q("svg"),{scale:1.12,duration:2.6,ease:"power2.out"},0)
  .to(q(".kfx-door.l"),{rotateY:-108,duration:1.9,ease:"power3.inOut"},.5)
  .to(q(".kfx-door.r"),{rotateY:108,duration:1.9,ease:"power3.inOut"},.5)
  .from(q(".kfx-title").children,{y:30,opacity:0,duration:1,stagger:.15,ease:"power3.out"},1.5)
  .to(q(".kfx-title"),{opacity:0,y:-40,duration:.5},3.3)
  .to(q("#kfx-far"),{scale:1.3,svgOrigin:so,ease:"none",duration:2.4},3.1)
  .to(q("#kfx-mid"),{scale:1.9,svgOrigin:so,ease:"none",duration:2.4},3.1)
  .to(q("#kfx-near"),{scale:3.2,svgOrigin:so,ease:"none",duration:2.4},3.1)
  .to(q("#kfx-arch"),{scale:6.5,svgOrigin:so,ease:"power1.in",duration:2.4},3.1)
  .to(q(".kfx-veil"),{opacity:1,duration:.7},4.9);
 setTimeout(end,9000)}
/* ---------- Menu « lens » ---------- */
var ul=$("#site-nav ul"),links=$$("#site-nav a");
if(ul&&links.length){var ring=D.createElement("i");ring.className="fxlens";ul.prepend(ring);
 var put=function(a,d){if(!a)return;var p={x:a.offsetLeft,y:a.offsetTop,width:a.offsetWidth,height:a.offsetHeight,duration:d==null?.45:d,ease:"back.out(1.5)"};G&&!RM?G.to(ring,p):Object.assign(ring.style,{transform:"translate("+p.x+"px,"+p.y+"px)",width:p.width+"px",height:p.height+"px"})};
 var cur=function(){return links.filter(function(a){return a.classList.contains("kfx-on")})[0]};
 var vis=function(v){ring.style.opacity=v};vis(0);
 links.forEach(function(a){a.addEventListener("mouseenter",function(){vis(1);put(a)});a.addEventListener("focus",function(){vis(1);put(a)})});
 ul.addEventListener("mouseleave",function(){var c=cur();c?put(c):vis(0)});
 addEventListener("resize",function(){put(cur(),0)});
 new MutationObserver(function(){var c=cur();if(c){vis(1);put(c)}}).observe(ul,{subtree:true,attributes:true,attributeFilter:["class"]})}
/* ---------- Suivi de section + sidebar en verre ---------- */
var S=[["accueil","Accueil"],["apropos","Chniya Hkeytou"],["activites","Activités"],["evenements","Événements"],["kotouf-programme","Programme"],["galerie","Galerie"],["actualites","Actualités"],["chiffres","Chiffres"],["don","Don"],["benevole","Bénévolat"],["contact","Contact"]];
var sb=D.createElement("aside");sb.id="fxsb";sb.setAttribute("aria-label","Navigation des sections");
var items=S.map(function(s){var a=D.createElement("a");a.href="#"+s[0];a.textContent=s[1];sb.appendChild(a);return a});D.body.appendChild(sb);
var tg=D.createElement("button");tg.id="fxsbt";tg.type="button";tg.setAttribute("aria-label","Ouvrir la navigation des sections");tg.textContent="\u2630";D.body.appendChild(tg);
tg.onclick=function(){sb.classList.toggle("open")};sb.addEventListener("click",function(e){if(e.target.tagName==="A")sb.classList.remove("open")});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var h="#"+e.target.id;
 items.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")===h)});links.forEach(function(a){a.classList.toggle("kfx-on",a.getAttribute("href")===h)})})},{rootMargin:"-45% 0px -50% 0px"});
S.forEach(function(s){var el=D.getElementById(s[0]);el&&io.observe(el)});
/* ---------- Bouton V2 : progression sur le vrai envoi du formulaire bénévole ---------- */
var f=$("#volunteer-form"),b=f&&f.querySelector('button[type="submit"]'),ok=$("#form-success"),er=$("#form-error");
if(b&&G&&!RM){b.classList.add("kfx-up");var st={p:0},tw,set=function(){b.style.setProperty("--p",st.p+"%")};
 var reset=function(){tw&&tw.kill();b.classList.remove("busy","done");st.p=0;set()};
 f.addEventListener("submit",function(){if(!f.checkValidity())return;reset();b.classList.add("busy");tw=G.to(st,{p:85,duration:2.6,ease:"power1.out",onUpdate:set})});
 if(ok)new MutationObserver(function(){if(ok.classList.contains("show")){tw&&tw.kill();G.to(st,{p:100,duration:.3,onUpdate:set,onComplete:function(){b.classList.remove("busy");b.classList.add("done");setTimeout(reset,1800)}})}}).observe(ok,{attributes:true,attributeFilter:["class"]});
 if(er)new MutationObserver(function(){if(er.classList.contains("show"))reset()}).observe(er,{attributes:true,attributeFilter:["class"]})}
/* ---------- Dashboard V63 : chiffres comptés depuis le contenu réel du site ---------- */
var dash=$("#chiffres");
if(dash){var cnt={gal:$$(".gal-item").length,prog:$$(".prog-event-card").length,act:$$("#activites .activ-top").length};
 Object.keys(cnt).forEach(function(k){var el=dash.querySelector('[data-k="'+k+'"]');if(el&&cnt[k]>0)el.setAttribute("data-n",cnt[k]),el.textContent=cnt[k]});
 var days=$$("[data-day]").map(function(d){return{l:d.getAttribute("data-day"),n:d.querySelectorAll(".prog-event-card").length}}).filter(function(d){return d.n>0}),box=dash.querySelector(".nbar");
 if(box){if(days.length){var mx=Math.max.apply(null,days.map(function(d){return d.n}));
  box.innerHTML=days.map(function(d){return"<div><small>Journée du "+d.l+" · "+d.n+" séances</small><span><i data-w=\""+Math.round(d.n/mx*100)+"\"></i></span></div>"}).join("")}else box.remove()}
 $$("#chiffres .nbar i").forEach(function(i){i.style.width=i.dataset.w+"%"});
 if(G&&!RM){var ran=false,io2=new IntersectionObserver(function(es){if(!es[0].isIntersecting||ran)return;ran=true;io2.disconnect();
  G.from(dash.querySelectorAll(".ndc"),{y:28,opacity:0,duration:.7,stagger:.09,ease:"power3.out",clearProps:"transform,opacity"});
  G.from(dash.querySelectorAll(".nbar i"),{scaleX:0,transformOrigin:"0 50%",duration:1.1,delay:.3,stagger:.1,ease:"power3.out"});
  $$("#chiffres [data-n]").forEach(function(el){var v={n:0},t=+el.getAttribute("data-n");G.to(v,{n:t,duration:1.4,ease:"power2.out",onUpdate:function(){el.textContent=Math.round(v.n)}})})},{threshold:.2});io2.observe(dash)}}
})();
