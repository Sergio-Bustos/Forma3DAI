/* Efectos visuales: escena 3D de fondo (WebGL puro), chispas, botones imán y portada viva. */
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RED=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- fondo 3D: esfera que se deforma, cubos flotantes y un terreno de puntos en ola ---------- */
(()=>{
  const cv=$("#fondo3d"),gl=cv.getContext("webgl",{antialias:true,alpha:true});if(!gl)return;
  const vs=`attribute vec3 P;uniform float t,asp,modo,esc,dpr;uniform vec3 pos;uniform vec2 m;varying vec3 c;varying float a;
  mat3 ry(float q){float C=cos(q),S=sin(q);return mat3(C,0,-S,0,1,0,S,0,C);}
  mat3 rx(float q){float C=cos(q),S=sin(q);return mat3(1,0,0,0,C,S,0,-S,C);}
  void main(){vec3 p=P;float k;
    if(modo<.5){float w=sin(p.x*3.+t*1.4)*sin(p.y*3.+t*1.1)*sin(p.z*3.+t*.8);p*=1.+w*.34;p=ry(t*.25+m.x)*rx(t*.17+m.y*.7)*p*esc+pos;k=.5+w*.9+p.y*.15;a=.75;}
    else if(modo<1.5){p=ry(t*.7+pos.x)*rx(t*.5+pos.y)*p*esc+pos;p.y+=sin(t+pos.x*3.)*.18;k=fract(pos.x*.37);a=.8;}
    else{float h=sin(p.x*.9+t*1.2)*.28+cos(p.z*1.3-t*1.6)*.24;p.y=-2.5+h;p.x+=m.x*.6;k=.5+h*1.4;a=clamp(1.-(-p.z)/11.,0.,1.)*.9;}
    float z=6.-p.z;gl_Position=vec4(p.x*2.4/asp,p.y*2.4,0.,z);gl_PointSize=dpr*13./z;
    k=clamp(k,0.,1.);c=mix(vec3(.88,.08,.42),vec3(1.,.42,.12),smoothstep(0.,.5,k));c=mix(c,vec3(.24,1.,.82),smoothstep(.55,1.,k));}`;
  const fs=`precision mediump float;varying vec3 c;varying float a;uniform float al,pt;void main(){if(pt>.5&&length(gl_PointCoord-.5)>.5)discard;gl_FragColor=vec4(c*a*al,a*al);}`;
  const p=gl.createProgram();
  [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]].forEach(([y,s])=>{const o=gl.createShader(y);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(p,o)});
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){console.warn(gl.getProgramInfoLog(p));return}
  gl.useProgram(p);
  const U={};["t","asp","modo","esc","dpr","pos","m","al","pt"].forEach(n=>U[n]=gl.getUniformLocation(p,n));
  const AP=gl.getAttribLocation(p,"P");gl.enableVertexAttribArray(AP);
  const buf=d=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);return{b,n:d.length/3}};
  /* esfera geodésica en líneas */
  const f=(1+Math.sqrt(5))/2,norm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)};
  const V=[[-1,f,0],[1,f,0],[-1,-f,0],[1,-f,0],[0,-1,f],[0,1,f],[0,-1,-f],[0,1,-f],[f,0,-1],[f,0,1],[-f,0,-1],[-f,0,1]].map(norm);
  let C=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]].map(c=>c.map(i=>V[i]));
  for(let n=0;n<3;n++){const nu=[];C.forEach(([a,b,c])=>{const m=(x,y)=>norm(x.map((v,i)=>v+y[i])),ab=m(a,b),bc=m(b,c),ca=m(c,a);nu.push([a,ab,ca],[b,bc,ab],[c,ca,bc],[ab,bc,ca])});C=nu}
  const lin=[],pun=[];C.forEach(([a,b,c])=>{lin.push(...a,...b,...b,...c,...c,...a);pun.push(...a)});
  const cubo=[];const Q=[-1,1];Q.forEach(a=>Q.forEach(b=>{cubo.push(-1,a,b,1,a,b,a,-1,b,a,1,b,a,b,-1,a,b,1)}));
  const suelo=[];for(let x=-30;x<=30;x++)for(let z=0;z<34;z++)suelo.push(x*.3,0,2-z*.38);
  const bl=buf(lin),bpt=buf(pun),bc=buf(cubo),bs=buf(suelo);
  const usa=b=>{gl.bindBuffer(gl.ARRAY_BUFFER,b.b);gl.vertexAttribPointer(AP,3,gl.FLOAT,false,0,0)};
  let asp=1,dpr=1,mx=0,my=0,sx=0,sy=0;
  const mide=()=>{dpr=Math.min(devicePixelRatio||1,1.5);cv.width=cv.clientWidth*dpr;cv.height=cv.clientHeight*dpr;asp=cv.clientWidth/cv.clientHeight;gl.viewport(0,0,cv.width,cv.height);if(RED)dibuja(3000)};
  addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
  function dibuja(ms){
    const t=ms/1000,s=scrollY/innerHeight,h=Math.min(1,s),ancho=asp>1;
    sx+=(mx-sx)*.05;sy+=(my-sy)*.05;
    gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
    gl.uniform1f(U.t,t);gl.uniform1f(U.asp,asp);gl.uniform1f(U.dpr,dpr);gl.uniform2f(U.m,sx*1.6,sy*1.6);
    const an=2.5*asp;
    gl.uniform1f(U.modo,2);gl.uniform1f(U.al,.75);gl.uniform1f(U.pt,1);usa(bs);gl.drawArrays(gl.POINTS,0,bs.n);
    /* esfera: detrás del modelo de la portada y luego acompaña el recorrido */
    const x=ancho?an*.46-h*Math.sin(s)*an*.3:0,y=ancho?0:-1.15+h*1.6,e=ancho?1.7:Math.max(.8,asp*2);
    gl.uniform1f(U.modo,0);gl.uniform3f(U.pos,x,y,0);gl.uniform1f(U.esc,e);
    gl.uniform1f(U.al,(ancho?.55:.42)-h*(ancho?.34:.32));gl.uniform1f(U.pt,0);usa(bl);gl.drawArrays(gl.LINES,0,bl.n);
    gl.uniform1f(U.al,(ancho?.9:.65)-h*(ancho?.55:.5));gl.uniform1f(U.pt,1);usa(bpt);gl.drawArrays(gl.POINTS,0,bpt.n);
    gl.uniform1f(U.modo,1);gl.uniform1f(U.pt,0);gl.uniform1f(U.al,.55);usa(bc);
    [[-.9,.75,.16],[.92,-.45,.22],[-.8,-.5,.11],[.15,.9,.1],[.75,.8,.13],[-.35,.25,.07]].forEach((q,i)=>{
      const yy=((q[1]*2.2+s*(.5+i*.12)+2.6)%5.2)-2.6;gl.uniform3f(U.pos,q[0]*an*.95,yy,-.5);gl.uniform1f(U.esc,q[2]);gl.drawArrays(gl.LINES,0,bc.n)});
  }
  addEventListener("resize",mide);mide();
  if(!RED){const lazo=ms=>{if(!document.hidden&&!document.body.classList.contains("en-st"))dibuja(ms);requestAnimationFrame(lazo)};requestAnimationFrame(lazo)}
})();

/* ---------- chispas 3D al tocar botones y tarjetas ---------- */
(()=>{
  if(RED)return;const cv=$("#chispas"),x=cv.getContext("2d");let L=[],on=false;
  function paso(){x.clearRect(0,0,innerWidth,innerHeight);L=L.filter(p=>p.v>0);
    L.forEach(p=>{p.vy+=.22;p.x+=p.vx;p.y+=p.vy;p.r+=p.g;p.v-=.022;x.save();x.globalAlpha=Math.max(0,p.v);x.translate(p.x,p.y);x.rotate(p.r);x.scale(1,Math.cos(p.r*2));x.fillStyle=p.c;x.beginPath();x.moveTo(0,-p.s);x.lineTo(p.s,p.s);x.lineTo(-p.s,p.s);x.fill();x.restore()});
    if(L.length)requestAnimationFrame(paso);else on=false}
  document.addEventListener("click",e=>{
    if(!e.isTrusted||!e.clientX||!e.target.closest(".btn,.tj,.dock button,.f,.ir-inicio"))return;
    const d=Math.min(devicePixelRatio||1,2);cv.width=innerWidth*d;cv.height=innerHeight*d;x.setTransform(d,0,0,d,0,0);
    for(let i=0;i<22;i++){const a=Math.random()*6.283,v=2+Math.random()*6;L.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*v,vy:Math.sin(a)*v-3,r:Math.random()*6,g:(Math.random()-.5)*.4,s:3+Math.random()*5,c:["#ff4d2e","#ff2d78","#ffd23f","#3dffd0"][i%4],v:1})}
    if(!on){on=true;requestAnimationFrame(paso)}
  },true);
})();

/* ---------- botones imán ---------- */
if(matchMedia("(pointer: fine)").matches&&!RED)$$(".pt-acc .btn,.ct-acc .btn").forEach(b=>{
  b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.18}px ${(e.clientY-r.top-r.height/2)*.3}px`});
  b.addEventListener("pointerleave",()=>b.style.translate="")});

/* ---------- la portada cambia de modelo sola hasta que la persona lo toca ---------- */
(()=>{
  const dk=$("#dock"),hc=$("#hc");if(!dk||RED)return;let libre=true,i=0;
  [dk,hc].forEach(el=>el.addEventListener("pointerdown",()=>libre=false));
  setInterval(()=>{
    if(!libre||document.hidden||!window.THREE||document.body.classList.contains("en-st")||!document.body.classList.contains("listo")||scrollY>innerHeight*.5)return;
    const b=[...dk.children];if(!b.length)return;const n=b[i=(i+1)%b.length],x=dk.scrollLeft;n.click();
    dk.scrollTo({left:n.offsetLeft-dk.offsetLeft-dk.clientWidth/2+28,behavior:"smooth"});
  },3800);
})();

/* ---------- botón flotante al pasar la portada ---------- */
const fl=$("#flota"),pt=$("#pt"),ct=$("#estudio");
const ver=()=>fl.classList.toggle("ve",pt.getBoundingClientRect().bottom<innerHeight*.4&&ct.getBoundingClientRect().top>innerHeight*.7);
addEventListener("scroll",ver,{passive:true});ver();
})();
