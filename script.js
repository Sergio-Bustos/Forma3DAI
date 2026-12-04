document.documentElement.classList.add('js');
(()=>{
var TEL="573136194040";
var $=(s,e)=>(e||document).querySelector(s),$$=(s,e)=>Array.prototype.slice.call((e||document).querySelectorAll(s));
var guarda=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},lee=(k,d)=>{try{var a=localStorage.getItem(k);return a===null?d:a}catch(e){return d}};
var seguro=f=>{try{f()}catch(e){window.console&&console.warn(e)}};
var RED=(()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}})();
var cop=n=>"$"+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,".");


var tAv;function aviso(t){seguro(()=>{var e=$("#aviso");e.textContent=t;e.classList.add("ve");clearTimeout(tAv);tAv=setTimeout(()=>e.classList.remove("ve"),2300)})}window.__aviso=aviso;
/* sonido de clic: buffer decodificado desde el inicio y disparo en pointerdown (sin demora en celular) */
var SON=lee("f3-son","1")!=="0",AC=null,BUF=null,AU=$("#clic-audio"),ult=0;
function ctx(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"})}catch(e){try{AC=new(window.AudioContext||window.webkitAudioContext)}catch(x){AC=null}}}return AC}
function desbloquea(){var c=ctx();if(c&&c.state!=="running"&&c.resume)try{c.resume()}catch(e){}}
function carga(){
  var c=ctx();if(!c||!AU)return;
  try{fetch(AU.getAttribute("src")).then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>{var p=c.decodeAudioData(b,ok,no);p&&p.then&&p.then(ok,no)})).then(b=>{BUF=b}).catch(()=>{})}catch(e){}
}
function toca(v){var c=AC;if(c&&BUF){try{var s=c.createBufferSource();s.buffer=BUF;var g=c.createGain();g.gain.value=v==null?1:v;s.connect(g);g.connect(c.destination);s.start(0);return}catch(e){}}
  if(AU){try{AU.currentTime=0;AU.volume=v==null?1:v;var p=AU.play();p&&p.catch&&p.catch(()=>{})}catch(e){}}}
function suena(v){
  if(!SON)return;var c=ctx();
  if(c&&c.state!=="running"&&c.resume){try{var r=c.resume();r&&r.then?r.then(()=>toca(v),()=>toca(v)):toca(v)}catch(e){toca(v)}}else toca(v);
}
function clicEntrada(run){var c=ctx(),ok=false;var go=()=>{if(ok)return;ok=true;if(SON)toca();run()};
  if(SON&&c&&c.state!=="running"&&c.resume){try{var r=c.resume();r&&r.then?r.then(go,go):go();setTimeout(go,250)}catch(e){go()}}else go()}
var WB=null;
function cargaW(){var c=ctx();if(!c)return;try{fetch("whoosh.wav").then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>{var p=c.decodeAudioData(b,ok,no);p&&p.then&&p.then(ok,no)})).then(b=>{WB=b}).catch(()=>{})}catch(e){}}
function woosh(){if(!SON)return;var c=AC;if(!c||!WB)return;var go=()=>{try{var s=c.createBufferSource();s.buffer=WB;var g=c.createGain();g.gain.value=1;s.connect(g);g.connect(c.destination);s.start(0)}catch(e){}};if(c.state!=="running"&&c.resume){try{var r=c.resume();r&&r.then?r.then(go,go):go()}catch(e){go()}}else go()}
carga();cargaW();
["pointerdown","touchstart","keydown"].forEach(t=>window.addEventListener(t,desbloquea,{passive:true}));
var esB=e=>{var t=e.target.closest&&e.target.closest("a,button,[role=button],label.btn");return t&&t.id!=="son"&&!t.disabled&&!t.closest("#en")?t:null};
var dn=null;
document.addEventListener("pointerdown",e=>{var run=AC&&AC.state==="running";desbloquea();var t=esB(e);dn=null;if(t&&(e.pointerType!=="mouse"||e.button===0)){if(run&&e.pointerType==="mouse"){ult=Date.now();suena()}else dn={x:e.clientX,y:e.clientY,t:Date.now(),el:t}}},{passive:true});
document.addEventListener("pointermove",e=>{if(dn&&Math.hypot(e.clientX-dn.x,e.clientY-dn.y)>10)dn=null},{passive:true});
document.addEventListener("pointercancel",()=>{dn=null},{passive:true});
document.addEventListener("pointerup",e=>{var d=dn;dn=null;if(d&&d.el.contains(e.target)&&Date.now()-d.t<800&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<=10){ult=Date.now();suena()}},{passive:true});

document.addEventListener("click",e=>{if(e.detail===0&&esB(e)&&Date.now()-ult>600)suena()});
seguro(()=>{var b=$("#son");b.setAttribute("aria-pressed",SON?"true":"false");b.addEventListener("click",()=>{SON=!SON;b.setAttribute("aria-pressed",SON?"true":"false");guarda("f3-son",SON?"1":"0");if(SON)suena()})});

/* titular, vitral y cinta */
seguro(()=>{
  var t=$("#pt-t"),w=t.textContent.trim().split(/\s+/),n=w.length;
  t.setAttribute("aria-label",t.textContent.trim());
  t.innerHTML=w.map((a,i)=>'<span class="pal" aria-hidden="true"><span style="--i:'+i+'"'+(i>=n-3?' class="rojo"':'')+'>'+a+'</span></span>').join(" ");
});
seguro(()=>{if(RED)return;var pt=$("#pt"),q=0,ev;pt.addEventListener("pointermove",e=>{ev=e;if(q)return;q=requestAnimationFrame(()=>{q=0;var r=pt.getBoundingClientRect();pt.style.setProperty("--mx",(ev.clientX-r.left)+"px");pt.style.setProperty("--my",(ev.clientY-r.top)+"px")})},{passive:true})});

/* entrada: el sello (mantén presionado) */
function listo(){document.body.classList.add("listo")}
seguro(()=>{
  var en=$("#en"),se=$("#sello"),bt=$("#en-abrir"),sh=$("#shards"),hecho=false,down=false,p=0,last=0,raf=0;
  var fl=document.createElement("div");fl.className="destello";document.body.appendChild(fl);
  document.body.style.overflow="hidden";
  var N=8,K=360/N;
  for(var k=0;k<N;k++){
    var a0=(k*K-90+(k%2?3:-3))*Math.PI/180,a1=((k+1)*K-90)*Math.PI/180,am=(a0+a1)/2,R=62;
    var P=(a)=>(50+R*Math.cos(a)).toFixed(1)+"% "+(50+R*Math.sin(a)).toFixed(1)+"%";
    var sv=document.createElementNS("http://www.w3.org/2000/svg","svg");
    sv.setAttribute("viewBox","0 0 200 200");sv.setAttribute("class","sh");sv.setAttribute("aria-hidden","true");
    sv.style.clipPath="polygon(50% 50%,"+P(a0)+","+P(am)+","+P(a1)+")";
    var d=260+Math.random()*180;
    sv.style.setProperty("--dx",(Math.cos(am)*d).toFixed(0)+"px");sv.style.setProperty("--dy",(Math.sin(am)*d+120).toFixed(0)+"px");sv.style.setProperty("--r",((Math.random()-.5)*160).toFixed(0)+"deg");
    sv.innerHTML='<use href="#i-sello"/>';sh.appendChild(sv);
  }
  var pon=v=>{se.style.setProperty("--p",v.toFixed(3));var a=v*7;se.style.setProperty("--sx",((Math.random()-.5)*a*2).toFixed(1)+"px");se.style.setProperty("--sy",((Math.random()-.5)*a*2).toFixed(1)+"px")};
  function lazo(t){
    var dt=Math.min(.05,(t-last)/1000);last=t;
    p=Math.max(0,Math.min(1,p+(down?dt/1.1:-dt/.45)));pon(p);
    if(p>=1){entra();return}
    if(down||p>0)raf=requestAnimationFrame(lazo);else{se.style.setProperty("--sx","0px");se.style.setProperty("--sy","0px")}
  }
  function entra(){
    if(hecho)return;hecho=true;down=false;cancelAnimationFrame(raf);bt.disabled=true;
    se.style.setProperty("--p","1");se.style.setProperty("--sx","0px");se.style.setProperty("--sy","0px");
    var t=RED?[0,0,0]:[0,550,1300];
    clicEntrada(()=>{
    setTimeout(()=>{en.classList.add("roto");se.classList.add("roto");fl.classList.add("on");try{navigator.vibrate&&navigator.vibrate([40,30,90])}catch(e){}},t[0]);
    setTimeout(()=>{en.classList.add("abre");document.body.style.overflow="";woosh()},t[1]);
    setTimeout(listo,t[1]+600);
    setTimeout(()=>en.classList.add("fin"),t[2]+800);
    setTimeout(()=>{en.parentNode&&en.parentNode.removeChild(en)},t[2]+1300);
    });
  }
  se.addEventListener("pointerdown",e=>{if(hecho||RED){if(!hecho)entra();return}down=true;last=performance.now();try{se.setPointerCapture(e.pointerId)}catch(x){}try{navigator.vibrate&&navigator.vibrate(18)}catch(x){}cancelAnimationFrame(raf);raf=requestAnimationFrame(lazo)});
  ["pointerup","pointercancel"].forEach(t=>se.addEventListener(t,()=>{down=false}));
  se.addEventListener("contextmenu",e=>e.preventDefault());
  bt.addEventListener("click",entra);
  document.addEventListener("keydown",e=>{if(!hecho&&e.key==="Escape")entra()});
  setTimeout(()=>seguro(()=>bt.focus({preventScroll:true})),50);
});
if(!$("#en"))listo();

/* menú */
seguro(()=>{
  var m=$("#menu"),ab=$("#menu-abrir"),ce=$("#menu-cerrar");
  var o=()=>{m.hidden=false;ab.setAttribute("aria-expanded","true");document.body.style.overflow="hidden";seguro(()=>ce.focus())};
  var c=()=>{m.hidden=true;ab.setAttribute("aria-expanded","false");document.body.style.overflow=""};
  ab.addEventListener("click",o);ce.addEventListener("click",c);
  $$("a",m).forEach(a=>a.addEventListener("click",c));
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!m.hidden)c()});
});


seguro(()=>{var s2=$("#son2"),sb=$("#son"),sy=()=>{s2.textContent="Sonido: "+(sb.getAttribute("aria-pressed")==="true"?"sí":"no")};s2.addEventListener("click",()=>{sb.click();sy()});sy()});
seguro(()=>{var n=["Automóvil","Silla","Lámpara","Auriculares","Robot","Cámara","Objeto decorativo","Mesa con estante","Visor GLB","Carga local","Exportar GLB"],h=n.map(x=>"<span>"+x+"</span>").join("");$("#cinta").innerHTML=h+h});
seguro(()=>{var els=$$(".cab,.pasos li,.ct-grid>*");els.forEach(e=>e.classList.add("rev"));if(!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("vis"));return}var io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("vis");io.unobserve(x.target)}}),{rootMargin:"0px 0px -6% 0px",threshold:.05});els.forEach(e=>io.observe(e))});
seguro(()=>{var b=document.createElement("div");b.className="prog";b.id="prog";$("#hd").appendChild(b);$("#anio").textContent=new Date().getFullYear()});
seguro(()=>{$$("button[data-go]",$("#menu")).forEach(b=>b.addEventListener("click",()=>$("#menu-cerrar").click()))});
/* scroll */
var IDS=["#inicio","#galeria","#como-funciona","#caracteristicas"],tick=false;
function alScroll(){
  tick=false;var y=window.scrollY,h=window.innerHeight,tope=document.documentElement.scrollHeight-h;
  $("#hd").classList.toggle("fijo",y>40);var pg=$("#prog");if(pg)pg.style.setProperty("--sp",(y/Math.max(1,tope)).toFixed(4));
  var a=IDS[0];IDS.forEach(id=>{var s=$(id);if(s&&id!=="#inicio"&&s.getBoundingClientRect().top<h*.4)a=id});
  if(tope>0&&y>=tope-4)a=IDS[IDS.length-1];
  $$("#hd-nav a,#menu nav a").forEach(l=>{var on=l.getAttribute("href")===a;l.classList.toggle("act",on);on?l.setAttribute("aria-current","true"):l.removeAttribute("aria-current")});
}
window.addEventListener("scroll",()=>{if(!tick){tick=true;requestAnimationFrame(alScroll)}},{passive:true});
seguro(alScroll);


(()=>{

const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],T=THREE,D=Math.PI/180;
let Q=Math.min(devicePixelRatio,2),tt;
const toast=m=>window.__aviso(m);
const dl=(b,n)=>{const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)};
const kb=n=>n>1048576?(n/1048576).toFixed(2)+' MB':(n/1024).toFixed(1)+' KB';
/* ---- modelos procedurales (se exportan a GLB real al iniciar) ---- */
const mt=(c,m=.4,r=.45,e)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r,emissive:e||0,emissiveIntensity:e?1.3:0});
const P=(g,m,x,y,z,n,rx,rz)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.name=n||'Pieza';if(rx)o.rotation.x=rx;if(rz)o.rotation.z=rz;return o};
const B=(w,h,d)=>new T.BoxGeometry(w,h,d),C=(r,h,s=32)=>new T.CylinderGeometry(r,r,h,s),S=r=>new T.SphereGeometry(r,24,16);
const G=(...a)=>{const g=new T.Group();g.add(...a);return g};
const DEMO=[
{id:'robot',n:'Robot',c:'Personaje',f:()=>{const a=mt(0xc9ccdd,.6,.3),d=mt(0x2b2f4a,.5,.5),e=mt(0x22d3ee,0,.3,0x22d3ee);return G(P(B(.9,1,.6),a,0,.9,0,'Torso'),P(B(.7,.55,.55),a,0,1.75,0,'Cabeza'),P(S(.09),e,-.17,1.78,.28,'Ojo'),P(S(.09),e,.17,1.78,.28,'Ojo'),P(C(.03,.35),d,0,2.2,0,'Antena'),P(S(.07),mt(0x7c5cff,0,.3,0x7c5cff),0,2.4,0,'Luz'),P(B(.2,.8,.2),d,-.62,.95,0,'Brazo'),P(B(.2,.8,.2),d,.62,.95,0,'Brazo'),P(B(.25,.5,.3),d,-.22,.25,0,'Pierna'),P(B(.25,.5,.3),d,.22,.25,0,'Pierna'))}},
{id:'car',n:'Automóvil',c:'Vehículo',f:()=>{const p=mt(0x6d4aff,.8,.22),k=mt(0x111118,.2,.8);return G(P(B(2.4,.5,1),p,0,.45,0,'Carrocería'),P(B(1.2,.45,.9),mt(0x9fd4ff,.9,.1),-.1,.92,0,'Cabina'),...[[-.8,.5],[.8,.5],[-.8,-.5],[.8,-.5]].map(([x,z])=>P(C(.28,.2),k,x,.28,z*1.1,'Rueda',Math.PI/2)))}},
{id:'chair',n:'Silla',c:'Mobiliario',f:()=>{const w=mt(0xb07a4a,0,.7),s=mt(0x4a5fd0,0,.9);return G(P(B(1,.12,1),s,0,.6,0,'Asiento'),P(B(1,.9,.12),s,0,1.1,-.44,'Respaldo'),...[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]].map(([x,z])=>P(B(.1,.6,.1),w,x,.3,z,'Pata')))}},
{id:'lamp',n:'Lámpara',c:'Iluminación',f:()=>{const m=mt(0x1d1f33,.8,.3);return G(P(C(.4,.08),m,0,.04,0,'Base'),P(C(.04,1.6),m,0,.88,0,'Soporte'),P(new T.CylinderGeometry(.25,.55,.5,32,1,true),new T.MeshStandardMaterial({color:0xe9d5ff,roughness:.6,side:T.DoubleSide}),0,1.8,0,'Pantalla'),P(S(.15),mt(0xfff1b0,0,.3,0xffe58a),0,1.65,0,'Bombilla'))}},
{id:'head',n:'Auriculares',c:'Audio',f:()=>{const m=mt(0x25264a,.6,.35),a=mt(0x7c5cff,.5,.3);return G(P(new T.TorusGeometry(.7,.06,16,48,Math.PI),m,0,0,0,'Diadema'),P(C(.3,.22),a,-.7,0,0,'Almohadilla L',0,Math.PI/2),P(C(.3,.22),a,.7,0,0,'Almohadilla R',0,Math.PI/2),P(C(.22,.3),m,-.82,0,0,'Carcasa L',0,Math.PI/2),P(C(.22,.3),m,.82,0,0,'Carcasa R',0,Math.PI/2))}},
{id:'cam',n:'Cámara',c:'Fotografía',f:()=>{const b=mt(0x1c1d2b,.5,.5);return G(P(B(1.4,.8,.6),b,0,.5,0,'Cuerpo'),P(C(.3,.5),mt(0x8890b0,.9,.2),0,.5,.5,'Objetivo',Math.PI/2),P(C(.2,.1),mt(0x3b82f6,.9,.05),0,.5,.78,'Cristal',Math.PI/2),P(B(.5,.18,.3),b,-.3,1,0,'Visor'),P(B(.25,.12,.1),mt(0xeeeeee,0,.4),.5,.95,.3,'Flash'))}},
{id:'deco',n:'Objeto decorativo',c:'Decoración',f:()=>G(P(C(.5,.15),mt(0x1d1f33,.3,.6),0,.08,0,'Pedestal'),P(new T.TorusKnotGeometry(.5,.16,128,16),mt(0xe0b34f,1,.2),0,.95,0,'Nudo')) },
{id:'table',n:'Mesa con estante',c:'Mobiliario',f:()=>{const w=mt(0x8a5a36,0,.65);return G(P(B(2,.1,1.1),w,0,1,0,'Tablero'),P(B(1.8,.06,.9),w,0,.4,0,'Estante'),...[[-.9,-.48],[.9,-.48],[-.9,.48],[.9,.48]].map(([x,z])=>P(B(.1,1,.1),mt(0x2a2c40,.6,.4),x,.5,z,'Pata')))}}];
const dis=o=>{if(o.isMesh){o.geometry.dispose();[].concat(o.material).forEach(m=>{for(const k in m)if(m[k]&&m[k].isTexture)m[k].dispose();m.dispose()})}};
const VIEWS={i:[3.2,2,4.6],f:[0,.4,6],s:[6,.4,0],t:[0,6.2,.01]};
const VS=[];
class V{constructor(cv,o={}){this.cv=cv;const r=this.r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:!!o.pd});r.shadowMap.enabled=true;r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;
const s=this.s=new T.Scene(),c=this.c=new T.PerspectiveCamera(38,1,.1,100);s.add(new T.HemisphereLight(0xcfd8ff,0x20204a,.8));
const k=this.key=new T.DirectionalLight(0xffffff,1.5);k.position.set(3,5,3);k.castShadow=true;k.shadow.mapSize.set(1024,1024);Object.assign(k.shadow.camera,{left:-3,right:3,top:3,bottom:-3});s.add(k);
this.rim=new T.PointLight(0x7c5cff,1.8,0);this.rim.position.set(-3,2,-3);this.fill=new T.PointLight(0x3b82f6,1.2,0);this.fill.position.set(3,1,-2);s.add(this.rim,this.fill);
this.gr=new T.Mesh(new T.PlaneGeometry(20,20),new T.ShadowMaterial({opacity:.35}));this.gr.rotation.x=-Math.PI/2;this.gr.receiveShadow=true;s.add(this.gr);
this.pivot=new T.Group();s.add(this.pivot);this.t={};this.k=1;this.vis=false;this.fix=o.fixed;
this.ctl=new T.OrbitControls(c,cv);this.ctl.enableDamping=true;this.cam('i');
if(o.fixed){r.setSize(o.fixed,o.fixed,false);c.aspect=1;c.updateProjectionMatrix()}else{VS.push(this);new ResizeObserver(()=>this.rs()).observe(cv.parentElement);new IntersectionObserver(e=>this.vis=e[0].isIntersecting).observe(cv);this.rs();
const L=t=>{requestAnimationFrame(L);if(!this.vis||this.pz)return;if(this.k<1){this.k=Math.min(1,this.k+.04);this.ap()}if(this.fl)this.pivot.position.y=(this.t.py||0)+Math.sin(t/900)*.09;this.ctl.update();r.render(s,c)};requestAnimationFrame(L)}}
rs(){const p=this.cv.parentElement,hero=this.cv===$('#hc'),w=hero?this.cv.clientWidth:p.clientWidth,h=hero?this.cv.clientHeight:p.clientHeight;if(!w||!h)return;this.r.setPixelRatio(Math.min(devicePixelRatio,Q));this.r.setSize(w,h,false);this.c.aspect=w/h;this.c.updateProjectionMatrix()}
cam(k){this.c.position.set(...VIEWS[k]);this.ctl.target.set(0,0,0);this.ctl.update()}
ap(){const e=1-Math.pow(1-this.k,3),t=this.t,p=this.pivot;p.scale.setScalar(Math.max(t.s*e,.001));p.position.set(t.px,t.py,t.pz);p.rotation.set(t.rx*D,t.ry*D,t.rz*D)}
set(obj,meta){if(this.inner){this.pivot.remove(this.inner);this.inner.traverse(dis)}
const b=new T.Box3().setFromObject(obj),sz=b.getSize(new T.Vector3()),ct=b.getCenter(new T.Vector3()),sc=2/(Math.max(sz.x,sz.y,sz.z)||1);
const inn=this.inner=new T.Group();inn.add(obj);obj.position.sub(ct);inn.scale.setScalar(sc);let me=0,tr=0;const ms=new Set();
obj.traverse(o=>{if(o.isMesh){me++;o.castShadow=o.receiveShadow=true;const g=o.geometry;tr+=(g.index?g.index.count:g.attributes.position.count)/3;[].concat(o.material).forEach(m=>ms.add(m))}});
this.pivot.add(inn);this.gr.position.y=-sz.y*sc/2-.001;this.t={s:1,px:0,py:0,pz:0,rx:0,ry:0,rz:0};this.k=this.fix?1:0;this.ap();
this.info={...meta,dim:sz,me,tr:Math.round(tr),ms:[...ms]};this.onset&&this.onset(this)}
parse(d,meta){return new Promise((ok,no)=>new T.GLTFLoader().parse(d,'',g=>{this.set(g.scene,meta);ok()},e=>no(e)))}
async open(blob,name,tag){const ld=$('#ld'),er=$('#er');er.classList.remove('on');ld.classList.add('on');
try{const gl=/\.gltf$/i.test(name);await this.parse(gl?await blob.text():await blob.arrayBuffer(),{name,fmt:gl?'GLTF':'GLB',tag,size:blob.size,blob});this.cam('i')}catch(e){$('#em').textContent='El archivo no es un GLB/GLTF válido o depende de recursos externos.';er.classList.add('on')}ld.classList.remove('on')}
snap(){this.r.render(this.s,this.c);return this.cv.toDataURL('image/png')}}
/* ---- datos demo ---- */
const DM={};const tv=new V(document.createElement('canvas'),{fixed:256,pd:true});
const exp=(o,cb)=>new T.GLTFExporter().parse(o,cb,{binary:true});
const card=(d,fn)=>{const b=document.createElement('button');b.className='mc';b.innerHTML=(DM[d.id]?`<img alt="${d.n}" src="${DM[d.id].th}">`:'<div class="sk"></div>')+`<span>${d.n}<small>${d.c} · GLB</small></span>`;b.onclick=()=>fn(d);return b};
const fill=(el,fn)=>{el.replaceChildren(...DEMO.map(d=>card(d,fn)))};
const hv=new V($('#hc'));hv.fl=true;hv.ctl.autoRotate=true;hv.ctl.autoRotateSpeed=1.6;hv.ctl.enableZoom=false;hv.ctl.enablePan=false;hv.rim.intensity=3;
const v=new V($('#cv'),{pd:true});
const openDemo=d=>{const x=DM[d.id];if(x)v.open(new File([x.blob],d.id+'.glb',{type:'model/gltf-binary'}),d.id+'.glb','Demo: '+d.n)};
const cartas=(el,fn)=>{el.replaceChildren(...DEMO.map(d=>{const a=document.createElement('article');a.className='carta';a.innerHTML=`<div class="carta-in"><div class="carta-logo f-th">${DM[d.id]?`<img alt="${d.n}" src="${DM[d.id].th}" width="210" height="210">`:'<div class="sk" style="width:100%;height:100%"></div>'}</div><h3>${d.n}</h3><p class="plan">${d.c} · GLB</p><button class="add" type="button"><svg aria-hidden="true"><use href="#i-cubo"/></svg>Abrir en el visor</button></div>`;a.querySelector('.add').onclick=()=>fn(d);return a}))};
const goDemo=d=>{go('home');openDemo(d)};
cartas($('#g1'),goDemo);v.pz=true;(async()=>{for(const d of DEMO){try{const buf=await new Promise(ok=>exp(d.f(),ok));await tv.parse(buf,{});DM[d.id]={blob:new Blob([buf],{type:'model/gltf-binary'}),th:tv.snap()};
if(d.id==='robot'){await hv.parse(buf.slice(0),{});hv.cam('i')}}catch(e){console.error(e)}}
cartas($('#g1'),goDemo);fill($('#g2'),goDemo);fill($('#g3'),goDemo);$('#ld').classList.remove('on');openDemo(DEMO[1])})();
/* ---- panel ---- */
const TR=[['s','Escala',.1,3,.01],['px','Pos X',-3,3,.05],['py','Pos Y',-3,3,.05],['pz','Pos Z',-3,3,.05],['rx','Rot X',-180,180,1],['ry','Rot Y',-180,180,1],['rz','Rot Z',-180,180,1]];
$('#tr').innerHTML=TR.map(([k,l,a,b,s])=>`<div class="r"><span>${l}</span><input type="range" id="t-${k}" min="${a}" max="${b}" step="${s}"><output id="o-${k}"></output></div>`).join('');
const sync=()=>TR.forEach(([k])=>{$('#t-'+k).value=v.t[k];$('#o-'+k).textContent=(+v.t[k]).toFixed(k==='s'?2:1)});
TR.forEach(([k])=>$('#t-'+k).oninput=e=>{v.t[k]=+e.target.value;v.k=1;v.ap();sync()});
$('#b-rt').onclick=()=>{v.t={s:1,px:0,py:0,pz:0,rx:0,ry:0,rz:0};v.ap();sync()};
v.onset=x=>{const i=x.info,d=i.dim;$('#nm').textContent=i.name;$('#fm').textContent=i.tag||'Archivo local';sync();
$('#inf').innerHTML=`<dt>Nombre</dt><dd>${i.name}</dd><dt>Formato</dt><dd>${i.fmt}</dd><dt>Tamaño</dt><dd>${kb(i.size)}</dd><dt>Dimensiones</dt><dd>${d.x.toFixed(2)} × ${d.y.toFixed(2)} × ${d.z.toFixed(2)} u</dd><dt>Meshes</dt><dd>${i.me}</dd><dt>Triángulos</dt><dd>${i.tr.toLocaleString('es')}</dd>`;
$('#mt').innerHTML=i.ms.map((m,n)=>`<div class="r" style="grid-template-columns:1fr auto"><span>${m.name||'Material '+(n+1)}</span>${m.color?`<input type="color" value="#${m.color.getHexString()}" data-i="${n}">`:''}</div>`).join('')||'Sin materiales';
$$('#mt input').forEach(e=>e.oninput=()=>i.ms[e.dataset.i].color.set(e.value))};
/* ---- controles ---- */
$('#b-c').onclick=()=>{v.ctl.target.set(0,0,0);v.ctl.update()};$('#b-r').onclick=()=>v.cam('i');
$$('[data-cam]').forEach(b=>b.onclick=()=>v.cam(b.dataset.cam));
$('#b-a').onclick=e=>{v.ctl.autoRotate=!v.ctl.autoRotate;e.target.classList.toggle('on',v.ctl.autoRotate)};
$('#b-l').onclick=e=>{const on=e.target.classList.toggle('on');v.key.visible=v.rim.visible=v.fill.visible=on};
$$('[data-bg]').forEach(b=>b.onclick=()=>$('#vw').style.background=b.dataset.bg);
$('#d1').onclick=()=>v.info?.blob?dl(v.info.blob,v.info.name):toast('No hay modelo cargado');
$('#d2').onclick=()=>{if(!v.inner)return toast('No hay modelo cargado');exp(v.pivot,r=>dl(new Blob([r],{type:'model/gltf-binary'}),v.info.name.replace(/\.\w+$/,'')+'-forma3d.glb'),)};
$('#q').onchange=e=>{Q=+e.target.value;VS.forEach(x=>x.rs())};$('#sh').onchange=e=>{v.key.castShadow=hv.key.castShadow=e.target.checked};
/* ---- navegación ---- */
function go(x){hv.pz=true;v.pz=false;$('#st').classList.add('on');document.body.style.overflow='hidden';$$('.p').forEach(p=>p.classList.toggle('on',p.id===x));$$('#sb [data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v===x));if(x==='space')gal();setTimeout(()=>v.rs(),60)}
$$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));$$('#sb [data-v]').forEach(b=>b.onclick=()=>go(b.dataset.v));
$('#cl').onclick=()=>{hv.pz=false;v.pz=true;$('#st').classList.remove('on');document.body.style.overflow=''};
/* ---- IndexedDB / Mi espacio ---- */
const db=new Promise((ok,no)=>{try{const q=indexedDB.open('forma3d',1);q.onupgradeneeded=()=>q.result.createObjectStore('m',{keyPath:'id'});q.onsuccess=()=>ok(q.result);q.onerror=()=>no()}catch(e){no()}});
const tx=async(m,f)=>{const d=await db;return new Promise((ok,no)=>{const r=f(d.transaction('m',m).objectStore('m'));r.onsuccess=()=>ok(r.result);r.onerror=no})};
async function gal(){const el=$('#g4');try{const a=(await tx('readonly',s=>s.getAll())).sort((x,y)=>y.date-x.date);
el.replaceChildren(...(a.length?a.map(r=>{const d=document.createElement('div');d.className='mc';d.style.cursor='default';d.innerHTML=`<img alt="" src="${r.th}"><span>${r.name}<small>${r.fmt} · ${new Date(r.date).toLocaleDateString('es')}</small></span><div style="display:flex;gap:.4rem;padding:0 .8rem .8rem"><button class="btn" style="padding:.3rem .7rem">Abrir</button><button class="btn" style="padding:.3rem .7rem">Eliminar</button></div>`;
const [o,x]=d.querySelectorAll('button');o.onclick=()=>{go('home');v.open(new File([r.blob],r.name),r.name)};x.onclick=async()=>{await tx('readwrite',s=>s.delete(r.id));gal()};return d}):[Object.assign(document.createElement('p'),{textContent:'Aún no has cargado modelos.',style:'color:var(--m)'})]))}catch(e){el.textContent='IndexedDB no está disponible en este navegador.'}}
async function up(files){const f=files[0];if(!f)return;if(!/\.(glb|gltf)$/i.test(f.name))return toast('Selecciona un archivo .glb o .gltf');go('home');await v.open(f,f.name);
if(!v.info||v.info.name!==f.name)return;try{await tx('readwrite',s=>s.put({id:Date.now()+Math.random(),name:f.name,fmt:v.info.fmt,date:Date.now(),blob:f,th:v.snap()}));toast('Guardado en Mi espacio')}catch(e){toast('Cargado (sin guardar en este navegador)')}}
['#f1','#f3'].forEach(s=>$(s).onchange=e=>{up(e.target.files);e.target.value=''});
$('#clr').onclick=async()=>{try{await tx('readwrite',s=>s.clear());toast('Mi espacio vaciado')}catch(e){toast('No se pudo borrar')}};
/* ---- imagen de referencia ---- */
let rurl;function setRef(f){if(!f)return;if(!['image/png','image/jpeg','image/webp'].includes(f.type))return toast('Formato no admitido. Usa PNG, JPG o WEBP');
rurl&&URL.revokeObjectURL(rurl);rurl=URL.createObjectURL(f);$('#ri').src=rurl;$('#rn').textContent=`${f.name} · ${f.type.split('/')[1].toUpperCase()} · ${kb(f.size)}`;$('#rp').hidden=false;$('#dz').hidden=true;
$('#rf').innerHTML=`<h4>Referencia</h4><img src="${rurl}" alt="Referencia" style="width:100%;border-radius:10px">`}
$('#f2').onchange=e=>{setRef(e.target.files[0]);e.target.value=''};
$('#rc').onclick=()=>$('#f2').click();
$('#rd').onclick=()=>{URL.revokeObjectURL(rurl);rurl=null;$('#ri').removeAttribute('src');$('#rp').hidden=true;$('#dz').hidden=false;$('#rf').innerHTML=''};
const dz=$('#dz');['dragenter','dragover'].forEach(n=>dz.addEventListener(n,e=>{e.preventDefault();dz.classList.add('dr')}));['dragleave','drop'].forEach(n=>dz.addEventListener(n,e=>{e.preventDefault();dz.classList.remove('dr')}));dz.addEventListener('drop',e=>setRef(e.dataTransfer.files[0]));

})();
})();
