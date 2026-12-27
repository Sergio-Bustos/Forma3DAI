document.documentElement.classList.add('js');
(()=>{
var $=(s,e)=>(e||document).querySelector(s),$$=(s,e)=>Array.prototype.slice.call((e||document).querySelectorAll(s));
var guarda=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},lee=(k,d)=>{try{var a=localStorage.getItem(k);return a===null?d:a}catch(e){return d}};
var seguro=f=>{try{f()}catch(e){window.console&&console.warn(e)}};
var RED=(()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}})();
var esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

var tAv;function aviso(t){seguro(()=>{var e=$("#aviso");e.textContent=t;e.classList.add("ve");clearTimeout(tAv);tAv=setTimeout(()=>e.classList.remove("ve"),2300)})}window.__aviso=aviso;

/* ---------- sonido: clic con buffer decodificado y whoosh de entrada ---------- */
var SON=lee("f3-son","1")!=="0",AC=null,BUF=null,AU=$("#clic-audio"),ult=0;
function ctx(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"})}catch(e){try{AC=new(window.AudioContext||window.webkitAudioContext)}catch(x){AC=null}}}return AC}
function desbloquea(){var c=ctx();if(c&&c.state!=="running"&&c.resume)try{c.resume()}catch(e){}}
function decodifica(c,url,fn){try{fetch(url).then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>{var p=c.decodeAudioData(b,ok,no);p&&p.then&&p.then(ok,no)})).then(fn).catch(()=>{})}catch(e){}}
function carga(){var c=ctx();if(!c||!AU)return;decodifica(c,AU.getAttribute("src"),b=>{BUF=b})}
function toca(v){var c=AC;if(c&&BUF){try{var s=c.createBufferSource();s.buffer=BUF;var g=c.createGain();g.gain.value=v==null?1:v;s.connect(g);g.connect(c.destination);s.start(0);return}catch(e){}}
  if(AU){try{AU.currentTime=0;AU.volume=v==null?1:v;var p=AU.play();p&&p.catch&&p.catch(()=>{})}catch(e){}}}
function suena(v){if(!SON)return;var c=ctx();
  if(c&&c.state!=="running"&&c.resume){try{var r=c.resume();r&&r.then?r.then(()=>toca(v),()=>toca(v)):toca(v)}catch(e){toca(v)}}else toca(v)}
function clicEntrada(run){var c=ctx(),ok=false;var go=()=>{if(ok)return;ok=true;if(SON)toca();run()};
  if(SON&&c&&c.state!=="running"&&c.resume){try{var r=c.resume();r&&r.then?r.then(go,go):go();setTimeout(go,250)}catch(e){go()}}else go()}
var WB=null;
function cargaW(){var c=ctx();if(!c)return;decodifica(c,"resources/sounds/whoosh.wav",b=>{WB=b})}
function woosh(){if(!SON)return;var c=AC;if(!c||!WB)return;var go=()=>{try{var s=c.createBufferSource();s.buffer=WB;var g=c.createGain();g.gain.value=1;s.connect(g);g.connect(c.destination);s.start(0)}catch(e){}};if(c.state!=="running"&&c.resume){try{var r=c.resume();r&&r.then?r.then(go,go):go()}catch(e){go()}}else go()}
carga();cargaW();
["pointerdown","touchstart","keydown"].forEach(t=>window.addEventListener(t,desbloquea,{passive:true}));
var esB=e=>{var t=e.target.closest&&e.target.closest("a,button,[role=button],label.btn,.tj");return t&&t.id!=="son"&&t.id!=="en-son"&&!t.classList.contains("snd")&&!t.disabled&&!t.closest("#en")?t:null};
var dn=null;
document.addEventListener("pointerdown",e=>{var run=AC&&AC.state==="running";desbloquea();var t=esB(e);dn=null;if(t&&(e.pointerType!=="mouse"||e.button===0)){if(run&&e.pointerType==="mouse"){ult=Date.now();suena()}else dn={x:e.clientX,y:e.clientY,t:Date.now(),el:t}}},{passive:true});
document.addEventListener("pointermove",e=>{if(dn&&Math.hypot(e.clientX-dn.x,e.clientY-dn.y)>10)dn=null},{passive:true});
document.addEventListener("pointercancel",()=>{dn=null},{passive:true});
document.addEventListener("pointerup",e=>{var d=dn;dn=null;if(d&&d.el.contains(e.target)&&Date.now()-d.t<800&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<=10){ult=Date.now();suena()}},{passive:true});
document.addEventListener("click",e=>{if(e.isTrusted&&e.detail===0&&esB(e)&&Date.now()-ult>600)suena()});

/* un solo interruptor de sonido, reflejado en todos los botones */
function syncSon(){seguro(()=>{
  var b=$("#son");b.setAttribute("aria-pressed",SON?"true":"false");
  var e=$("#en-son");if(e){e.setAttribute("aria-pressed",SON?"true":"false");$("span",e).textContent=SON?"Sonido activado":"Sonido desactivado"}
  $$(".snd").forEach(s=>{var u=$("use",s);u&&u.setAttribute("href",SON?"#i-son":"#i-mudo");var t=$("span",s);t&&(t.textContent="Sonido: "+(SON?"sí":"no"));s.setAttribute("aria-pressed",SON?"true":"false")})})}
function alterna(){SON=!SON;guarda("f3-son",SON?"1":"0");syncSon();if(SON)suena()}
seguro(()=>{$("#son").addEventListener("click",alterna);$$(".snd").forEach(s=>s.addEventListener("click",alterna));var e=$("#en-son");e&&e.addEventListener("click",alterna);syncSon()});

/* ---------- titular y brillo del cursor en portada ---------- */
seguro(()=>{
  var t=$("#pt-t"),w=t.textContent.trim().split(/\s+/),n=w.length;
  t.setAttribute("aria-label",t.textContent.trim());
  t.innerHTML=w.map((a,i)=>'<span class="pal" aria-hidden="true"><span style="--i:'+i+'"'+(i>=n-3?' class="rojo"':'')+'>'+a+'</span></span>').join(" ");
});
seguro(()=>{if(RED)return;var pt=$("#pt"),q=0,ev;pt.addEventListener("pointermove",e=>{if(e.pointerType==="touch")return;ev=e;if(q)return;q=requestAnimationFrame(()=>{q=0;var r=pt.getBoundingClientRect();pt.style.setProperty("--mx",(ev.clientX-r.left)+"px");pt.style.setProperty("--my",(ev.clientY-r.top)+"px")})},{passive:true})});

/* ---------- entrada: un cubo que se arma, se abre y deja pasar al sitio ---------- */
function listo(){document.body.classList.add("listo")}
var real=window.THREE?0:1;
window.__carga=(n,t)=>{real=Math.max(real,t?n/t:1)};
seguro(()=>{
  var en=$("#en");if(!en){listo();return}
  var bt=$("#en-abrir"),bar=$("#en-bar"),pct=$("#en-pct"),hecho=false,pronto=false,t0=performance.now(),vis=0;
  document.body.style.overflow="hidden";
  var dur=RED?300:2300;
  function lazo(t){
    var te=Math.min(1,(t-t0)/dur),meta=Math.min(te,real);
    if(t-t0>7000)meta=te;
    vis+=(meta-vis)*.16;if(meta>=1&&vis>.992)vis=1;
    bar.style.setProperty("--p",vis.toFixed(3));pct.textContent=Math.round(vis*100)+"%";
    if(vis<1){requestAnimationFrame(lazo);return}
    pronto=true;en.classList.add("pronto");bt.disabled=false;seguro(()=>bt.focus({preventScroll:true}));
  }
  requestAnimationFrame(lazo);
  function entra(){
    if(hecho||!pronto)return;hecho=true;bt.disabled=true;
    var T=RED?{l:0,f:450,r:800}:{l:700,f:1750,r:2150};
    clicEntrada(()=>{
      en.classList.add("abre");woosh();
      try{navigator.vibrate&&navigator.vibrate([30,20,60])}catch(e){}
      setTimeout(()=>{document.body.style.overflow=""},RED?0:600);
      setTimeout(listo,T.l);
      setTimeout(()=>en.classList.add("fin"),T.f);
      setTimeout(()=>{en.parentNode&&en.parentNode.removeChild(en)},T.r);
    });
  }
  bt.addEventListener("click",entra);
  $(".en-esc",en).addEventListener("click",entra);
  document.addEventListener("keydown",e=>{if(e.key==="Escape")entra()});
});
if(!$("#en"))listo();

/* ---------- cabecera: menú, ocultar al bajar, indicador y progreso ---------- */
var menuAbierto=false;
seguro(()=>{
  var m=$("#menu"),ab=$("#menu-abrir"),hd=$("#hd");
  var o=()=>{menuAbierto=true;m.hidden=false;ab.setAttribute("aria-expanded","true");ab.setAttribute("aria-label","Cerrar menú");document.body.style.overflow="hidden";hd.classList.remove("oculto");requestAnimationFrame(()=>requestAnimationFrame(()=>m.classList.add("abierto")))};
  var c=()=>{if(!menuAbierto)return;menuAbierto=false;m.classList.remove("abierto");ab.setAttribute("aria-expanded","false");ab.setAttribute("aria-label","Abrir menú");document.body.style.overflow="";setTimeout(()=>{if(!menuAbierto)m.hidden=true},320)};
  ab.addEventListener("click",()=>menuAbierto?c():o());
  $$("a,button[data-go]",m).forEach(a=>a.addEventListener("click",c));
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menuAbierto){c();ab.focus()}});
  window.matchMedia("(min-width:1000px)").addEventListener&&matchMedia("(min-width:1000px)").addEventListener("change",e=>{if(e.matches)c()});
  hd.addEventListener("focusin",()=>hd.classList.remove("oculto"));
});
var IDS=["#inicio","#galeria","#como-funciona","#caracteristicas"],tick=false,lastY=0;
function indicador(hover){seguro(()=>{
  var nav=$("#hd-nav"),ind=$("#hd-ind");if(!nav||!nav.offsetWidth)return;
  var a=hover||$("a.act",nav);if(!a){ind.style.opacity=0;return}
  ind.style.opacity=1;ind.style.width=a.offsetWidth+"px";ind.style.transform="translateX("+a.offsetLeft+"px)"})}
function alScroll(){
  tick=false;var y=window.scrollY,h=window.innerHeight,tope=document.documentElement.scrollHeight-h;
  var hd=$("#hd");hd.classList.toggle("fijo",y>40);
  if(!menuAbierto&&!document.body.classList.contains("en-st")){if(y>lastY+8&&y>260)hd.classList.add("oculto");else if(y<lastY-6||y<120)hd.classList.remove("oculto")}
  lastY=y;
  var pg=$("#prog");if(pg)pg.style.setProperty("--sp",(y/Math.max(1,tope)).toFixed(4));
  var a=IDS[0];IDS.forEach(id=>{var s=$(id);if(s&&id!=="#inicio"&&s.getBoundingClientRect().top<h*.4)a=id});
  if(tope>0&&y>=tope-4)a=IDS[IDS.length-1];
  var cambio=false;
  $$("#hd-nav a,#menu nav a").forEach(l=>{var on=l.getAttribute("href")===a;if(on&&!l.classList.contains("act"))cambio=true;l.classList.toggle("act",on);on?l.setAttribute("aria-current","true"):l.removeAttribute("aria-current")});
  if(cambio)indicador();
}
window.addEventListener("scroll",()=>{if(!tick){tick=true;requestAnimationFrame(alScroll)}},{passive:true});
window.addEventListener("resize",()=>indicador(),{passive:true});
seguro(()=>{alScroll();indicador();document.fonts&&document.fonts.ready.then(()=>indicador());
  $$("#hd-nav a").forEach(a=>{a.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")indicador(a)});a.addEventListener("pointerleave",()=>indicador())})});
seguro(()=>{$("#anio").textContent=new Date().getFullYear()});

/* ---------- cinta, aparición y luz del cursor ---------- */
seguro(()=>{var n=["Automóvil","Silla","Lámpara","Auriculares","Robot","Cámara","Objeto decorativo","Mesa con estante","Visor GLB","Carga local","Exportar GLB"],h=n.map(x=>"<span>"+x+"</span>").join("");$("#cinta").innerHTML=h+h});
var io=null;
function observa(els){seguro(()=>{
  els.forEach(e=>{if(!e.classList.contains("rev")&&!e.classList.contains("rv"))e.classList.add("rev")});
  if(!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("vis"));return}
  if(!io)io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("vis");io.unobserve(x.target)}}),{rootMargin:"0px 0px -6% 0px",threshold:.05});
  els.forEach(e=>io.observe(e))})}
observa($$(".cab,.paso,.feat,.ct-grid>*"));
(()=>{var q=0,ev;
  document.addEventListener("pointermove",e=>{if(e.pointerType==="touch")return;ev=e;if(q)return;q=requestAnimationFrame(()=>{q=0;
    var el=ev.target.closest&&ev.target.closest(".luz,.tj");if(!el)return;var r=el.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top;
    el.style.setProperty("--x",x+"px");el.style.setProperty("--y",y+"px");
    if(el.classList.contains("tj")&&!RED){var nx=x/r.width*2-1,ny=y/r.height*2-1;
      el.style.setProperty("--ry",(nx*7).toFixed(2)+"deg");el.style.setProperty("--rx",(-ny*6).toFixed(2)+"deg");el.style.setProperty("--px",nx.toFixed(2));el.style.setProperty("--py",ny.toFixed(2));el.classList.add("mueve")}})},{passive:true});
  document.addEventListener("pointerout",e=>{var el=e.target.closest&&e.target.closest(".tj");if(el&&!el.contains(e.relatedTarget)){["--rx","--ry","--px","--py"].forEach(k=>el.style.removeProperty(k));el.classList.remove("mueve")}},{passive:true});
})();

/* ================= GALERÍA Y ESTUDIO ================= */
var META=[{id:"robot",n:"Robot",c:"Personaje",a:"#3dffd0"},{id:"car",n:"Automóvil",c:"Vehículo",a:"#ff4d2e"},{id:"chair",n:"Silla",c:"Mobiliario",a:"#ff2d78"},{id:"lamp",n:"Lámpara",c:"Iluminación",a:"#fbbf24"},{id:"head",n:"Auriculares",c:"Audio",a:"#ff9a5c"},{id:"cam",n:"Cámara",c:"Fotografía",a:"#ffd23f"},{id:"deco",n:"Objeto decorativo",c:"Decoración",a:"#e0b34f"},{id:"table",n:"Mesa con estante",c:"Mobiliario",a:"#d08a52"}];
var DM={};
var kb=n=>n>1048576?(n/1048576).toFixed(2)+" MB":(n/1024).toFixed(1)+" KB";
var v=null,hv=null,tv=null;
var st=$("#st"),toast=aviso;

/* tarjeta de modelo (galería y estudio) */
function tarjeta(d,fn,mini){
  var a=document.createElement("article");a.className="tj"+(mini?" mini":"");a.dataset.id=d.id;a.dataset.c=d.c;a.style.setProperty("--ac",d.a);
  a.innerHTML='<div class="tj-esc"><span class="tj-cat">'+esc(d.c)+'</span><i class="tj-halo"></i><div class="tj-img sk"></div></div><div class="tj-cuerpo"><h3>'+esc(d.n)+'</h3><ul class="tj-meta"><li>GLB</li></ul><button class="tj-abrir" type="button"><svg aria-hidden="true"><use href="#i-cubo"/></svg>Abrir en el visor</button></div><i class="tj-brillo"></i>';
  a.addEventListener("click",()=>fn(d));
  if(mini){a.tabIndex=0;a.setAttribute("role","button");a.setAttribute("aria-label","Abrir "+d.n);a.addEventListener("keydown",e=>{if(e.target===a&&(e.key==="Enter"||e.key===" ")){e.preventDefault();fn(d)}})}
  pinta(a,d);return a}
function pinta(a,d){var x=DM[d.id];if(!x)return;var im=$(".tj-img",a);
  if(im.tagName!=="IMG"){var i=new Image();i.className="tj-img";i.alt=d.n;i.src=x.th;i.decoding="async";im.replaceWith(i)}
  var m=$(".tj-meta",a);if(m&&x.inf)m.innerHTML="<li>GLB</li><li>"+x.inf.tr.toLocaleString("es")+" triáng.</li><li>"+x.inf.me+(x.inf.me===1?" mesh":" meshes")+"</li>"}
function repinta(id){$$('.tj[data-id="'+id+'"]').forEach(a=>pinta(a,META.find(d=>d.id===id)));
  var b=$('#dock [data-id="'+id+'"]');if(b&&DM[id]){b.innerHTML='<img alt="" src="'+DM[id].th+'">'}}
var abreDemo=()=>{};
var goDemo=d=>{go("home");abreDemo(d)};
seguro(()=>{
  var g1=$("#g1"),cards=META.map(d=>{var a=tarjeta(d,goDemo,false);a.classList.add("rv");return a});
  g1.replaceChildren.apply(g1,cards);observa(cards);
  cards.forEach((a,i)=>a.style.setProperty("--d",(i%4)*70+"ms"));
  var cats=["Todos"].concat(META.map(d=>d.c).filter((c,i,l)=>l.indexOf(c)===i)),fl=$("#filtros");
  fl.innerHTML=cats.map((c,i)=>'<button class="f" type="button" aria-pressed="'+(i===0)+'">'+esc(c)+'</button>').join("");
  $$(".f",fl).forEach(b=>b.addEventListener("click",()=>{
    $$(".f",fl).forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));
    var c=b.textContent;cards.forEach(a=>{a.hidden=c!=="Todos"&&a.dataset.c!==c});g1.scrollTo&&g1.scrollTo({left:0})}));
  var g2=$("#g2"),g3=$("#g3");
  g2.replaceChildren.apply(g2,META.map(d=>tarjeta(d,goDemo,true)));g3.replaceChildren.apply(g3,META.map(d=>tarjeta(d,goDemo,true)));
  var dk=$("#dock");
  dk.innerHTML=META.map((d,i)=>'<button type="button" data-id="'+d.id+'" aria-label="'+esc(d.n)+'" aria-pressed="'+(i===0)+'"><div class="sk"></div></button>').join("");
});

/* ---------- navegación del estudio ---------- */
function go(x){
  if(hv)hv.pz=true;if(v)v.pz=x!=="home";
  st.classList.add("on");st.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";document.body.classList.add("en-st");
  $$(".p").forEach(p=>p.classList.toggle("on",p.id===x));$$("#sb [data-v]").forEach(b=>{var on=b.dataset.v===x;b.classList.toggle("on",on);on?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current")});
  if(x==="space")gal();setTimeout(()=>v&&v.rs(),60);setTimeout(()=>v&&v.rs(),520)}
function cierra(){if(hv)hv.pz=false;if(v)v.pz=true;st.classList.remove("on");st.setAttribute("aria-hidden","true");document.body.classList.remove("en-st");document.body.style.overflow=""}
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
$$("#sb [data-v]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.v)));
$("#cl").addEventListener("click",cierra);$("#cl2").addEventListener("click",cierra);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&st.classList.contains("on")&&!/INPUT|SELECT|TEXTAREA/.test((document.activeElement||{}).tagName||""))cierra()});

/* ---------- el nombre de la marca siempre regresa al inicio ---------- */
$$(".ir-inicio").forEach(b=>b.addEventListener("click",e=>{
  e.preventDefault();
  if(st.classList.contains("on"))cierra();
  if(menuAbierto)$("#menu-abrir").click();
  $("#hd").classList.remove("oculto");
  window.scrollTo({top:0,behavior:RED?"auto":"smooth"});
  try{history.replaceState(null,"",location.pathname+location.search)}catch(x){}
}));

/* ---------- inspector: pestañas y panel deslizable en móvil ---------- */
seguro(()=>{
  var pn=$("#pn"),hl=$("#pn-t"),cu=$(".pn-cuerpo"),hm=$("#home"),hoja=()=>getComputedStyle(hl).display!=="none";
  var ab=on=>{pn.classList.toggle("abierto",on);hm.classList.toggle("sheet",on);hl.setAttribute("aria-expanded",on?"true":"false")};
  var sup=false;
  pn.addEventListener("click",e=>{if(sup){e.stopPropagation();e.preventDefault()}},true);
  hl.addEventListener("click",()=>ab(!pn.classList.contains("abierto")));
  var tabs=$$(".tabs [data-t]");
  tabs.forEach(b=>b.addEventListener("click",()=>{
    var ya=b.classList.contains("on");
    tabs.forEach(x=>{var on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-selected",on?"true":"false")});
    $$(".tp").forEach(p=>p.classList.toggle("on",p.id===b.dataset.t));
    if(hoja()){if(!pn.classList.contains("abierto"))ab(true);else if(ya)ab(false)}}));
  /* arrastrar la manija o las pestañas: hacia abajo oculta el contenido (quedan solo los títulos), hacia arriba lo muestra */
  var dr=null,mx=()=>Math.min(window.innerHeight*.44,400);
  var ini=e=>{if(!hoja()||(e.pointerType==="mouse"&&e.button!==0))return;dr={y:e.clientY,t:Date.now(),h:pn.classList.contains("abierto")?cu.offsetHeight:0,mv:false,n:0}};
  $(".pn-asa").addEventListener("pointerdown",ini);$(".tabs").addEventListener("pointerdown",ini);
  window.addEventListener("pointermove",e=>{
    if(!dr)return;var dy=e.clientY-dr.y;
    if(!dr.mv){if(Math.abs(dy)<8)return;dr.mv=true;cu.style.transition="none";cu.style.overflow="hidden"}
    dr.n=Math.max(0,Math.min(mx(),dr.h-dy));
    cu.style.maxHeight=dr.n+"px";cu.style.padding=dr.n>10?"14px 16px 18px":"0 16px";
  },{passive:true});
  var fin=()=>{
    if(!dr)return;var d=dr;dr=null;if(!d.mv)return;
    sup=true;setTimeout(()=>{sup=false},80);
    ["transition","overflow","maxHeight","padding"].forEach(k=>{cu.style[k]=""});
    var rapido=Math.abs(d.h-d.n)/Math.max(1,Date.now()-d.t)>.5,sube=d.n>d.h;
    ab(rapido?sube:d.n>mx()*.4);
  };
  window.addEventListener("pointerup",fin);window.addEventListener("pointercancel",fin);
});

/* ---------- ajustes, imagen de referencia y Mi espacio (no necesitan WebGL) ---------- */
var Q=Math.min(window.devicePixelRatio||1,2);
var VS=[];
seguro(()=>{
  $$("#q [data-q]").forEach(b=>b.addEventListener("click",()=>{$$("#q [data-q]").forEach(x=>x.classList.toggle("on",x===b));Q=+b.dataset.q;VS.forEach(x=>x.rs())}));
  $("#sh").addEventListener("change",e=>{[v,hv].forEach(x=>x&&(x.key.castShadow=e.target.checked))});
  $("#clr").addEventListener("click",async()=>{try{await tx("readwrite",s=>s.clear());toast("Mi espacio vaciado");gal()}catch(e){toast("No se pudo borrar")}});
});
var rurl;
function setRef(f){if(!f)return;if(["image/png","image/jpeg","image/webp"].indexOf(f.type)<0)return toast("Formato no admitido. Usa PNG, JPG o WEBP");
  rurl&&URL.revokeObjectURL(rurl);rurl=URL.createObjectURL(f);$("#ri").src=rurl;$("#rn").textContent=f.name+" · "+f.type.split("/")[1].toUpperCase()+" · "+kb(f.size);$("#rp").hidden=false;$("#dz").hidden=true;
  $("#rf").innerHTML='<h4>Imagen de referencia</h4><img src="'+rurl+'" alt="Referencia">'}
seguro(()=>{
  $("#f2").addEventListener("change",e=>{setRef(e.target.files[0]);e.target.value=""});
  $("#rc").addEventListener("click",()=>$("#f2").click());
  $("#rd").addEventListener("click",()=>{URL.revokeObjectURL(rurl);rurl=null;$("#ri").removeAttribute("src");$("#rp").hidden=true;$("#dz").hidden=false;$("#rf").innerHTML=""});
  var dz=$("#dz");["dragenter","dragover"].forEach(n=>dz.addEventListener(n,e=>{e.preventDefault();dz.classList.add("dr")}));["dragleave","drop"].forEach(n=>dz.addEventListener(n,e=>{e.preventDefault();dz.classList.remove("dr")}));dz.addEventListener("drop",e=>setRef(e.dataTransfer.files[0]));
});
var db=new Promise((ok,no)=>{try{var q=indexedDB.open("forma3d",1);q.onupgradeneeded=()=>q.result.createObjectStore("m",{keyPath:"id"});q.onsuccess=()=>ok(q.result);q.onerror=()=>no()}catch(e){no()}});
db.catch(()=>{});
var tx=async(m,f)=>{var d=await db;return new Promise((ok,no)=>{var r=f(d.transaction("m",m).objectStore("m"));r.onsuccess=()=>ok(r.result);r.onerror=no})};
async function gal(){var el=$("#g4");
  try{var a=(await tx("readonly",s=>s.getAll())).sort((x,y)=>y.date-x.date);
    el.replaceChildren.apply(el,a.length?a.map(r=>{var d=document.createElement("article");d.className="tj mini";d.style.setProperty("--ac","#ff4d2e");d.style.cursor="default";
      d.innerHTML='<div class="tj-esc"><span class="tj-cat">'+esc(r.fmt)+'</span><i class="tj-halo"></i><img class="tj-img" alt="" src="'+r.th+'"></div><div class="tj-cuerpo"><h3 title="'+esc(r.name)+'">'+esc(r.name)+'</h3><small class="s">'+new Date(r.date).toLocaleDateString("es")+'</small><div class="acc"><button class="btn btn-l" type="button">Abrir</button><button class="btn btn-l peligro" type="button" aria-label="Eliminar '+esc(r.name)+'"><svg aria-hidden="true"><use href="#i-papelera"/></svg></button></div></div><i class="tj-brillo"></i>';
      var b=d.querySelectorAll("button");
      b[0].onclick=()=>{if(!v)return toast("El visor 3D no está disponible");go("home");v.open(new File([r.blob],r.name),r.name)};
      b[1].onclick=async()=>{await tx("readwrite",s=>s.delete(r.id));gal()};return d}):[Object.assign(document.createElement("p"),{className:"vacio",textContent:"Aún no has cargado modelos. Usa «Cargar GLB / GLTF» para empezar."})])
  }catch(e){el.textContent="IndexedDB no está disponible en este navegador."}}
async function up(files){var f=files[0];if(!f)return;if(!v)return toast("El visor 3D no está disponible");if(!/\.(glb|gltf)$/i.test(f.name))return toast("Selecciona un archivo .glb o .gltf");go("home");await v.open(f,f.name);
  if(!v.info||v.info.name!==f.name)return;try{await tx("readwrite",s=>s.put({id:Date.now()+Math.random(),name:f.name,fmt:v.info.fmt,date:Date.now(),blob:f,th:v.snap()}));toast("Guardado en Mi espacio")}catch(e){toast("Cargado (sin guardar en este navegador)")}}
["#f1","#f3"].forEach(s=>$(s).addEventListener("change",e=>{up(e.target.files);e.target.value=""}));

/* ================= MOTOR 3D ================= */
function iniciar3D(){
  var T=THREE,D=Math.PI/180;
  var dl=(b,n)=>{var u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)};
  var mt=(c,m,r,e)=>new T.MeshStandardMaterial({color:c,metalness:m==null?.4:m,roughness:r==null?.45:r,emissive:e||0,emissiveIntensity:e?1.3:0});
  var P=(g,m,x,y,z,n,rx,rz)=>{var o=new T.Mesh(g,m);o.position.set(x,y,z);o.name=n||"Pieza";if(rx)o.rotation.x=rx;if(rz)o.rotation.z=rz;return o};
  var B=(w,h,d)=>new T.BoxGeometry(w,h,d),C=(r,h,s)=>new T.CylinderGeometry(r,r,h,s||32),S=r=>new T.SphereGeometry(r,24,16);
  var G=function(){var g=new T.Group();g.add.apply(g,arguments);return g};
  var BUILD={
  robot:()=>{var a=mt(0xc9ccdd,.6,.3),d=mt(0x45263a,.5,.5),e=mt(0x3dffd0,0,.3,0x3dffd0);return G(P(B(.9,1,.6),a,0,.9,0,"Torso"),P(B(.7,.55,.55),a,0,1.75,0,"Cabeza"),P(S(.09),e,-.17,1.78,.28,"Ojo"),P(S(.09),e,.17,1.78,.28,"Ojo"),P(C(.03,.35),d,0,2.2,0,"Antena"),P(S(.07),mt(0xff4d2e,0,.3,0xff4d2e),0,2.4,0,"Luz"),P(B(.2,.8,.2),d,-.62,.95,0,"Brazo"),P(B(.2,.8,.2),d,.62,.95,0,"Brazo"),P(B(.25,.5,.3),d,-.22,.25,0,"Pierna"),P(B(.25,.5,.3),d,.22,.25,0,"Pierna"))},
  car:()=>{var p=mt(0xff4d2e,.8,.22),k=mt(0x111118,.2,.8);return G.apply(null,[P(B(2.4,.5,1),p,0,.45,0,"Carrocería"),P(B(1.2,.45,.9),mt(0x9fd4ff,.9,.1),-.1,.92,0,"Cabina")].concat([[-.8,.5],[.8,.5],[-.8,-.5],[.8,-.5]].map(a=>P(C(.28,.2),k,a[0],.28,a[1]*1.1,"Rueda",Math.PI/2))))},
  chair:()=>{var w=mt(0xb07a4a,0,.7),s=mt(0xe0146b,0,.9);return G.apply(null,[P(B(1,.12,1),s,0,.6,0,"Asiento"),P(B(1,.9,.12),s,0,1.1,-.44,"Respaldo")].concat([[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]].map(a=>P(B(.1,.6,.1),w,a[0],.3,a[1],"Pata"))))},
  lamp:()=>{var m=mt(0x1d1f33,.8,.3);return G(P(C(.4,.08),m,0,.04,0,"Base"),P(C(.04,1.6),m,0,.88,0,"Soporte"),P(new T.CylinderGeometry(.25,.55,.5,32,1,true),new T.MeshStandardMaterial({color:0xe9d5ff,roughness:.6,side:T.DoubleSide}),0,1.8,0,"Pantalla"),P(S(.15),mt(0xfff1b0,0,.3,0xffe58a),0,1.65,0,"Bombilla"))},
  head:()=>{var m=mt(0x3a2230,.6,.35),a=mt(0xff4d2e,.5,.3);return G(P(new T.TorusGeometry(.7,.06,16,48,Math.PI),m,0,0,0,"Diadema"),P(C(.3,.22),a,-.7,0,0,"Almohadilla L",0,Math.PI/2),P(C(.3,.22),a,.7,0,0,"Almohadilla R",0,Math.PI/2),P(C(.22,.3),m,-.82,0,0,"Carcasa L",0,Math.PI/2),P(C(.22,.3),m,.82,0,0,"Carcasa R",0,Math.PI/2))},
  cam:()=>{var b=mt(0x1c1d2b,.5,.5);return G(P(B(1.4,.8,.6),b,0,.5,0,"Cuerpo"),P(C(.3,.5),mt(0x8890b0,.9,.2),0,.5,.5,"Objetivo",Math.PI/2),P(C(.2,.1),mt(0xffd23f,.9,.05),0,.5,.78,"Cristal",Math.PI/2),P(B(.5,.18,.3),b,-.3,1,0,"Visor"),P(B(.25,.12,.1),mt(0xeeeeee,0,.4),.5,.95,.3,"Flash"))},
  deco:()=>G(P(C(.5,.15),mt(0x1d1f33,.3,.6),0,.08,0,"Pedestal"),P(new T.TorusKnotGeometry(.5,.16,128,16),mt(0xe0b34f,1,.2),0,.95,0,"Nudo")),
  table:()=>{var w=mt(0x8a5a36,0,.65);return G.apply(null,[P(B(2,.1,1.1),w,0,1,0,"Tablero"),P(B(1.8,.06,.9),w,0,.4,0,"Estante")].concat([[-.9,-.48],[.9,-.48],[-.9,.48],[.9,.48]].map(a=>P(B(.1,1,.1),mt(0x2a2c40,.6,.4),a[0],.5,a[1],"Pata"))))}};
  var dis=o=>{if(o.isMesh){o.geometry.dispose();[].concat(o.material).forEach(m=>{for(var k in m)if(m[k]&&m[k].isTexture)m[k].dispose();m.dispose()})}};
  var VIEWS={i:[3.2,2,4.6],f:[0,.4,6],s:[6,.4,0],t:[0,6.2,.01]};
  class Vis{
    constructor(cv,o){o=o||{};this.cv=cv;
      var r=this.r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:!!o.pd});r.shadowMap.enabled=true;r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;
      var s=this.s=new T.Scene(),c=this.c=new T.PerspectiveCamera(38,1,.1,100);s.add(new T.HemisphereLight(0xffe6da,0x3a1426,.8));
      var k=this.key=new T.DirectionalLight(0xffffff,1.5);k.position.set(3,5,3);k.castShadow=true;k.shadow.mapSize.set(1024,1024);Object.assign(k.shadow.camera,{left:-3,right:3,top:3,bottom:-3});s.add(k);
      this.rim=new T.PointLight(0xff4d2e,1.8,0);this.rim.position.set(-3,2,-3);this.fill=new T.PointLight(0xffd23f,1.2,0);this.fill.position.set(3,1,-2);s.add(this.rim,this.fill);
      this.gr=new T.Mesh(new T.PlaneGeometry(20,20),new T.ShadowMaterial({opacity:.35}));this.gr.rotation.x=-Math.PI/2;this.gr.receiveShadow=true;s.add(this.gr);
      this.grid=new T.GridHelper(8,16,0xff4d2e,0x6a2a44);this.grid.visible=false;this.grid.material.transparent=true;this.grid.material.opacity=.55;s.add(this.grid);
      this.pivot=new T.Group();s.add(this.pivot);this.t={};this.k=1;this.vis=false;this.fix=o.fixed;
      this.ctl=new T.OrbitControls(c,cv);this.ctl.enableDamping=true;this.cam("i");
      if(o.fixed){r.setSize(o.fixed,o.fixed,false);c.aspect=1;c.updateProjectionMatrix()}
      else{VS.push(this);new ResizeObserver(()=>this.rs()).observe(cv.parentElement);new IntersectionObserver(e=>{this.vis=e[0].isIntersecting}).observe(cv);this.rs();
        var L=t=>{requestAnimationFrame(L);if(!this.vis||this.pz)return;if(this.k<1){this.k=Math.min(1,this.k+.04);this.ap()}if(this.fl)this.pivot.position.y=(this.t.py||0)+Math.sin(t/900)*.09;this.ctl.update();r.render(s,c)};requestAnimationFrame(L)}}
    rs(){var p=this.cv.parentElement,w=p.clientWidth,h=p.clientHeight;if(!w||!h)return;this.r.setPixelRatio(Math.min(window.devicePixelRatio||1,Q));this.r.setSize(w,h,false);this.c.aspect=w/h;this.c.updateProjectionMatrix()}
    cam(k){var f=Math.max(1,.95/(this.c.aspect||1));this.c.position.set(VIEWS[k][0]*f,VIEWS[k][1]*f,VIEWS[k][2]*f);this.ctl.target.set(0,0,0);this.ctl.update()}
    ap(){var e=1-Math.pow(1-this.k,3),t=this.t,p=this.pivot;p.scale.setScalar(Math.max(t.s*e,.001));p.position.set(t.px,t.py,t.pz);p.rotation.set(t.rx*D,t.ry*D,t.rz*D)}
    malla(on){this.wire=on;if(this.info)this.info.ms.forEach(m=>{m.wireframe=on})}
    set(obj,meta){if(this.inner){this.pivot.remove(this.inner);this.inner.traverse(dis)}
      var b=new T.Box3().setFromObject(obj),sz=b.getSize(new T.Vector3()),ct=b.getCenter(new T.Vector3()),sc=2/(Math.max(sz.x,sz.y,sz.z)||1);
      var inn=this.inner=new T.Group();inn.add(obj);obj.position.sub(ct);inn.scale.setScalar(sc);var me=0,tr=0,ms=new Set();
      obj.traverse(o=>{if(o.isMesh){me++;o.castShadow=o.receiveShadow=true;var g=o.geometry;tr+=(g.index?g.index.count:g.attributes.position.count)/3;[].concat(o.material).forEach(m=>ms.add(m))}});
      this.pivot.add(inn);this.gr.position.y=this.grid.position.y=-sz.y*sc/2-.001;this.t={s:1,px:0,py:0,pz:0,rx:0,ry:0,rz:0};this.k=this.fix?1:0;this.ap();
      this.wire=false;this.info=Object.assign({},meta,{dim:sz,me:me,tr:Math.round(tr),ms:Array.from(ms)});this.onset&&this.onset(this)}
    parse(d,meta){return new Promise((ok,no)=>new T.GLTFLoader().parse(d,"",g=>{this.set(g.scene,meta);ok()},e=>no(e)))}
    async open(blob,name,tag){var ld=$("#ld"),er=$("#er");er.classList.remove("on");ld.classList.add("on");
      try{var gl=/\.gltf$/i.test(name);await this.parse(gl?await blob.text():await blob.arrayBuffer(),{name:name,fmt:gl?"GLTF":"GLB",tag:tag,size:blob.size,blob:blob});this.cam("i");setCamOn("i")}
      catch(e){$("#em").textContent="El archivo no es un GLB/GLTF válido o depende de recursos externos.";er.classList.add("on")}ld.classList.remove("on")}
    snap(){this.r.render(this.s,this.c);return this.cv.toDataURL("image/png")}}
  var exp=(o,cb)=>new T.GLTFExporter().parse(o,cb,{binary:true});
  var setCamOn=k=>$$("[data-cam]").forEach(b=>b.classList.toggle("on",b.dataset.cam===k));

  tv=new Vis(document.createElement("canvas"),{fixed:256,pd:true});
  hv=new Vis($("#hc"));hv.fl=true;hv.ctl.autoRotate=true;hv.ctl.autoRotateSpeed=1.6;hv.ctl.enableZoom=false;hv.ctl.enablePan=false;hv.rim.intensity=3;
  v=new Vis($("#cv"),{pd:true});v.pz=true;
  abreDemo=d=>{var x=DM[d.id];if(x)v.open(new File([x.blob],d.id+".glb",{type:"model/gltf-binary"}),d.id+".glb","Demo: "+d.n)};

  /* modelo de portada */
  async function heroSet(id){var x=DM[id],d=META.find(m=>m.id===id);if(!x)return;await hv.parse(x.buf.slice(0),{});hv.cam("i");$("#hc-n").textContent=d.n;
    $$("#dock button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.id===id?"true":"false"))}
  $$("#dock button").forEach(b=>b.addEventListener("click",()=>heroSet(b.dataset.id)));

  /* inspector */
  var TR=[["s","Total",.1,3,.01,"Escala"],["px","X",-3,3,.05,"Posición"],["py","Y",-3,3,.05],["pz","Z",-3,3,.05],["rx","X",-180,180,1,"Rotación"],["ry","Y",-180,180,1],["rz","Z",-180,180,1]];
  $("#tr").innerHTML=TR.map((a,n)=>(a[5]?(n?"</div>":"")+'<div class="grp"><h5>'+a[5]+"</h5>":"")+'<div class="r"><span>'+a[1]+'</span><input type="range" id="t-'+a[0]+'" min="'+a[2]+'" max="'+a[3]+'" step="'+a[4]+'" aria-label="'+(a[5]||"")+" "+a[1]+'"><output id="o-'+a[0]+'"></output></div>').join("")+"</div>";
  var sync=()=>TR.forEach(a=>{$("#t-"+a[0]).value=v.t[a[0]];$("#o-"+a[0]).textContent=(+v.t[a[0]]).toFixed(a[0]==="s"?2:a[0][0]==="r"?0:1)});
  TR.forEach(a=>$("#t-"+a[0]).addEventListener("input",e=>{v.t[a[0]]=+e.target.value;v.k=1;v.ap();sync()}));
  $("#b-rt").addEventListener("click",()=>{v.t={s:1,px:0,py:0,pz:0,rx:0,ry:0,rz:0};v.ap();sync()});
  var fila=(l,k,n,val)=>'<div class="r"><span>'+l+'</span><input type="range" min="0" max="1" step=".01" value="'+val+'" data-k="'+k+'" data-i="'+n+'" aria-label="'+l+'"><output>'+(+val).toFixed(2)+"</output></div>";
  v.onset=x=>{var i=x.info,d=i.dim;$("#nm").textContent=i.name;$("#fm").textContent=(i.tag||"Archivo local")+" · "+i.fmt;sync();
    $("#inf").innerHTML=[["Nombre",i.name,"an"],["Formato",i.fmt],["Tamaño",kb(i.size)],["Dimensiones",d.x.toFixed(2)+" × "+d.y.toFixed(2)+" × "+d.z.toFixed(2)+" u","an"],["Meshes",i.me],["Triángulos",i.tr.toLocaleString("es")]].map(a=>'<div class="'+(a[2]||"")+'"><dt>'+a[0]+'</dt><dd title="'+esc(a[1])+'">'+esc(a[1])+"</dd></div>").join("");
    $("#mt").innerHTML=i.ms.map((m,n)=>{var nom=m.name||"Material "+(n+1),pbr="metalness" in m;
      return '<div class="mat"><div class="mat-c">'+(m.color?'<input type="color" value="#'+m.color.getHexString()+'" data-i="'+n+'" aria-label="Color de '+esc(nom)+'">':"")+"<b>"+esc(nom)+"</b></div>"+(pbr?fila("Metal","metalness",n,m.metalness)+fila("Rugosidad","roughness",n,m.roughness):"")+"</div>"}).join("")||'<p class="pn-nota">Este modelo no tiene materiales editables.</p>';
    $$("#mt input[type=color]").forEach(e=>e.addEventListener("input",()=>i.ms[e.dataset.i].color.set(e.value)));
    $$("#mt input[type=range]").forEach(e=>e.addEventListener("input",()=>{i.ms[e.dataset.i][e.dataset.k]=+e.value;e.nextElementSibling.textContent=(+e.value).toFixed(2)}));
    tog($("#b-w"),false);i.ms.forEach(m=>{m.wireframe=false})};

  /* barra de herramientas */
  function tog(b,on){b.setAttribute("aria-pressed",on?"true":"false");b.classList.toggle("on",on)}
  var onClick=(b,fn)=>b.addEventListener("click",()=>{var on=b.getAttribute("aria-pressed")!=="true";tog(b,on);fn(on)});
  $("#b-c").addEventListener("click",()=>{v.ctl.target.set(0,0,0);v.ctl.update()});
  $("#b-r").addEventListener("click",()=>{v.cam("i");setCamOn("i")});
  $$("[data-cam]").forEach(b=>b.addEventListener("click",()=>{v.cam(b.dataset.cam);setCamOn(b.dataset.cam)}));
  v.ctl.addEventListener("start",()=>setCamOn("i"));
  onClick($("#b-a"),on=>{v.ctl.autoRotate=on});
  onClick($("#b-l"),on=>{v.key.visible=v.rim.visible=v.fill.visible=on});
  onClick($("#b-g"),on=>{v.grid.visible=on});
  onClick($("#b-w"),on=>v.malla(on));
  var bg=$("#b-bg"),fo=$("#fondos");
  bg.addEventListener("click",e=>{e.stopPropagation();var ab=fo.hidden;fo.hidden=!ab;bg.setAttribute("aria-expanded",ab?"true":"false")});
  document.addEventListener("click",e=>{if(!fo.hidden&&!fo.contains(e.target)){fo.hidden=true;bg.setAttribute("aria-expanded","false")}});
  $$("[data-bg]").forEach(b=>b.addEventListener("click",()=>{$("#vw").style.background=b.dataset.bg;fo.hidden=true;bg.setAttribute("aria-expanded","false")}));
  var captura=()=>{if(!v.inner)return toast("No hay modelo cargado");var a=document.createElement("a");a.href=v.snap();a.download=v.info.name.replace(/\.\w+$/,"")+"-forma3d.png";a.click()};
  $("#b-f").addEventListener("click",captura);$("#d3").addEventListener("click",captura);
  $("#d1").addEventListener("click",()=>v.info&&v.info.blob?dl(v.info.blob,v.info.name):toast("No hay modelo cargado"));
  $("#d2").addEventListener("click",()=>{if(!v.inner)return toast("No hay modelo cargado");exp(v.pivot,r=>dl(new Blob([r],{type:"model/gltf-binary"}),v.info.name.replace(/\.\w+$/,"")+"-forma3d.glb"))});
  window.__f3={Q:()=>Q};

  /* generar los 8 modelos GLB reales al iniciar */
  (async()=>{var n=0;
    for(var d of META){try{
      var buf=await new Promise(ok=>exp(BUILD[d.id](),ok));await tv.parse(buf,{});
      DM[d.id]={blob:new Blob([buf],{type:"model/gltf-binary"}),buf:buf,th:tv.snap(),inf:{me:tv.info.me,tr:tv.info.tr}};repinta(d.id);
      if(d.id==="robot"){await hv.parse(buf.slice(0),{});hv.cam("i")}
    }catch(e){console.error(e)}
    n++;window.__carga(n,META.length)}
    $("#ld").classList.remove("on");abreDemo(META[1])})();
}
var ok3=false;
if(window.THREE&&THREE.OrbitControls&&THREE.GLTFLoader&&THREE.GLTFExporter){try{iniciar3D();ok3=true}catch(e){window.console&&console.warn(e)}}
if(!ok3){
  document.documentElement.classList.add("sin3d");
  $("#ld").classList.remove("on");$("#em").textContent="No se pudo iniciar el visor 3D. Revisa tu conexión o prueba con otro navegador.";$("#er").classList.add("on");
  window.__carga(1,1);
}
})();
