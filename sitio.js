// Refugio de Tota
{
const $=i=>document.getElementById(i),q=s=>[...document.querySelectorAll(s)];
document.documentElement.classList.add('js');
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),suave=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
// La escena mide el alto grande de la pantalla (sin barras del navegador) y no cambia cuando las barras se esconden: asi nada salta.
const escena=document.querySelector('.escena'),alto=()=>escena.offsetHeight,corto=()=>$('regla').offsetHeight||innerHeight;
const avance=e=>cl(-e.getBoundingClientRect().top/(e.offsetHeight-alto()));
const ver=(e,o)=>{e.style.opacity=o;e.style.visibility=o?'visible':'hidden'};

// --- portada: un dia en el valle ---
const dia=$('inicio'),cielos=q('.cielo img'),tierras=q('.tierra img'),textos=q('.textos>div'),postes=q('.cerca button');
const h1=document.querySelector('h1'),sol=$('sol'),est=$('estrellas'),ven=$('ventana'),barra=$('barra');
function portada(){
 const t=avance(dia)*3,W=escena.offsetWidth,H=corto();
 for(let i=1;i<4;i++){const o=i===2?suave(1.34,1.68,t):suave(i-.8,i-.15,t);cielos[i].style.opacity=o;tierras[i].style.opacity=i===1?o*(1-suave(1.68,1.78,t)):o}
 tierras[0].style.opacity=1-suave(1.68,1.78,t);
 h1.style.transform=`translateY(${suave(.1,.95,t)*62}vh)`;h1.style.visibility=t>.98?'hidden':'visible';
 // El sol sube hasta el mediodia, baja al resplandor real de la foto de la tarde (48,8% y 32,3% de la foto) y se esconde tras las montanas.
 const foto=document.querySelector('.foto'),fh=foto.offsetHeight,fx=W/2+(.488-.5)*fh*4/3,fy=foto.offsetTop+.3227*fh,baja=suave(1,1.8,t),cae=suave(2.12,2.6,t);
 const sx=W*(.7-.12*suave(0,1,t)),sy=H*(.42-.2*suave(0,1,t));
 sol.style.transform=`translate(${sx+(fx-sx)*baja}px,${sy+(fy-sy)*baja+cae*fh*.17}px)`;
 sol.style.color=t>1.5?'#e9573a':'#ffe08a';sol.style.setProperty('--giro',quieto?'0deg':t*22+'deg');sol.style.visibility=t>2.62?'hidden':'visible';
 est.style.opacity=suave(2.3,2.85,t);
 const v=suave(2.4,2.9,t);ver(ven,v);ven.style.transform=quieto?'':`translateY(${(1-v)*60}px)`;
 textos.forEach((e,i)=>ver(e,cl((.5-Math.abs(t-i))/.11)));
 const n=Math.round(t);postes.forEach((e,i)=>i===n?e.setAttribute('aria-current','true'):e.removeAttribute('aria-current'));
 barra.classList.toggle('claro',t>1.45);
 barra.classList.toggle('solida',dia.getBoundingClientRect().bottom<barra.offsetHeight+4);
}
function cieloNocturno(){
 const d=Math.min(devicePixelRatio||1,2),w=est.clientWidth,h=est.clientHeight,c=est.getContext('2d');est.width=w*d;est.height=h*d;c.scale(d,d);
 let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;c.fillStyle='#fff';
 for(let i=0;i<Math.min(420,w*h/2200);i++){c.globalAlpha=.25+r()*.75;const z=r();c.beginPath();c.arc(r()*w,r()*h*.86,z>.95?1.7:.5+z*.6,0,7);c.fill()}
}
postes.forEach((b,i)=>b.addEventListener('click',()=>scrollTo({top:dia.offsetTop+(dia.offsetHeight-alto())*i/3,behavior:quieto?'auto':'smooth'})));

// --- la leyenda de la laguna ---
const lag=$('laguna'),relatos=q('.relato>div'),verdes=q('.verde'),svg=$('cuento');
const figura=(x,y,c,brazos)=>`<g transform="translate(${x} ${y})"><path d="M-21 0 L0 -56 21 0Z" fill="${c}"/>${brazos?`<path d="M-4 -40 L-26 -70 M4 -40 L28 -72" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`:''}<circle cy="-66" r="11" fill="#5a2c12"/><path d="M-11 -70 h22" stroke="#ffd24a" stroke-width="5"/><path d="M-6 -73 l-4 -15 M0 -74 v-18 M6 -73 l4 -15" stroke="${c}" stroke-width="5" stroke-linecap="round"/></g>`;
$('gente').innerHTML=figura(250,552,'#17386b')+figura(296,552,'#b3412b')+figura(342,556,'#f3e2b8')+figura(396,574,'#c8452b',true)+figura(1100,554,'#b3412b')+figura(1150,552,'#17386b')+figura(1052,566,'#6a2f6e',true);
const u=()=>parseFloat(getComputedStyle(document.documentElement).fontSize)/16;
function encuadre(){
 const W=escena.offsetWidth,H=alto(),a=W/H,cifras=document.querySelector('.cifras'),rel=document.querySelector('.relato');
 let x=0,y=0,w=1440,h=900,ky=1,ks=1;
 if(a>1.25&&H<480){w=1560;h=w/a;x=-400;y=Math.min(1290,900+(H-corto())*w/W)-h}
 else if(a<=1.25){
  w=880;h=Math.max(w/a,900);x=284;const e=w/W;
  y=872+(cifras.offsetHeight+H-corto()+40*u())*e-h;
  // en pantallas altas las montanas y el sol crecen hasta llenar el cielo bajo el texto
  const texto=y+(rel.offsetTop+rel.offsetHeight)*e;ky=cl((560-texto-150)/298,.72,2.3);ks=ky<1?.78:1+cl(ky-1)*.45;
 }
 svg.setAttribute('viewBox',`${x} ${y} ${w} ${h}`);
 $('capas').style.display=a>1.25?'none':'';
 q('.mont').forEach(m=>m.setAttribute('transform',`translate(0 ${560*(1-ky)}) scale(1 ${ky})`));
 $('solCuento').setAttribute('transform',a<=1.25?`translate(1010 ${560-264*ky-62*ks}) scale(${2.35*ks})`:'translate(1050 272) scale(2.35)');
}
function leyenda(){
 const t=avance(lag)*3;
 relatos.forEach((e,i)=>ver(e,cl((.5-Math.abs(t-i))/.11)));
 const tiro=cl((t-.75)/.45),x=424+(912-424)*tiro,y=500+(700-500)*tiro-230*Math.sin(Math.PI*tiro);
 const disco=$('disco');disco.setAttribute('transform',`translate(${x} ${y}) rotate(${tiro*540}) scale(${1-.25*Math.sin(tiro*9)} 1)`);disco.style.opacity=t>.6&&t<1.75?1:0;
 const herida=suave(1.2,1.9,t),onda=quieto?0:Math.sin(t*9)*7*(1-herida);
 $('serpiente').setAttribute('transform',`translate(${onda} ${herida*46}) rotate(${-herida*7} 700 800)`);$('serpiente').style.opacity=1-suave(2.2,2.5,t);
 const cae=cl((t-1.7)/.5);$('esmeralda').setAttribute('transform',`translate(${1040-300*cae} ${440-120*Math.sin(Math.PI*Math.min(1,cae*1.15))+400*cae*cae}) rotate(${cae*220}) scale(${1.15})`);
 $('esmeralda').style.opacity=t>1.6?1-suave(2.2,2.4,t):0;
 const llena=suave(2.15,2.85,t);$('agua').setAttribute('transform',`translate(${quieto?0:Math.sin(t*6)*12} ${880-llena*326})`);
 const v=suave(2.3,2.9,t);verdes.forEach(e=>e.setAttribute('opacity',v));$('cieloAgua').setAttribute('opacity',v);$('isla').setAttribute('opacity',suave(2.6,2.95,t));
 $('solCuento').setAttribute('fill',t>2.5?'#ffe08a':'#c8452b');$('solCuento').style.setProperty('--giro',quieto?'0deg':t*18+'deg');
 ver(document.querySelector('.cifras'),suave(2.7,2.95,t));
}

// --- el camino de la guia ---
const cam=$('camino');
function camino(){const r=cam.getBoundingClientRect();cam.style.setProperty('--p',cl((innerHeight*.6-r.top)/r.height).toFixed(4))}

// --- ventanas que se abren ---
const cuartos=q('.cuarto');
if(quieto||!('IntersectionObserver'in window))cuartos.forEach(c=>c.classList.add('abierta'));
else{const mira=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('abierta');mira.unobserve(e.target)}}),{threshold:.35});cuartos.forEach(c=>mira.observe(c))}

// --- visor de fotos ---
const visor=$('visor');let foto=0;
function muestra(i){foto=(i+cuartos.length)%cuartos.length;const m=cuartos[foto].querySelector('img');$('grande').src=m.src;$('grande').alt=m.alt;$('pieFoto').textContent=cuartos[foto].querySelector('h3').textContent}
cuartos.forEach((c,i)=>c.querySelector('button').addEventListener('click',()=>{muestra(i);visor.showModal()}));
$('ant').addEventListener('click',()=>muestra(foto-1));$('sig').addEventListener('click',()=>muestra(foto+1));$('cierra').addEventListener('click',()=>visor.close());
visor.addEventListener('click',e=>{if(e.target===visor)visor.close()});
visor.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')muestra(foto-1);if(e.key==='ArrowRight')muestra(foto+1)});

// --- menu, mapas e idioma ---
const menu=$('menu'),abre=$('abre'),pon=v=>{menu.classList.toggle('abierto',v);abre.setAttribute('aria-expanded',v)};
abre.addEventListener('click',()=>pon(!menu.classList.contains('abierto')));
menu.addEventListener('click',e=>{if(e.target.closest('a'))pon(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')pon(false)});
q('[data-m]').forEach(a=>{a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(a.dataset.m);a.target='_blank';a.rel='noopener'});
const tr=q('[data-en]');tr.forEach(e=>e.dataset.es=e.textContent);
function idioma(l){
 document.documentElement.lang=l;tr.forEach(e=>e.textContent=e.dataset[l]);
 document.title=l==='en'?'Refugio de Tota - Country house in Boyacá, Colombia':'Refugio de Tota - Casa de campo en Boyacá';
 for(const k of['es','en'])$(k).setAttribute('aria-pressed',k===l);
 try{localStorage.setItem('refugio-idioma',l)}catch{}
}
$('es').addEventListener('click',()=>idioma('es'));$('en').addEventListener('click',()=>idioma('en'));
let g=null;try{g=localStorage.getItem('refugio-idioma')}catch{}
if(g==='en'||(!g&&!/^es/i.test(navigator.language||'es')))idioma('en');

let pend=false;
const pinta=()=>{pend=false;portada();leyenda();camino()};
const pide=()=>{if(!pend){pend=true;requestAnimationFrame(pinta)}};
addEventListener('scroll',pide,{passive:true});
let medida='';addEventListener('resize',()=>{const m=escena.offsetWidth+'x'+alto();if(m!==medida){medida=m;cieloNocturno();encuadre()}pide()});
cieloNocturno();encuadre();pinta();
}
