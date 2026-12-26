const JCLOSED=new Set();const litObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('lit');litObs.unobserve(e.target)}}),{threshold:.15});let PALL=false;const PSHOW=6;const pBtn=(n=document.querySelectorAll('#cards>.card').length)=>PALL?`<button type="button" class="btn s pmore" data-pless aria-expanded="true">Show less <span class="ar">↑</span></button>`:`<button type="button" class="btn s pmore" data-pall aria-expanded="false">Show all ${n} projects <span class="ar">↓</span></button>`;

{
const HEAD=document.getElementById('head').textContent;
const SHELL=document.getElementById('shell').innerHTML;
const CSS=document.getElementById('css').textContent;
const APP=document.getElementById('app').textContent;
const ORIG=JSON.parse(document.getElementById('data').textContent);
let D=structuredClone(ORIG),EDIT=false,ART=null,CAN=false,SAMPLE=null,DIRTY=false,UNLOCKED=false;
document.body.prepend(document.getElementById('shell').content.cloneNode(true));
const $=s=>document.querySelector(s);
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rich=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const plain=s=>String(s??'').replace(/\*\*/g,'');
const url=u=>/^(https:\/\/[^\s]+\.[^\s]+|mailto:\S+)$/.test(u||'')?esc(u):'';
const get=p=>p.split('.').reduce((o,k)=>o?.[k],D);
const set=(p,v)=>{const ks=p.split('.'),last=ks.pop();const o=ks.reduce((o,k)=>o?.[k],D);if(o)o[last]=v};
const slug=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'project';
// editable field: kind t text, r rich (**bold**), a comma list, n number
const F=(p,tag='span',cls='',kind='t')=>{const v=get(p);
  const shown=EDIT?esc(kind==='a'?(v||[]).join(', '):v):(kind==='r'?rich(v):esc(v));
  return `<${tag}${cls?` class="${cls}"`:''}${EDIT?` data-k="${p}" data-kind="${kind}" contenteditable="plaintext-only" spellcheck="true"`:''}>${shown}</${tag}>`};
const ctl=(list,i)=>EDIT?`<div class="ctl"><button type="button" data-act="up" data-l="${list}" data-i="${i}" aria-label="Move up">↑</button><button type="button" data-act="down" data-l="${list}" data-i="${i}" aria-label="Move down">↓</button><button type="button" data-act="del" data-l="${list}" data-i="${i}" aria-label="Remove">✕</button></div>`:'';
const add=(list,label)=>`<button type="button" class="add" data-act="add" data-l="${list}">+ ${label}</button>`;
const NEW={hero:{n:'0',t:'New figure'},bars:{t:'New metric',d:'Change',a:'Before',aw:100,b:'After',bw:50},big:{n:'0',t:'What this number means'},principles:{k:'new_principle',v:'[tools]'},
  jobs:{now:false,when:'Dates',h:'Role title',o:'Company · City',li:['What you did and the result.']},li:'New bullet.',
  projects:{f:false,id:'',k:'Headline result',h:'Project name',m:'Context',p:'What it does and why it matters.',t:['Tag'],role:'Your role',when:'When',sum:'One-line summary.',problem:'',built:[],arch:[],results:[],lessons:[],rel:[]},
  built:'What you built or did.',arch:{n:'Step',d:'What happens here'},results:{n:'0',t:'What changed'},lessons:'What you learned.',rel:{l:'Article title',u:'https://'},
  stack:{g:'Group',h:'Area',i:['Tool']},path:{y:'When',h:'Step',s:''},pillars:{i:'cloud',h:'Pillar',p:'What it means.'},writing:{h:'Title',p:'Short description',u:''},links:{l:'Label',u:'https://'},
  series:{h:'Series name',p:'What the series covers.',posts:[{t:'Post title',u:'https://'}]},posts:{t:'Post title',u:'https://'},roles:'Role',skills:'Skill',ai:{i:'u_ai',h:'Where AI helps',p:'What it changed for you.'},fails:{h:'What went wrong',what:'What happened.',lesson:'What you changed afterwards.',u:''},wins:'A result with a **number**.'};
const ic={
  shield:'<path d="M22 4 L38 10 V22 C38 31 31 38 22 41 C13 38 6 31 6 22 V10 Z" fill="none" stroke="#00ca8e" stroke-width="3" stroke-linejoin="round"/><path d="M15 22 l5 5 l9-10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  ai:'<rect x="9" y="9" width="26" height="26" rx="6" fill="none" stroke="#00ca8e" stroke-width="3"/><path d="M4 16h5M4 28h5M35 16h5M35 28h5M16 4v5M28 4v5M16 35v5M28 35v5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="22" cy="22" r="5" fill="currentColor"/>',
  cloud:'<path d="M12 33 a8 8 0 0 1 0-16 a11 11 0 0 1 21-3 a9 9 0 0 1 1 19 z" fill="none" stroke="#00ca8e" stroke-width="3" stroke-linejoin="round"/><path d="M17 26 l4 4 l7-8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  book:'<path d="M6 9 C13 7 18 8 22 12 C26 8 31 7 38 9 V36 C31 34 26 35 22 39 C18 35 13 34 6 36 Z" fill="none" stroke="#00ca8e" stroke-width="3" stroke-linejoin="round"/><path d="M22 12 V39" stroke="currentColor" stroke-width="3"/>'};
let FILTER='All';
const ui=(k,cls='ui')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GL[k]||GL.u_cloud}</svg>`;

// ---- AWS-style diagrams (original glyphs, not AWS's icon set) ----
// Icons: Tabler Icons (MIT licence, tabler.io), paths inlined
const GL={"lambda": "<path d=\"M6 20l6.5 -9\"/> <path d=\"M19 20c-6 0 -6 -16 -12 -16\"/>", "container": "<path d=\"M20 4v.01\"/> <path d=\"M20 20v.01\"/> <path d=\"M20 16v.01\"/> <path d=\"M20 12v.01\"/> <path d=\"M20 8v.01\"/> <path d=\"M8 5a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1l0 -14\"/> <path d=\"M4 4v.01\"/> <path d=\"M4 20v.01\"/> <path d=\"M4 16v.01\"/> <path d=\"M4 12v.01\"/> <path d=\"M4 8v.01\"/>", "queue": "<path d=\"M13 5h8\"/> <path d=\"M13 9h5\"/> <path d=\"M13 15h8\"/> <path d=\"M13 19h5\"/> <path d=\"M3 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4\"/> <path d=\"M3 15a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4\"/>", "db": "<path d=\"M4 6a8 3 0 1 0 16 0a8 3 0 1 0 -16 0\"/> <path d=\"M4 6v6a8 3 0 0 0 16 0v-6\"/> <path d=\"M4 12v6a8 3 0 0 0 16 0v-6\"/>", "bucket": "<path d=\"M4 7a8 4 0 1 0 16 0a8 4 0 1 0 -16 0\"/> <path d=\"M4 7c0 .664 .088 1.324 .263 1.965l2.737 10.035c.5 1.5 2.239 2 5 2s4.5 -.5 5 -2c.333 -1 1.246 -4.345 2.737 -10.035a7.45 7.45 0 0 0 .263 -1.965\"/>", "globe": "<path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0\"/> <path d=\"M3.6 9h16.8\"/> <path d=\"M3.6 15h16.8\"/> <path d=\"M11.5 3a17 17 0 0 0 0 18\"/> <path d=\"M12.5 3a17 17 0 0 1 0 18\"/>", "bolt": "<path d=\"M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11\"/>", "branch": "<path d=\"M5 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\"/> <path d=\"M5 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\"/> <path d=\"M15 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\"/> <path d=\"M7 8l0 8\"/> <path d=\"M9 18h6a2 2 0 0 0 2 -2v-5\"/> <path d=\"M14 14l3 -3l3 3\"/>", "gear": "<path d=\"M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065\"/> <path d=\"M10 9v6l5 -3l-5 -3\"/>", "layers": "<path d=\"M12 4l-8 4l8 4l8 -4l-8 -4\"/> <path d=\"M4 12l8 4l8 -4\"/> <path d=\"M4 16l8 4l8 -4\"/>", "chart": "<path d=\"M4 19l16 0\"/> <path d=\"M4 15l4 -6l4 2l4 -5l4 4\"/>", "shield": "<path d=\"M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3\"/> <path d=\"M11 11a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\"/> <path d=\"M12 12l0 2.5\"/>", "wave": "<path d=\"M21 12h-2c-.894 0 -1.662 -.857 -1.761 -2c-.296 -3.45 -.749 -6 -2.749 -6s-2.5 3.582 -2.5 8s-.5 8 -2.5 8s-2.452 -2.547 -2.749 -6c-.1 -1.147 -.867 -2 -1.763 -2h-2\"/>", "box": "<path d=\"M12 3l8 4.5l0 9l-8 4.5l-8 -4.5l0 -9l8 -4.5\"/> <path d=\"M12 12l8 -4.5\"/> <path d=\"M12 12l0 9\"/> <path d=\"M12 12l-8 -4.5\"/>", "key": "<path d=\"M16.555 3.843l3.602 3.602a2.877 2.877 0 0 1 0 4.069l-2.643 2.643a2.877 2.877 0 0 1 -4.069 0l-.301 -.301l-6.558 6.558a2 2 0 0 1 -1.239 .578l-.175 .008h-1.172a1 1 0 0 1 -.993 -.883l-.007 -.117v-1.172a2 2 0 0 1 .467 -1.284l.119 -.13l.414 -.414h2v-2h2v-2l2.144 -2.144l-.301 -.301a2.877 2.877 0 0 1 0 -4.069l2.643 -2.643a2.877 2.877 0 0 1 4.069 0\"/> <path d=\"M15 9h.01\"/>", "net": "<path d=\"M21 17h-8l-3.5 -5h-6.5\"/> <path d=\"M21 7h-8l-3.495 5\"/> <path d=\"M18 10l3 -3l-3 -3\"/> <path d=\"M18 20l3 -3l-3 -3\"/>", "radio": "<path d=\"M20 4v8\"/> <path d=\"M16 4.5v7\"/> <path d=\"M12 5v16\"/> <path d=\"M8 5.5v5\"/> <path d=\"M4 6v4\"/> <path d=\"M20 8h-16\"/>", "doc": "<path d=\"M14 3v4a1 1 0 0 0 1 1h4\"/> <path d=\"M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2\"/> <path d=\"M9 9l1 0\"/> <path d=\"M9 13l6 0\"/> <path d=\"M9 17l6 0\"/>", "hex": "<path d=\"M21 16.008v-8.018a1.98 1.98 0 0 0 -1 -1.717l-7 -4.008a2.016 2.016 0 0 0 -2 0l-7 4.008c-.619 .355 -1 1.01 -1 1.718v8.018c0 .709 .381 1.363 1 1.717l7 4.008a2.016 2.016 0 0 0 2 0l7 -4.008c.619 -.355 1 -1.01 1 -1.718\"/> <path d=\"M12 22v-10\"/> <path d=\"M12 12l8.73 -5.04\"/> <path d=\"M3.27 6.96l8.73 5.04\"/>", "apigw": "<path d=\"M4 13h5\"/> <path d=\"M12 16v-8h3a2 2 0 0 1 2 2v1a2 2 0 0 1 -2 2h-3\"/> <path d=\"M20 8v8\"/> <path d=\"M9 16v-5.5a2.5 2.5 0 0 0 -5 0v5.5\"/>", "ec2": "<path d=\"M3 7a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v2a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-2\"/> <path d=\"M3 15a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v2a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3l0 -2\"/> <path d=\"M7 8l0 .01\"/> <path d=\"M7 16l0 .01\"/> <path d=\"M11 8h6\"/> <path d=\"M11 16h6\"/>", "watch": "<path d=\"M3 3v18h18\"/> <path d=\"M7 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\"/> <path d=\"M17 7a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\"/> <path d=\"M12 15a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\"/> <path d=\"M10.16 10.62l2.34 2.88\"/> <path d=\"M15.088 13.328l2.837 -4.586\"/>", "trail": "<path d=\"M10 20a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\"/> <path d=\"M10 20h-6\"/> <path d=\"M14 20h6\"/> <path d=\"M12 15l-2 -2h-3a1 1 0 0 1 -1 -1v-8a1 1 0 0 1 1 -1h10a1 1 0 0 1 1 1v8a1 1 0 0 1 -1 1h-3l-2 2\"/>", "lock": "<path d=\"M5 13a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-6\"/> <path d=\"M11 16a1 1 0 1 0 2 0a1 1 0 0 0 -2 0\"/> <path d=\"M8 11v-4a4 4 0 1 1 8 0v4\"/>", "waf": "<path d=\"M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2l0 -12\"/> <path d=\"M4 8h16\"/> <path d=\"M20 12h-16\"/> <path d=\"M4 16h16\"/> <path d=\"M9 4v4\"/> <path d=\"M14 8v4\"/> <path d=\"M8 12v4\"/> <path d=\"M16 12v4\"/> <path d=\"M11 16v4\"/>", "sns": "<path d=\"M18.364 19.364a9 9 0 1 0 -12.728 0\"/> <path d=\"M15.536 16.536a5 5 0 1 0 -7.072 0\"/> <path d=\"M11 13a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\"/>", "ecr": "<path d=\"M7 16.5l-5 -3l5 -3l5 3v5.5l-5 3l0 -5.5\"/> <path d=\"M2 13.5v5.5l5 3\"/> <path d=\"M7 16.545l5 -3.03\"/> <path d=\"M17 16.5l-5 -3l5 -3l5 3v5.5l-5 3l0 -5.5\"/> <path d=\"M12 19l5 3\"/> <path d=\"M17 16.5l5 -3\"/> <path d=\"M12 13.5v-5.5l-5 -3l5 -3l5 3v5.5\"/> <path d=\"M7 5.03v5.455\"/> <path d=\"M12 8l5 -3\"/>", "pipe": "<path d=\"M5 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\"/> <path d=\"M5 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\"/> <path d=\"M15 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0\"/> <path d=\"M7 8l0 8\"/> <path d=\"M7 8a4 4 0 0 0 4 4h4\"/>", "u_shield": "<path d=\"M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06\"/> <path d=\"M15 19l2 2l4 -4\"/>", "u_ai": "<path d=\"M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6\"/>", "u_cloud": "<path d=\"M6.657 16c-2.572 0 -4.657 -2.007 -4.657 -4.483c0 -2.475 2.085 -4.482 4.657 -4.482c.393 -1.762 1.794 -3.2 3.675 -3.773c1.88 -.572 3.956 -.193 5.444 1c1.488 1.19 2.162 3.007 1.77 4.769h.99c1.913 0 3.464 1.56 3.464 3.486c0 1.927 -1.551 3.487 -3.465 3.487h-11.878\"/> <path d=\"M12 16v5\"/> <path d=\"M16 16v4a1 1 0 0 0 1 1h4\"/> <path d=\"M8 16v4a1 1 0 0 1 -1 1h-4\"/>", "u_book": "<path d=\"M22 9l-10 -4l-10 4l10 4l10 -4v6\"/> <path d=\"M6 10.6v5.4a6 3 0 0 0 12 0v-5.4\"/>", "u_video": "<path d=\"M15 10l4.553 -2.276a1 1 0 0 1 1.447 .894v6.764a1 1 0 0 1 -1.447 .894l-4.553 -2.276v-4\"/> <path d=\"M3 8a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8\"/>", "u_rocket": "<path d=\"M4 13a8 8 0 0 1 7 7a6 6 0 0 0 3 -5a9 9 0 0 0 6 -8a3 3 0 0 0 -3 -3a9 9 0 0 0 -8 6a6 6 0 0 0 -5 3\"/> <path d=\"M7 14a6 6 0 0 0 -3 6a6 6 0 0 0 6 -3\"/> <path d=\"M14 9a1 1 0 1 0 2 0a1 1 0 1 0 -2 0\"/>", "u_bug": "<path d=\"M9 9v-1a3 3 0 0 1 6 0v1\"/> <path d=\"M8 9h8a6 6 0 0 1 1 3v3a5 5 0 0 1 -10 0v-3a6 6 0 0 1 1 -3\"/> <path d=\"M3 13l4 0\"/> <path d=\"M17 13l4 0\"/> <path d=\"M12 20l0 -6\"/> <path d=\"M4 19l3.35 -2\"/> <path d=\"M20 19l-3.35 -2\"/> <path d=\"M4 7l3.75 2.4\"/> <path d=\"M20 7l-3.75 2.4\"/>", "u_alert": "<path d=\"M12 9v4\"/> <path d=\"M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0\"/> <path d=\"M12 16h.01\"/>", "u_bulb": "<path d=\"M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7\"/> <path d=\"M9 16a5 5 0 1 1 6 0a3.5 3.5 0 0 0 -1 3a2 2 0 0 1 -4 0a3.5 3.5 0 0 0 -1 -3\"/> <path d=\"M9.7 17l4.6 0\"/>", "u_team": "<path d=\"M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0\"/> <path d=\"M6 21v-2a4 4 0 0 1 4 -4h4\"/> <path d=\"M15 19l2 2l4 -4\"/>", "u_trend": "<path d=\"M3 17l6 -6l4 4l8 -8\"/> <path d=\"M14 7l7 0l0 7\"/>", "u_msg": "<path d=\"M21 14l-3 -3h-7a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1h9a1 1 0 0 1 1 1v10\"/> <path d=\"M14 15v2a1 1 0 0 1 -1 1h-7l-3 3v-10a1 1 0 0 1 1 -1h2\"/>", "u_search": "<path d=\"M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0\"/> <path d=\"M21 21l-6 -6\"/>", "u_cmd": "<path d=\"M7 9a2 2 0 1 1 2 -2v10a2 2 0 1 1 -2 -2h10a2 2 0 1 1 -2 2v-10a2 2 0 1 1 2 2h-10\"/>", "u_arrow": "<path d=\"M5 12l14 0\"/> <path d=\"M13 18l6 -6\"/> <path d=\"M13 6l6 6\"/>", "u_copy": "<path d=\"M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666\"/> <path d=\"M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1\"/>", "u_mail": "<path d=\"M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10\"/> <path d=\"M3 7l9 6l9 -6\"/>", "u_term": "<path d=\"M8 9l3 3l-3 3\"/> <path d=\"M13 15l3 0\"/> <path d=\"M3 6a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -12\"/>", "u_ext": "<path d=\"M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6\"/> <path d=\"M11 13l9 -9\"/> <path d=\"M15 4h5v5\"/>", "u_enter": "<path d=\"M18 6v6a3 3 0 0 1 -3 3h-10l4 -4m0 8l-4 -4\"/>"};
const RULES=[[/api gateway/,'apigw','#9b51e0'],[/cloudwatch/,'watch','#e2457a'],[/cloudtrail|audit/,'trail','#e2457a'],[/\bwaf\b/,'waf','#d93f3f'],[/\bsns\b|slack|alert/,'sns','#e2457a'],[/\becr\b|image/,'ecr','#ff7a1a'],[/codepipeline|pipeline/,'pipe','#2f7fd8'],[/kms|secret|credential/,'lock','#d93f3f'],[/\bec2\b|vps|server/,'ec2','#ff7a1a'],[/lambda/,'lambda','#ff7a1a'],[/ecs|fargate|worker|container|processor|master|split/,'container','#ff7a1a'],
  [/sqs|queue|buffer|ingest/,'queue','#e2457a'],[/eventbridge|event|trigger|starts/,'bolt','#e2457a'],[/stream|redis/,'box','#2f7fd8'],
  [/rds|dynamo|database|status|state|\bdb\b/,'db','#2f7fd8'],[/\bs3\b|bucket|storage/,'bucket','#2f7fd8'],
  [/cloudfront|portal|site|\bui\b|cdn|voice in|next\.js/,'globe','#7b5cf0'],[/api gateway|alb|load balancer/,'net','#7b5cf0'],
  [/actions|build|test|\bci\b/,'gear','#13a89e'],[/git|github/,'branch','#13a89e'],[/terraform|ansible|deploy|docker/,'layers','#13a89e'],
  [/grafana|prometheus|metric|logs|report|alert|monitor/,'chart','#1fbf6a'],
  [/detect|isolate|rotate|audit|harden|iam|security|key/,'shield','#d93f3f'],
  [/transcribe|translate|polly|cohere|speech|voice/,'wave','#9b51e0'],
  [/radio|esp32|wifi|feed|source|collector/,'radio','#2b89ff'],[/merge|score|summary/,'doc','#9b51e0']];
const kk=s=>{const a=kind(s.n);return a[0]==='hex'?kind(s.n+' '+s.d):a};
const kind=s=>{const t=String(s).toLowerCase();for(const [r,g,c] of RULES)if(r.test(t))return [g,c];return ['hex','#2b89ff']};
const icon=(g,c,x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s/52})"><rect width="52" height="52" rx="13" fill="${c}"/><path d="M0 13a13 13 0 0 1 13-13h26a13 13 0 0 1 13 13v9H0z" fill="#fff" opacity=".14"/><rect x=".75" y=".75" width="50.5" height="50.5" rx="12.5" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="1.5"/><g class="gs" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="translate(8 8) scale(1.5)">${GL[g]||GL.hex}</g></g>`;
const wrap=(s,n)=>{const w=String(s).split(/\s+/),out=[];let l='';for(const x of w){if((l+' '+x).trim().length>n&&l){out.push(l);l=x}else l=(l+' '+x).trim()}if(l)out.push(l);return out.slice(0,2)};
const mini=steps=>{if(!steps?.length)return '';const n=steps.length,W=n*40;
  return `<svg viewBox="0 0 ${W} 30" aria-hidden="true"><path d="M15 15H${W-25}" stroke="currentColor" stroke-opacity=".35" stroke-width="2" stroke-dasharray="3 4"/>${steps.map((s,k)=>{const [g,c]=kk(s);return `<g><title>${esc(s.n)}</title>${icon(g,c,k*40+3,3,24)}</g>`}).join('')}<circle r="3.5" fill="#ff7a1a"><animateMotion dur="${n*.7}s" repeatCount="indefinite" path="M15 15H${W-25}"/></circle></svg>`};
function drawDiag(host){
  const i=+host.dataset.i,steps=D.projects[i]?.arch||[],n=steps.length;if(!n){host.innerHTML='';return}
  const W=Math.max(260,host.clientWidth||600),hor=W/n>=118;let svg='',edges='',H;
  const pos=steps.map((s,k)=>hor?{x:W/n*(k+.5)-28,y:18}:{x:8,y:k*92+10});
  steps.forEach((s,k)=>{const [g,c]=kk(s),p=pos[k],dl=k*.18;
    const nl=wrap(s.n,hor?Math.max(8,Math.floor(W/n/9)):Math.floor((W-90)/9)),dd=wrap(s.d,hor?Math.max(10,Math.floor(W/n/7.5)):Math.floor((W-90)/7.5));
    const tx=hor?p.x+28:p.x+72,ty=hor?p.y+82:p.y+22,anc=hor?'middle':'start';
    svg+=`<g class="dn" data-k="${k}" tabindex="0" role="button" aria-label="Trace a request to ${esc(s.n)}" style="transition-delay:${dl}s"><rect class="halo" x="${p.x}" y="${p.y}" width="56" height="56" rx="15" fill="none" stroke="${c}" stroke-width="2" style="animation-delay:${k*.4}s"/>${icon(g,c,p.x,p.y,56)}
      <text class="dl" x="${tx}" y="${ty}" text-anchor="${anc}">${nl.map((l,j)=>`<tspan x="${tx}" dy="${j?18:0}">${esc(l)}</tspan>`).join('')}</text>
      <text class="dd" x="${tx}" y="${ty+nl.length*18+2}" text-anchor="${anc}">${dd.map((l,j)=>`<tspan x="${tx}" dy="${j?16:0}">${esc(l)}</tspan>`).join('')}</text></g>`;
    if(k<n-1){const q=pos[k+1],d=hor?`M${p.x+62} ${p.y+28}H${q.x-8}`:`M${p.x+28} ${p.y+62}V${q.y-6}`;
      edges+=`<g class="de" data-k="${k}" style="transition-delay:${dl+.12}s"><path d="${d}" pathLength="1"/><path class="ah" d="${hor?`M${q.x-14} ${q.y+22}l6 6-6 6`:`M${q.x+22} ${q.y-12}l6 6 6-6`}"/><path class="fx" d="${d}" pathLength="1" style="animation-delay:${(k*.25).toFixed(2)}s"/></g>`}});
  H=hor?170:n*92;
  host.__pos=pos.map(p=>[p.x+28,p.y+28]);
  host.innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="group" aria-label="Architecture: ${esc(steps.map(s=>s.n).join(', then '))}">${edges}${svg}<circle class="tracer" r="8" cx="-50" cy="-50"/></svg>`;
}
const diagObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('built');diagObs.unobserve(e.target);setTimeout(()=>trace(e.target,99),1400)}}),{threshold:.3});
const diagRO=new ResizeObserver(es=>es.forEach(e=>{const w=Math.round(e.contentRect.width);if(w&&w!==+e.target.dataset.w){e.target.dataset.w=w;drawDiag(e.target)}}));

const ROLE={lambda:'AWS Lambda runs this step as on-demand code, with no servers to manage.',container:'Containers on Amazon ECS (Fargate) run this step, scaling out and replacing failed workers.',queue:'A queue such as Amazon SQS buffers the work, so bursts and retries don\u2019t lose jobs.',bolt:'An event, such as an Amazon EventBridge rule, starts this step automatically.',db:'A managed data store keeps the state, so every step can pick up where the last one stopped.',bucket:'Object storage such as Amazon S3 holds the files.',globe:'This is the front door that people reach, served fast and close to them.',apigw:'An API front door routes each request to the right code.',net:'A load balancer spreads traffic across healthy targets.',branch:'Source control is where every change starts.',gear:'CI builds and tests every change automatically.',layers:'Infrastructure as code builds and changes the environment the same way every time.',chart:'Monitoring shows how the system behaves, so problems surface before users notice.',watch:'Metrics and alarms watch the system around the clock.',shield:'A security step that limits who can do what, and keeps an audit trail.',trail:'An audit trail records who did what, for investigations.',wave:'AI language and speech services handle this step.',radio:'Trusted sources feed data into the system.',doc:'This step turns raw data into clear, consistent output.',lock:'Secrets and keys are kept encrypted and out of code.',sns:'Notifications go out the moment something matters.',ecr:'Container images are stored and versioned here.',ec2:'Servers run this part of the workload.',pipe:'A pipeline moves each change through its stages.',box:'A fast buffer passes data between steps.',hex:'This step is part of the flow.',key:'Short-lived credentials replace stored keys.'};
let TR=0;
function trace(host,k){const i=+host.dataset.i,steps=D.projects[i]?.arch||[],pos=host.__pos||[];if(!steps.length||!pos.length)return;k=Math.max(0,Math.min(k,steps.length-1));
  host.querySelectorAll('.dn').forEach(n=>{const j=+n.dataset.k;n.classList.toggle('lit',j<=k);n.classList.toggle('dim',j>k);n.classList.toggle('sel',j===k)});
  host.querySelectorAll('.de').forEach(e=>e.classList.toggle('lit',+e.dataset.k<k));
  const info=host.nextElementSibling;if(info?.classList.contains('dgi')){const s=steps[k],[g]=kk(s);info.innerHTML='';
    const t=document.createElement('p');t.className='dgt';t.textContent=`Step ${k+1} of ${steps.length} · ${s.n}`;
    const d=document.createElement('p');d.className='dgd';d.textContent=(s.d?s.d.charAt(0).toUpperCase()+s.d.slice(1)+'. ':'')+(ROLE[g]||ROLE.hex);
    info.append(t,d)}
  const tr=host.querySelector('.tracer');if(!tr)return;cancelAnimationFrame(TR);
  const pts=pos.slice(0,k+1);if(rm||pts.length<2){tr.setAttribute('cx',pts[pts.length-1][0]);tr.setAttribute('cy',pts[pts.length-1][1]);tr.classList.add('on');return}
  const seg=420,total=seg*(pts.length-1),t0=performance.now();tr.classList.add('on');
  const step=t=>{const e=Math.min(1,(t-t0)/total),f=e*(pts.length-1),j=Math.min(pts.length-2,Math.floor(f)),u=f-j,ez=u*u*(3-2*u);
    tr.setAttribute('cx',pts[j][0]+(pts[j+1][0]-pts[j][0])*ez);tr.setAttribute('cy',pts[j][1]+(pts[j+1][1]-pts[j][1])*ez);if(e<1)TR=requestAnimationFrame(step)};TR=requestAnimationFrame(step)}
document.addEventListener('click',e=>{const n=e.target.closest?.('.dg .dn');if(n)trace(n.closest('.dg'),+n.dataset.k);const b=e.target.closest?.('.dgall');if(b){const h=b.closest('.dsec')?.querySelector('.dg');if(h)trace(h,99)}});
document.addEventListener('keydown',e=>{const n=e.target.closest?.('.dg .dn');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();trace(n.closest('.dg'),+n.dataset.k)}});
function drawDiags(){document.querySelectorAll('.dg').forEach(h=>{drawDiag(h);diagRO.observe(h);if(rm||EDIT)h.classList.add('built');else diagObs.observe(h)})}

// ---- scroll-built deploy ----
const BN=[['push','git push',16,20,128,44,'branch','#13a89e',.02],['act','Actions',158,20,148,44,'gear','#13a89e',.08],
  ['oidc','OIDC role',320,20,128,44,'key','#d93f3f',.24],['tf','Terraform',454,20,134,44,'layers','#7b5cf0',.30],
  ['cf','CloudFront',230,120,140,42,'globe','#7b5cf0',.50],['alb','Load balancer',212,196,176,42,'net','#7b5cf0',.54],
  ['sqs','SQS queue',392,262,168,42,'queue','#e2457a',.74],['lam','Lambda',392,326,168,42,'lambda','#ff7a1a',.77],
  ['rds','RDS',96,426,128,42,'db','#2f7fd8',.80],['s3','S3',246,426,128,42,'bucket','#2f7fd8',.83],
  ['obs','Grafana · CloudWatch',140,500,320,36,'chart','#1fbf6a',.87]];
const BE=[['M144 42H158',.08],['M306 42H320',.24],['M448 42H454',.30],['M521 64V104',.36],['M300 162V196',.54],['M300 238V270',.58],
  ['M370 283H392',.74],['M476 304V326',.77],['M160 382V426',.80],['M310 382V426',.83],['M160 468V500',.87],['M310 468V500',.87]];
const BZ=[['M8 104h584v444H8Z','AWS',.36,'bz c'],['M24 178h552v312H24Z','VPC',.42,'bz v'],['M36 188h528v58H36Z','public subnet',.46,'bz s'],['M36 256h528v136H36Z','private subnet',.46,'bz s'],['M36 404h528v76H36Z','data subnet',.46,'bz s']];
const BLOG=[[.02,'<span class="c">$</span> git push origin main'],[.12,'<span class="g">✓</span> Actions: lint'],[.16,'<span class="g">✓</span> Actions: test'],[.20,'<span class="g">✓</span> Actions: build image'],
  [.24,'<span class="g">✓</span> OIDC: assumed deploy role, no stored keys'],[.30,'<span class="c">$</span> terraform apply -auto-approve'],[.42,'<span class="a">+</span> aws_vpc.main'],[.46,'<span class="a">+</span> aws_subnet.public, private, data'],
  [.50,'<span class="a">+</span> aws_cloudfront_distribution.site'],[.54,'<span class="a">+</span> aws_lb.app'],[.58,'<span class="a">+</span> aws_ecs_service.api'],[.62,'<span id="tasks">ECS: 0/6 tasks healthy</span>'],
  [.74,'<span class="a">+</span> aws_sqs_queue.jobs'],[.77,'<span class="a">+</span> aws_lambda_function.worker'],[.80,'<span class="a">+</span> aws_db_instance.main'],[.83,'<span class="a">+</span> aws_s3_bucket.assets'],
  [.87,'<span class="a">+</span> dashboards and alerts'],[.93,'<span class="g">✓ Apply complete. Blue-green switch done, zero downtime.</span>']];
function buildArt(){BI=null;BLP=-1;
  const z=BZ.map(([d,l,t,c])=>{const m=d.match(/M(\d+) (\d+)h(\d+)/),left=/ [cv]$/.test(c),hh=+(d.match(/v(\d+)/)||[0,0])[1];const ty=/ v$/.test(c)?+m[2]-6:/ s$/.test(c)?+m[2]+hh-8:+m[2]+16;return `<g class="${c} bi" data-t="${t}"><path d="${d}" pathLength="1"/><text x="${left?+m[1]+10:+m[1]+ +m[3]-10}" y="${ty}" text-anchor="${left?'start':'end'}">${l}</text></g>`}).join('');
  const e=BE.map(([d,t],k)=>`<g class="be bi" data-t="${t}"><path d="${d}" pathLength="1"/><path class="fx" d="${d}" pathLength="1" style="animation-delay:${(k*.13).toFixed(2)}s"/></g>`).join('');
  const nodes=BN.map(([id,l,x,y,w,h,g,c,t])=>`<g transform="translate(${x} ${y})"><g class="bn bi" data-t="${t}"><rect class="bx" width="${w}" height="${h}" rx="10"/>${icon(g,c,7,(h-28)/2,28)}<text x="42" y="${h/2+5}">${l}</text></g></g>`).join('');
  const steps=['lint','test','build'].map((s,k)=>`<g class="bn bi" data-t="${.12+k*.04}"><text class="st" x="${170+k*44}" y="82">${s} ✓</text></g>`).join('');
  const ecs=`<g transform="translate(40 270)"><g class="bn bi" data-t=".58"><rect class="bx" width="330" height="112" rx="12"/>${icon('container','#ff7a1a',8,8,28)}<text x="44" y="27">ECS service</text>
    ${[0,1,2,3,4,5].map(k=>`<g transform="translate(${16+k*51} 50)"><g class="tk bi" data-t="${(.62+k*.02).toFixed(2)}"><rect width="42" height="44" rx="8"/><text class="tkn" x="21" y="22" text-anchor="middle">task</text><text class="tkn2" x="21" y="35" text-anchor="middle">${k+1}</text><circle cx="35" cy="8" r="3.5"/></g></g>`).join('')}</g></g>`;
  const done=`<g transform="translate(440 122)"><g class="bn bi done" data-t=".93"><rect width="146" height="40" rx="20"/><path d="M18 20l6 6 11-12" fill="none" stroke="#15181e" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="44" y="26">Deployed</text></g></g>`;
  $('#buildArt').innerHTML=`<svg viewBox="0 0 600 560" role="img" aria-label="An illustrative deploy: git push runs GitHub Actions, assumes an OIDC role, then Terraform builds a VPC with CloudFront, a load balancer, an ECS service, SQS, Lambda, RDS, S3 and monitoring"><g id="cam">${z}${e}${nodes}${steps}${ecs}${done}</g></svg>`;
  const svc=BN.filter(n=>!['push','act','oidc','tf'].includes(n[0])).length+1;
  $('#bfinW').innerHTML=(`<div class="bfin" aria-hidden="true"><b><i></i>Stack deployed</b><span>${svc} AWS services</span><span>6/6 tasks healthy</span><span>Zero-downtime switch</span><em>Illustrative deploy</em></div>`);
  $('#blog').innerHTML=BLOG.map(([t,h])=>`<p class="ln bi" data-t="${t}">${h}</p>`).join('');
}
const CAMK=[[0,150,42,1.8],[.1,232,50,1.8],[.22,300,50,1.6],[.3,450,50,1.7],[.38,300,300,1],[.48,300,160,1.45],[.56,300,230,1.5],[.62,205,325,1.5],[.72,230,325,1.4],[.76,472,320,1.5],[.81,235,447,1.5],[.88,300,500,1.4],[.92,300,280,1],[1,300,280,1]];
let BSTATIC=false;
let BI=null,BLP=-1,BLS=null,BVIS=true;
function buildTick(){
  const sec=$('#build');if(!sec)return;
  const stat=rm||EDIT||document.body.classList.contains('detail');
  if(stat!==BSTATIC){BSTATIC=stat;sec.classList.toggle('static',stat)}
  if(!BVIS&&!stat&&BI)return;
  let p=1;if(!stat){const r=sec.getBoundingClientRect(),span=r.height-innerHeight;p=span>0?Math.min(1,Math.max(0,-r.top/span)):1}
  if(!BI||!BI[0]?.isConnected){BI=[...sec.querySelectorAll('.bi')].map(el=>({el,t:+el.dataset.t,on:null,hot:null,hk:el.matches('.bn,.tk'),tk:el.matches('.tk')}))}
  if(Math.abs(p-BLP)<.0015&&stat===BLS)return;BLP=p;BLS=stat;let n=0;
  for(const b of BI){const on=p>=b.t;if(on!==b.on){b.on=on;b.el.classList.toggle('on',on)}if(b.tk&&on)n++;
    if(b.hk){const h=!stat&&on&&p-b.t<.06;if(h!==b.hot){b.hot=h;b.el.classList.toggle('hot',h)}}}
  const t=$('#tasks');if(t){const tx=`ECS: ${n}/6 tasks healthy`;if(t.textContent!==tx)t.textContent=tx}
  const cam=$('#cam');if(cam){let c=[300,280,1];if(!stat){const K=CAMK;let k=0;while(k<K.length-1&&p>=K[k+1][0])k++;const A=K[k],B=K[Math.min(k+1,K.length-1)];
    const f=B===A?0:Math.min(1,Math.max(0,(p-A[0])/(B[0]-A[0]))),e=f*f*(3-2*f);c=[1,2,3].map(j=>A[j]+(B[j]-A[j])*e);
    $('#camlbl').textContent=c[2]>1.2?'Zoomed in on the build':'Whole stack'}
    cam.setAttribute('transform',`translate(300 280) scale(${c[2].toFixed(3)}) translate(${(-c[0]).toFixed(1)} ${(-c[1]).toFixed(1)})`)}
  sec.classList.toggle('fin',p>=.93);
  $('#bprog').style.transform=`scaleX(${p})`;$('#bpct').textContent=Math.round(p*100)+'%';
}
let bq=false;addEventListener('scroll',()=>{if(bq)return;bq=true;requestAnimationFrame(()=>{bq=false;buildTick()})},{passive:true});
addEventListener('resize',buildTick);

// ---- hero ticker and floating glyphs ----
const TICK=['git push origin main','GitHub Actions: build passed','OIDC: role assumed, no keys','terraform apply: complete','ECS: rolling deploy, healthy','Grafana: all green'];
let ti=0;function tick(){const el=$('#tick');if(!el)return;const s=TICK[ti++%TICK.length];if(rm){el.textContent=s;return}let k=0;
  const iv=setInterval(()=>{el.textContent=s.slice(0,++k);if(k>=s.length)clearInterval(iv)},28)}
tick();if(!rm)setInterval(tick,2600);
$('#fl').innerHTML=Object.keys(GL).slice(0,12).map((g,k)=>{const c=RULES.find(r=>r[1]===g)?.[2]||'#2b89ff';return `<svg viewBox="0 0 52 52" style="left:${(k*83)%96}%;animation-duration:${18+(k*7)%14}s;animation-delay:-${(k*5)%17}s;width:${30+(k*13)%26}px" aria-hidden="true">${icon(g,c,0,0,52)}</svg>`}).join('');

const pid=p=>p.id||slug(p.h);
const cur=()=>{const h=decodeURIComponent(location.hash.slice(1));if(!h.startsWith('p-'))return -1;return D.projects.findIndex(p=>'p-'+pid(p)===h)};

function render(){queueMicrotask(()=>{try{kwords()}catch{}try{a11yPass()}catch{}});setTimeout(()=>{try{navFit()}catch{}try{mapHints()}catch{}try{seoPass()}catch{}try{headAnchors()}catch{}try{skillChipsA11y()}catch{}try{recruiterExtras()}catch(e){console.error(e)}try{cardExtras()}catch(e){console.error(e)}try{dataExtras()}catch(e){console.error(e)}try{heroProof()}catch(e){console.error(e)}try{aiExtras()}catch(e){console.error(e)}try{finalExtras()}catch(e){console.error(e)}},60);
  document.body.classList.toggle('edit',EDIT);
  if(EDIT){$('#term').classList.remove('typing');$('#bars').classList.remove('go')}
  const first=String(D.name).split(' ')[0].toLowerCase();
  const nm=EDIT?F('name','h1'):`<h1 aria-label="${esc(D.name)}">${[...String(D.name)].map((c,i)=>c===' '?' ':`<span class="ch" aria-hidden="true" style="animation-delay:${i*45}ms">${esc(c)}</span>`).join('')}</h1>`;
  $('#navName').innerHTML=esc(D.name)+'<b>.</b>';
  const vb=D.verbs||[];$('#heroText').innerHTML=`<div class="idrow">${D.photo?`<span class="av"><img src="${D.photo}" alt="${esc(D.name)}" width="96" height="96" decoding="async"></span>`:''}<div class="idt"><p class="live"><i></i>${F('location')}</p>${D.chip||EDIT?`<span class="chip"><i></i>${F('chip')}</span>`:''}</div></div>`+nm+(EDIT?F('role','p','role'):`<p class="role rolex">${String(D.role).split(/\s*·\s*/).map((r,k)=>`<span class="rp rp${k}">${esc(r)}</span>`).join('<i aria-hidden="true">+</i>')}</p>`)+(vb.length||EDIT?`<p class="rot">I ${EDIT?F('verbs','span','','a'):`<span class="wd" id="rotw">${vb.map((v,k)=>`<span class="${k?'':'on'}">${esc(v)}</span>`).join('')}</span>`}</p>`:'')+F('intro','p','intro')+
    '';
  {const hc=$('#heroCtas');if(hc)hc.innerHTML=`<a class="btn p" href="#projects">See the work <span class="ar">→</span></a><a class="btn s" href="#hire">Hiring? Start here</a>${EDIT?'':`<button type="button" class="btn s tourb" data-tour><span class="tplay" aria-hidden="true"></span>60-second tour</button><button type="button" class="btn s askb" data-qa>Ask about me</button>`}`}
  $('#heroFoot').innerHTML=`<div class="hfoot">${D.hero.map((h,i)=>`<div>${ctl('hero',i)}${F(`hero.${i}.n`,'b')}${F(`hero.${i}.t`)}</div>`).join('')}</div>${add('hero','Add figure')}`;
  const words=D.stack.flatMap(s=>s.i);const half=Math.ceil(words.length/2);
  const tr=(w,c)=>`<div class="tr ${c}">${[...w,...w].map(x=>`<span>${esc(x)}</span>`).join('')}</div>`;
  $('#mq').innerHTML=tr(words.slice(0,half),'')+tr(words.slice(half),'r');
  $('#projHead').innerHTML=F('projTitle','h2')+F('projLead','p','lead');
  $('#cards').innerHTML=D.projects.map((c,i)=>`<article class="card${c.f?' f':''}">${ctl('projects',i)}${EDIT?'':`<button type="button" class="star" data-i="${i}" aria-pressed="false" aria-label="Add ${esc(plain(c.h))} to your shortlist" title="Shortlist">☆</button>`}${!EDIT&&c.arch?.length?`<div class="mini">${mini(c.arch)}</div>`:''}${F(`projects.${i}.k`,'p','k')}${F(`projects.${i}.h`,'h3')}${F(`projects.${i}.m`,'p','meta')}${F(`projects.${i}.p`,'p')}
    <div class="tags">${EDIT?F(`projects.${i}.t`,'span','','a'):c.t.map(t=>`<span>${esc(t)}</span>`).join('')}</div>
    ${EDIT?`<p class="meta">Page address: #p-${F(`projects.${i}.id`)}</p><div><button type="button" class="add" data-act="feat" data-i="${i}">${c.f?'Unfeature':'Feature'}</button> <a class="add" style="text-decoration:none" href="#p-${esc(pid(c))}">Edit case study →</a></div>`:(c.problem||c.built?.length||c.arch?.length||c.map?`<a class="more" href="#p-${esc(pid(c))}" aria-label="Read the case study: ${esc(plain(c.h))}">Read the case study <span aria-hidden="true">→</span></a>`:'')}</article>`).join('');
  {const mi=D.projects.findIndex(p=>p.map),hm=$('#homeMap'),ah=$('#arch');if(ah)ah.hidden=mi<0||EDIT;
    if(mi>=0&&hm&&!EDIT){const mp=D.projects[mi];$('#archHead').innerHTML=`<h2>Architecture I design</h2><p class="lead">${esc(plain(mp.h))}: my own AWS design, a cloud version of my Verso work. Press play to follow one video through the system, or tap any service.</p>`;
      hm.dataset.map=mi;$('#archLink').href='#p-'+pid(mp);drawMap(hm);if(rm)hm.classList.add('built');else{mapObs.observe(hm);mapWatch(hm)}}}
  $('#cardsAdd').innerHTML=EDIT?add('projects','Add project'):(D.projects.length>PSHOW?pBtn(D.projects.length):'');
  if(!EDIT&&!PALL)[...document.querySelectorAll('#cards>.card')].forEach((c,i)=>c.hidden=i>=PSHOW);
  {const pw=$('#pfilW');if(pw)pw.innerHTML=pareaBar();if(!EDIT)pareaApply()}
  {const jw=$('#jrnyW');if(jw){jw.innerHTML=EDIT?'':journeyHTML();const j=jw.querySelector('.jrny');if(j){if(rm)j.classList.add('lit');else litObs.observe(j)}}}
  $('#buildHead').innerHTML=F('buildTitle','h2')+F('buildLead','p','lead');
  $('#impactHead').innerHTML=F('impactTitle','h2')+F('impactLead','p','lead');
  $('#bars').innerHTML=D.bars.map((x,i)=>`<div class="bar">${ctl('bars',i)}<p class="t">${F(`bars.${i}.t`)}${F(`bars.${i}.d`,'em')}</p>
    <div class="row">${F(`bars.${i}.a`)}<div class="trk"><div class="fill" style="--w:${Math.max(0,Math.min(100,+x.aw||0))}%"></div></div></div>
    <div class="row">${F(`bars.${i}.b`)}<div class="trk"><div class="fill n" style="--w:${Math.max(0,Math.min(100,+x.bw||0))}%"></div></div></div>
    ${EDIT?`<p class="lead" style="font-size:14px;margin-top:6px">Bar lengths in %: before ${F(`bars.${i}.aw`,'span','','n')} after ${F(`bars.${i}.bw`,'span','','n')}</p>`:''}</div>`).join('')+add('bars','Add bar');
  $('#bigw').innerHTML=`<div class="big">${D.big.map((b,i)=>`<div>${ctl('big',i)}${F(`big.${i}.n`,'b')}${F(`big.${i}.t`,'span','s')}</div>`).join('')}</div>${add('big','Add number')}`;
  const H=D.hire;
  $('#hireW').innerHTML=F('hire.title','h2')+F('hire.lead','p','lead')+`<div class="hgrid"><div>
    <div class="hbox"><h3>Roles I'm looking for</h3><div class="pills">${EDIT?F('hire.roles','span','p','a'):H.roles.map(r=>`<span class="p">${esc(r)}</span>`).join('')}</div></div>
    <div class="hbox"><h3>Location</h3>${F('hire.where','p')}</div>
    <div class="hbox"><h3>Core skills</h3><div class="pills">${EDIT?F('hire.skills','span','p','a'):H.skills.map(r=>`<span class="p">${esc(r)}</span>`).join('')}</div></div>
    </div><div><div class="hbox"><h3>Top results</h3><ol class="wins">${H.wins.map((w,i)=>`<li>${ctl('hire.wins',i)}${F(`hire.wins.${i}`,'span','','r')}</li>`).join('')}</ol>${add('hire.wins','Add result')}
    <div class="ctas"><a class="btn p" href="mailto:${esc(D.email)}?subject=${encodeURIComponent("Cloud / DevOps role, from your portfolio")}">Email ${esc(D.email)} <span class="ar" aria-hidden="true">→</span></a><button type="button" class="btn s" id="cpSum">Copy summary</button>${EDIT?'':'<button type="button" class="btn s" data-cv>Download CV (PDF)</button><button type="button" class="btn s" data-rec>Recruiter view</button><a class="btn s" href="#fit">Check fit for your role</a>'}</div><p class="lead" id="cpMsg" style="font-size:14px" aria-live="polite"></p></div></div></div>`;
  $('#apHead').innerHTML=F('apTitle','h2')+F('apLead','p','lead');
  const pad=Math.max(...D.principles.map(p=>String(p.k).length),0)+1;
  if(EDIT){$('#tchips').innerHTML='';$('#term').innerHTML=`<div class="dots"><i></i><i></i><i></i></div><p class="tl"><span class="c">${esc(first)}@cloud</span>:~$ <span class="k">cat</span> principles.yaml</p>`+
    D.principles.map((p,i)=>`<p class="tl">${ctl('principles',i)}${F(`principles.${i}.k`)}:${EDIT?' ':' '.repeat(Math.max(1,pad-String(p.k).length))}${F(`principles.${i}.v`)}</p>`).join('')+
    `<p class="tl"><span class="c">${esc(first)}@cloud</span>:~$ <span class="caret"></span></p>${add('principles','Add line')}`;}
  else{$('#term').innerHTML=`<div class="dots"><i></i><i></i><i></i></div><div class="tout" id="tout"><p class="tl"><span class="c">${esc(first)}@cloud</span>:~$ <span class="k">cat</span> principles.yaml</p>`+
    D.principles.map(p=>`<p class="tl">${esc(p.k)}:${' '.repeat(Math.max(1,pad-String(p.k).length))}${esc(p.v)}</p>`).join('')+
    `<p class="tl tip" id="tinHint">Type a command below, or tap one. Try <span class="k">help</span>.</p></div><form class="tform" id="tform" autocomplete="off"><label for="tin" class="c">${esc(first)}@cloud:~$</label><input id="tin" aria-describedby="tinHint" type="text" inputmode="text" autocapitalize="none" spellcheck="false" enterkeyhint="go" aria-label="Terminal command"></form>`;
    $('#tchips').innerHTML=['whoami','projects','impact','deploy','ai','contact','help'].map(c=>`<button type="button" data-cmd="${c}">${c}</button>`).join('')}
  $('#jobs').innerHTML=(EDIT||!D.education?.length?'':D.education.map(e=>`<div class="job edu"><p class="when">${esc(e.when)}</p><h3>${esc(e.h)}</h3><p class="org">${esc(e.o)}</p></div>`).join(''))+D.jobs.map((j,i)=>`<div class="job${j.now?' now now'+D.jobs.slice(0,i).filter(x=>x.now).length:''}${j.side?' side':''}${JCLOSED.has(i)&&!EDIT?'':' open'}">${j.side&&!EDIT?'<span class="par">In parallel</span>':''}${ctl('jobs',i)}${F(`jobs.${i}.when`,'p','when')+(EDIT?'':durTag(j.when))}${F(`jobs.${i}.h`,'h3')}${F(`jobs.${i}.o`,'p','org')}${EDIT?'':`<button type="button" class="jt" aria-expanded="${!JCLOSED.has(i)}" aria-label="Show details for ${esc(j.h)}"><i></i></button>`}
    <div class="jb"><div><ul>${j.li.map((l,k)=>`<li>${ctl(`jobs.${i}.li`,k)}${F(`jobs.${i}.li.${k}`,'span','','r')}</li>`).join('')}</ul></div></div>
    ${EDIT?`${add(`jobs.${i}.li`,'Add bullet')} <button type="button" class="add" data-act="now" data-i="${i}">${j.now?'Unmark current':'Mark as current'}</button> <button type="button" class="add" data-act="side" data-i="${i}">${j.side?'Unmark parallel role':'Mark as parallel role'}</button>`:''}</div>`).join('')+(EDIT?'':`<div class="job next"><p class="when">Next</p><h3>My next role</h3><p class="org">${esc(plain(D.hire.where))}</p><a class="nxt" href="#vision">See where I’m heading →</a></div>`)+add('jobs','Add role');
  const gs=['All',...new Set(D.stack.map(s=>s.g))];if(!gs.includes(FILTER))FILTER='All';
  $('#filters').innerHTML=gs.map(g=>`<button type="button" data-f="${esc(g)}" aria-pressed="${g===FILTER}">${esc(g)}</button>`).join('');
  const GC={Cloud:'var(--c-cloud)',Build:'var(--c-ai)',Ship:'var(--c-ok)',Run:'var(--c-warn)',Code:'#ffffff'};
  $('#stk').innerHTML=D.stack.map((s,i)=>`<div class="grp${i===0?' gbig':''}${FILTER!=='All'&&s.g!==FILTER?' dim':''}" style="--gc:${GC[s.g]||'var(--acc)'}">${ctl('stack',i)}${EDIT?`<p class="lead" style="font-size:14px;margin:0 0 6px">Filter group: ${F(`stack.${i}.g`)}</p>`:`<div class="gtop"><span class="gl"><i></i>${esc(s.g)}</span><b class="gn">${s.i.length}<small>${s.g==='Cloud'?'services':'tools'}</small></b></div>`}${F(`stack.${i}.h`,'h3')}
    <div class="chips">${EDIT?F(`stack.${i}.i`,'span','','a'):s.i.map((x,k)=>`<span style="--k:${k}">${esc(x)}</span>`).join('')}</div></div>`).join('');
  {const kw=[...new Set(D.stack.flatMap(s=>s.i.slice(0,2)).filter(x=>x.length<=14))];const row=kw.map(x=>`<span>${esc(x)}</span><i></i>`).join('');$('#kin').innerHTML=EDIT?'':`<div class="kr">${row}${row}</div>`}
  requestAnimationFrame(()=>document.querySelectorAll('#stk .grp:not(.lit)').forEach(g=>litObs.observe(g)));
  $('#stkAdd').innerHTML=add('stack','Add group');
  $('#visHead').innerHTML=F('visTitle','h2')+F('visLead','p','lead');
  $('#path').innerHTML=D.path.map((s,i)=>`<div class="step ${s.s==='done'?'done':s.s==='now'?'now':''}">${ctl('path',i)}${F(`path.${i}.y`,'p','y')}${F(`path.${i}.h`,'h3')}${s.s==='now'?'<span class="tag">Now</span>':''}
    ${EDIT?`<button type="button" class="add" data-act="state" data-i="${i}">State: ${s.s||'future'}</button>`:''}</div>`).join('')+(EDIT?add('path','Add step'):'');
  $('#pillars').innerHTML=D.pillars.map((p,i)=>`<div class="pil">${ctl('pillars',i)}${ui(p.i)}${F(`pillars.${i}.h`,'h3')}${F(`pillars.${i}.p`,'p')}</div>`).join('')+(EDIT?add('pillars','Add pillar'):'');
  $('#aiHead').innerHTML=F('aiTitle','h2')+F('aiLead','p','lead');
  if($('#aiPlay')){D.aiTech=D.aiTech||[];$('#aiPlayT').innerHTML=EDIT?F('aiPlayTitle'):esc(D.aiPlayTitle||'How I work with AI');
    $('#aiPlay').innerHTML=D.aiTech.map((x,i)=>`<li class="aip">${ctl('aiTech',i)}<div class="aiv" aria-hidden="true">${aiViz(x.h)}<span class="aipn">${String(i+1).padStart(2,'0')}</span></div><div>${F(`aiTech.${i}.h`,'h4')}${F(`aiTech.${i}.p`,'p')}</div></li>`).join('');
    $('#aiPlayAdd').innerHTML=add('aiTech','Add technique')}
  $('#aig').innerHTML=D.ai.map((x,i)=>`<div class="aic">${ctl('ai',i)}${EDIT?`<span class="aii">${ui(x.i)}</span>`:`<div class="aicv" aria-hidden="true">${aicViz(x.h,x.i)}</div>`}${F(`ai.${i}.h`,'h3')}${F(`ai.${i}.p`,'p')}</div>`).join('');
  $('#aiAdd').innerHTML=add('ai','Add item');
  $('#failHead').innerHTML=F('failTitle','h2')+F('failLead','p','lead');
  $('#fails').innerHTML=D.fails.map((x,i)=>`<article class="fail">${ctl('fails',i)}<div class="fh">${ui('u_alert','fi')}${F(`fails.${i}.h`,'h3')}</div>
    <p class="fw"><b>What happened</b>${F(`fails.${i}.what`,'span')}</p><p class="fl2"><b>What I learned</b>${F(`fails.${i}.lesson`,'span')}</p>
    ${EDIT?`<p class="meta">Link: ${F(`fails.${i}.u`)}</p>`:(url(x.u)?`<a class="more2" href="${url(x.u)}" target="_blank" rel="noopener">Read the story ↗</a>`:'')}</article>`).join('');
  $('#failAdd').innerHTML=add('fails','Add lesson');
  $('#certs').innerHTML=F('certLabel')+(EDIT?F('certs','span','c','a'):D.certs.map(c=>`<span class="c">${esc(c)}</span>`).join('')+'<a class="lkb certgo" href="#certsec">All certifications →</a>');
  $('#teachHead').innerHTML=F('teachTitle','h2')+F('teachLead','p','lead');
  $('#series').innerHTML=D.series.map((s,i)=>`<div class="ser">${ctl('series',i)}<p class="n">${s.posts.length} ${s.posts.length===1?'post':'posts'}</p>${F(`series.${i}.h`,'h3')}${F(`series.${i}.p`,'p')}
    <ol>${s.posts.map((p,k)=>`<li>${EDIT?`<div class="pt">${ctl(`series.${i}.posts`,k)}<span>${F(`series.${i}.posts.${k}.t`)}<br><small>${F(`series.${i}.posts.${k}.u`)}</small></span></div>`:(url(p.u)?`<a href="${url(p.u)}" target="_blank" rel="noopener">${esc(p.t)}<span aria-hidden="true">↗</span></a>`:`<span class="pt">${esc(p.t)}</span>`)}</li>`).join('')}</ol>${add(`series.${i}.posts`,'Add post')}</div>`).join('');
  $('#seriesAdd').innerHTML=add('series','Add series');
  $('#writes').innerHTML=D.writing.map((w,i)=>{const u=url(w.u);const inner=`${ctl('writing',i)}${F(`writing.${i}.h`,'b')}${F(`writing.${i}.p`,'span','s')}${EDIT?`<span class="s">Link: ${F(`writing.${i}.u`)}</span>`:''}`;
    return u&&!EDIT?`<a class="wr" href="${u}" target="_blank" rel="noopener">${inner}</a>`:`<div class="wr">${inner}</div>`}).join('');
  $('#writes').style.marginTop='18px';
  $('#writesAdd').innerHTML=add('writing','Add item');
  $('#contactW').innerHTML=F('contactTitle','h2')+F('contactLead','p','lead')+`<div class="links">${EDIT?`<span class="lk m">Email: ${F('email')}</span>`:`<a class="m" href="mailto:${esc(D.email)}?subject=${encodeURIComponent("Cloud / DevOps role, from your portfolio")}">${esc(D.email)}</a><button type="button" class="lkb" data-cpmail>Copy email</button><button type="button" class="lkb" data-vcf>Save contact card</button><button type="button" class="lkb" data-share>Share this page</button>`}
    ${D.links.map((l,i)=>EDIT?`<span class="lk">${ctl('links',i)}${F(`links.${i}.l`)} · ${F(`links.${i}.u`)}</span>`:(url(l.u)?`<a href="${url(l.u)}" target="_blank" rel="me noopener">${esc(l.l)} <span aria-hidden="true">↗</span></a>`:'')).join('')}</div>${add('links','Add link')}
    <p class="copy">© ${new Date().getFullYear()} ${esc(D.name)}${D.updated&&!EDIT?` · Updated ${esc(D.updated)}`:''}</p>`;
  renderDetail();
  if(!EDIT)animate();
  bar();
  buildTick();
  splitH();rotStart();
}

// before/after visuals from results written as "A → B"
const UNITS={mo:43200,d:1440,min:1,mins:1,minute:1,minutes:1,h:60,hr:60,hrs:60,hour:60,hours:60,day:1440,days:1440,week:10080,weeks:10080,month:43200,months:43200};
const qty=t=>{const m=String(t).replace(/,/g,'').match(/^\s*([$€£]?)\s*(\d+(?:\.\d+)?)\s*([kKmM](?![a-zA-Z]))?\s*(%|[a-zA-Z]+)?\s*$/);if(!m)return null;
  let v=+m[2]*(m[3]?({k:1e3,m:1e6})[m[3].toLowerCase()]:1);const u=(m[4]||'').toLowerCase();if(UNITS[u]){v*=UNITS[u];return{v,u:'time'}}return{v,u:m[1]+u}};
const shiftOf=n=>{const m=String(n||'').split(/\s*(?:→|->)\s*/);return m.length===2&&m[0]&&m[1]?m:null};
function shiftsHTML(R){const S=R.map(r=>({r,s:shiftOf(r.n)})).filter(x=>x.s);if(!S.length)return '';
  return `<div class="shifts">${S.map(({r,s},k)=>{const tl=s[1].match(/[a-zA-Z%]+\s*$/);if(tl&&/^\s*[$€£]?\d+(\.\d+)?\s*$/.test(s[0]))s=[s[0].trim()+' '+tl[0].trim(),s[1]];const a=qty(s[0]),b=qty(s[1]);let wa=100,wb=100;
    if(a&&b&&a.u===b.u&&a.v>0&&b.v>0){const mx=Math.max(a.v,b.v);wa=Math.max(4,a.v/mx*100);wb=Math.max(4,b.v/mx*100)}
    return `<div class="shift" style="--d:${k*160}ms"><p class="sh-t">${esc(r.t)}</p><div class="sh-row"><span class="sh-l">Before</span><span class="sh-bar a"><i style="--w:${wa.toFixed(1)}%"></i></span><b class="sh-v a">${esc(s[0])}</b></div><div class="sh-row"><span class="sh-l">After</span><span class="sh-bar b"><i style="--w:${wb.toFixed(1)}%"></i></span><b class="sh-v b">${esc(s[1])}</b></div></div>`}).join('')}</div>`}
// ---- large architecture maps (his own diagrams, rebuilt as animated SVG) ----
function drawMap(host){const i=+host.dataset.map,M=D.projects[i]?.map;if(!M){host.innerHTML='';return}
  const n=M.nodes||[],byId=Object.fromEntries(n.map(x=>[x.id,x])),H=36;
  const order=x=>x.x/ (M.w||1500)*1.2+x.y/(M.h||840)*.3;
  const zones=(M.zones||[]).map((z,k)=>`<g class="mz" style="--d:${(k*.12).toFixed(2)}s"><rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="8" pathLength="1" stroke="${esc(z.c||'#2a2d33')}"${z.dash?' stroke-dasharray="6 5"':''}/><text x="${z.x+12}" y="${z.y+19}" style="fill:${esc(z.c||'#8a8f98')}">${esc(z.l||'')}</text></g>`).join('');
  const cols=(M.cols||[]).map(c=>`<text class="mcol" x="${c.x}" y="${c.y}">${esc(c.l)}</text>`).join('');
  const edges=(M.edges||[]).map(e=>`<g class="me${e.dash?' dash':''}" data-e="${esc(e.id)}"><path class="ml" d="${esc(e.d)}"${e.na?'':' marker-end="url(#mah)"'}/><path class="fx" d="${esc(e.d)}" pathLength="1"/>${e.l?`<text class="mel" x="${e.lx}" y="${e.ly}">${esc(e.l)}</text>`:''}</g>`).join('');
  const nodes=n.map(x=>{const w=x.w||148,d=(.5+order(x)*1.1).toFixed(2);return `<g class="mn${x.dash?' dash':''}" data-n="${esc(x.id)}" tabindex="0" role="button" aria-label="${esc(x.l)}: ${esc(x.s||'')}" style="--d:${d}s" transform="translate(${x.x} ${x.y})"><g class="mni"><rect class="mb" width="${w}" height="44" rx="6"/>${icon(x.g||'hex',x.c||'#5b6672',9,9,26)}<text class="mt" x="44" y="19">${esc(x.l)}</text><text class="ms" x="44" y="34">${esc(x.s||'')}</text></g></g>`}).join('');
  const nt=M.notes?`<text class="mnote" x="${M.notes.x}" y="${M.notes.y}">${M.notes.t.map((t,k)=>`<tspan x="${M.notes.x}" dy="${k?18:0}">${esc(t)}</tspan>`).join('')}</text>`:'';
  const lg=(M.legend||[]).map(([l,c],k)=>`<g transform="translate(${15+k*170} ${(M.h||840)-14})"><rect width="11" height="11" rx="2" fill="${esc(c)}"/><text class="mlg" x="17" y="10">${esc(l)}</text></g>`).join('');
  host.innerHTML=`<div class="mapsc"><svg viewBox="0 0 ${M.w||1500} ${M.h||840}" role="group" aria-label="Architecture diagram: ${esc(n.map(x=>x.l).join(', '))}"><defs><marker id="mah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L9 5L0 9z" fill="#8a8f98"/></marker></defs>${zones}${cols}${edges}${nodes}${nt}${lg}</svg></div>
  <div class="mctl"><button type="button" class="btn s mplay" aria-pressed="false">Play the pipeline</button><button type="button" class="btn s mprev" aria-label="Previous step">←</button><button type="button" class="btn s mnext" aria-label="Next step">→</button><p class="mcap" aria-live="polite">${M.flow?.length?`${M.flow.length} steps. Press play, or tap any service.`:'Tap any service.'}</p></div>`;
  host.__m=M;host.__k=-1;
}
function mapStep(host,k){const M=host.__m;if(!M?.flow?.length)return;const F=M.flow;k=((k%F.length)+F.length)%F.length;host.__k=k;const f=F[k];
  host.classList.add('focus');host.querySelectorAll('.mn').forEach(g=>g.classList.toggle('lit',f.n.includes(g.dataset.n)));
  host.querySelectorAll('.me').forEach(g=>g.classList.toggle('lit',f.e.includes(g.dataset.e)));
  host.querySelector('.mcap').innerHTML=`<b>Step ${k+1} of ${F.length}</b> ${esc(f.t)}`;
  const sc=host.querySelector('.mapsc'),a=host.querySelector(`.mn[data-n="${f.n[0]}"]`);
  if(sc&&a&&sc.scrollWidth>sc.clientWidth+4){const svg=sc.querySelector('svg'),r=svg.getBoundingClientRect(),node=M.nodes.find(x=>x.id===f.n[0]);if(node){const x=node.x/(M.w||1500)*r.width;sc.scrollTo({left:Math.max(0,x-sc.clientWidth/3),behavior:rm?'auto':'smooth'})}}}
function mapStop(host){clearInterval(host.__t);host.__t=0;const b=host.querySelector('.mplay');if(b){b.textContent='Play the pipeline';b.setAttribute('aria-pressed','false')}}
function mapPlay(host){if(host.__t){mapStop(host);return}const b=host.querySelector('.mplay');b.textContent='Pause';b.setAttribute('aria-pressed','true');mapStep(host,host.__k+1);host.__t=setInterval(()=>{if(!document.body.contains(host))return mapStop(host);mapStep(host,host.__k+1)},3400)}
function mapNode(host,id){const M=host.__m,x=M.nodes.find(q=>q.id===id);if(!x)return;mapStop(host);host.classList.add('focus');
  const E=M.edges.filter(e=>{const pts=[...e.d.matchAll(/-?\d+(?:\.\d+)?/g)].map(Number);const sx=pts[0],sy=pts[1];let cx=sx,cy=sy,hor=null;
    const segs=e.d.match(/[MHV][^MHV]*/g)||[];segs.forEach(sg=>{const v=+sg.slice(1).trim().split(/\s+/).pop();if(sg[0]==='H')cx=v;else if(sg[0]==='V')cy=v});
    const inside=(px,py)=>px>=x.x-6&&px<=x.x+(x.w||148)+6&&py>=x.y-6&&py<=x.y+50;return inside(sx,sy)||inside(cx,cy)});
  host.querySelectorAll('.mn').forEach(g=>g.classList.toggle('lit',g.dataset.n===id));host.querySelectorAll('.me').forEach(g=>g.classList.toggle('lit',E.some(e=>e.id===g.dataset.e)));
  host.querySelector('.mcap').innerHTML=`<b>${esc(x.l)}</b> ${esc(x.s||'')}`}
const mapObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('built');mapObs.unobserve(e.target)}}),{threshold:.2});
const mapAuto=new IntersectionObserver(es=>es.forEach(e=>{const h=e.target;if(rm||EDIT)return;if(e.isIntersecting){if(!h.__t&&!h.__user&&h.__m)mapPlay(h)}else if(h.__t)mapStop(h)}),{threshold:.45});
function mapWatch(h){mapAuto.observe(h);if(!h.__hov){h.__hov=1;h.addEventListener('mouseenter',()=>{if(!rm&&!EDIT&&!h.__t&&h.__m)mapPlay(h)})}}
function drawMaps(){document.querySelectorAll('.map').forEach(h=>{drawMap(h);if(rm||EDIT)h.classList.add('built');else{mapObs.observe(h);mapWatch(h)}})}
document.addEventListener('click',e=>{const h=e.target.closest?.('.map');if(!h)return;
  h.__user=!!e.target.closest('.mplay,.mnext,.mprev,.mn');if(e.target.closest('.mplay'))mapPlay(h);else if(e.target.closest('.mnext')){mapStop(h);mapStep(h,h.__k+1)}else if(e.target.closest('.mprev')){mapStop(h);mapStep(h,h.__k-1)}
  else{const g=e.target.closest('.mn');if(g)mapNode(h,g.dataset.n)}});
document.addEventListener('keydown',e=>{const g=e.target.closest?.('.map .mn');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();mapNode(g.closest('.map'),g.dataset.n)}});

function renderDetail(){queueMicrotask(()=>{try{a11yPass()}catch{}});setTimeout(()=>{try{mapHints()}catch{}try{detailTOC()}catch{}try{caseEnhance()}catch(e){console.error(e)}try{playbook()}catch(e){console.error(e)}try{glossPass()}catch{}},60);
  const i=cur();document.body.classList.toggle('detail',i>=0);{const dd=$('#detail');if(dd)delete dd.dataset.enh}
  document.title=i>=0?`${D.projects[i].h} · ${D.name}`:`${D.name||'Portfolio'} portfolio`;
  if(i<0){$('#detail').innerHTML='';const h=decodeURIComponent(location.hash.slice(1));if(h.startsWith('p-')&&D.projects.length){history.replaceState(null,'','#projects');setTimeout(()=>{document.getElementById('projects')?.scrollIntoView();toast('That project link has changed. Here are all the projects.')},50)}return}
  const p=D.projects[i],b=`projects.${i}`,n=D.projects.length,prev=D.projects[(i-1+n)%n],next=D.projects[(i+1)%n];
  const sec=(key,title,body)=>(EDIT||(Array.isArray(p[key])?p[key].length:p[key]))?`<div class="dsec"><h2>${title}</h2>${body}</div>`:'';
  $('#detail').innerHTML=`<section class="band dh"><div class="wrap">
    <div class="dtop"><a class="back" href="#projects">← All work</a><span class="rmin">${readMins(p)} min read</span><button type="button" class="lkb" data-cplink="p-${esc(pid(p))}">Copy link to this project</button></div>
    ${F(`${b}.h`,'h1')}
    <p class="k">${F(`${b}.k`)}</p>
    <div class="dmeta"><span>Role: ${F(`${b}.role`)}</span>${p.when||EDIT?`<span>${F(`${b}.when`)}</span>`:''}</div>
    ${F(`${b}.sum`,'p','dsum')}
  </div></section>
  ${p.map&&!EDIT?`<section class="band mapband"><div class="wrap wide"><div class="dsec"><h2>Architecture</h2><p class="dghint">Press play to follow one video through the system, or tap any service.</p><div class="map" data-map="${i}"></div></div></div></section>`:''}
  <section class="band"><div class="wrap dgrid"><div>
    ${sec('problem','The problem',F(`${b}.problem`,'p'))}
    ${sec('arch','How it works',EDIT?`<div class="flow">${p.arch.map((s,k)=>`${k?'<i class="cn" aria-hidden="true"></i>':''}<div class="fs" style="animation-delay:${k*120}ms">${ctl(`${b}.arch`,k)}${F(`${b}.arch.${k}.n`,'b')}${F(`${b}.arch.${k}.d`)}</div>`).join('')}</div>${add(`${b}.arch`,'Add step')}`:`<p class="dghint">Tap any service to trace a request through it. <button type="button" class="dgall">Trace the full request</button></p><div class="dg" data-i="${i}"></div><div class="dgi" aria-live="polite"><p class="dgd">Tap a service above to see what it does here.</p></div>`)}
    ${sec('built','What I did',`<ul>${p.built.map((x,k)=>`<li>${ctl(`${b}.built`,k)}${F(`${b}.built.${k}`,'span','','r')}</li>`).join('')}</ul>${add(`${b}.built`,'Add point')}`)}
    ${sec('results','Results',(EDIT?'':shiftsHTML(p.results))+`<div class="res">${p.results.map((r,k)=>!EDIT&&shiftOf(r.n)?'':`<div>${ctl(`${b}.results`,k)}${F(`${b}.results.${k}.n`,'b')}${F(`${b}.results.${k}.t`)}</div>`).join('')}</div>${add(`${b}.results`,'Add result')}`)}
    ${sec('lessons','What I learned',`<ul>${p.lessons.map((x,k)=>`<li>${ctl(`${b}.lessons`,k)}${F(`${b}.lessons.${k}`,'span','','r')}</li>`).join('')}</ul>${add(`${b}.lessons`,'Add lesson')}`)}
    ${!EDIT&&!p.problem&&!p.built.length&&!p.arch.length&&!p.map?`<div class="dsec"><p>${esc(p.p)}</p></div>`:''}
  </div><aside class="aside">
    <h3>Stack</h3><div class="tags">${EDIT?F(`${b}.t`,'span','','a'):p.t.map(t=>`<span>${esc(t)}</span>`).join('')}</div>
    ${p.rel.length||EDIT?`<h3 style="margin-top:22px">Related writing</h3>${p.rel.map((r,k)=>EDIT?`<div class="rl">${ctl(`${b}.rel`,k)}${F(`${b}.rel.${k}.l`)}<br><small>${F(`${b}.rel.${k}.u`)}</small></div>`:(url(r.u)?`<a class="rl" href="${url(r.u)}" target="_blank" rel="noopener">${esc(r.l)} ↗</a>`:'')).join('')}${add(`${b}.rel`,'Add link')}`:''}
    <h3 style="margin-top:22px">Want this on your team?</h3><a class="btn p" href="#hire">See the short version</a>
  </aside></div>
  <div class="wrap pn"><a href="#p-${esc(pid(prev))}"><small>← Previous</small><b>${esc(prev.h)}</b></a><a href="#p-${esc(pid(next))}"><small>Next →</small><b>${esc(next.h)}</b></a></div></section>`;
  drawDiags();drawMaps();splitH();
}

// motion
const fmt=n=>n.toLocaleString('en-US');
const count=el=>{const m=String(el.textContent).match(/^([\d,]+)(.*)$/);if(!m||/\d/.test(m[2]))return;const n=+m[1].replace(/,/g,''),s=m[2],t0=performance.now();
  const step=t=>{const k=Math.min(1,(t-t0)/1400),v=Math.round(n*(1-(1-k)**3));el.textContent=fmt(v)+s;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;seen.unobserve(t);
  if(t.id==='bars')t.classList.add('go');else if(t.id==='term')t.classList.add('typing');else count(t)}),{threshold:.35});
function animate(){
  if(rm||document.body.classList.contains('detail'))return;
  seen.disconnect();
  seen.observe($('#bars'));
  document.querySelectorAll('.big b,.hfoot b').forEach(b=>seen.observe(b));
  const term=$('#term');term.classList.remove('typing');term.querySelectorAll('.tl').forEach((l,n)=>l.style.animationDelay=(n*.45)+'s');seen.observe(term);
}
const svg=$('#art svg');
if(rm){svg.pauseAnimations?.();$('#pkts').style.display='none'}
const rafE=f=>{let ev=null,q=0;return e=>{ev=e;if(q)return;q=requestAnimationFrame(()=>{q=0;f(ev)})}};
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
if(fine&&!rm){
  const art=$('#art');
  $('.hero').addEventListener('pointermove',rafE(e=>{const r=art.getBoundingClientRect();art.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*8+'deg');art.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*6+'deg')}),{passive:true});
  $('.hero').addEventListener('pointerleave',()=>{art.style.setProperty('--ry','0deg');art.style.setProperty('--rx','0deg')});
  $('#cards').addEventListener('pointermove',rafE(e=>{const c=e.target.closest('.card');if(!c||EDIT)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    c.style.setProperty('--x',x*100+'%');c.style.setProperty('--y',y*100+'%');c.style.setProperty('--ty',(x-.5)*6+'deg');c.style.setProperty('--tx',-(y-.5)*6+'deg')}),{passive:true});
  $('#cards').addEventListener('pointerout',e=>{const c=e.target.closest('.card');if(c&&!c.contains(e.relatedTarget)){c.style.setProperty('--tx','0deg');c.style.setProperty('--ty','0deg')}});
}
const prog=$('#prog');
const cssTL=window.CSS?.supports?.('animation-timeline: scroll()');
const onScroll=()=>{if(cssTL)return;const h=document.documentElement;prog.style.transform=`scaleX(${h.scrollTop/((h.scrollHeight-h.clientHeight)||1)})`};
addEventListener('scroll',onScroll,{passive:true});
let wasDetail=false,lastI=-1;
const VT=n=>[...document.querySelectorAll('[style*="view-transition-name"]')].forEach(e=>e.style.viewTransitionName='');
if('scrollRestoration' in history)history.scrollRestoration='manual';
let RET=null,PREVH=location.hash;
addEventListener('hashchange',()=>{const i=cur(),ph=PREVH;PREVH=location.hash;
  if(i>=0&&!wasDetail)RET={y:scrollY,h:ph};
  if(!(i>=0||wasDetail)){wasDetail=false;onScroll();return}
  const from=wasDetail,back=lastI;
  const swap=()=>{renderDetail();if(i>=0){scrollTo(0,0);detailMotion()}else{animate();const h=location.hash,t=h&&document.getElementById(h.slice(1));
    if(from&&RET&&(h===RET.h||!h||h==='#projects')){const y=RET.y;scrollTo(0,y);requestAnimationFrame(()=>scrollTo(0,y));setTimeout(()=>scrollTo(0,y),120)}
    else t?t.scrollIntoView():scrollTo(0,0)}};
  const card=k=>document.querySelectorAll('#cards .card')[k];
  if(document.startViewTransition&&!rm&&!EDIT){
    VT();
    if(i>=0&&!from&&card(i)){card(i).style.viewTransitionName='pcard';card(i).querySelector('h3').style.viewTransitionName='ptitle'}
    if(i<0&&from){const dh=$('#detail .dh');if(dh){dh.style.viewTransitionName='pcard';$('#detail h1').style.viewTransitionName='ptitle'}}
    const vt=document.startViewTransition(()=>{VT();swap();
      if(i>=0&&!from){const dh=$('#detail .dh');if(dh){dh.style.viewTransitionName='pcard';$('#detail h1').style.viewTransitionName='ptitle'}}
      if(i<0&&from&&card(back)){card(back).style.viewTransitionName='pcard';card(back).querySelector('h3').style.viewTransitionName='ptitle'}});
    vt.finished.finally(VT);
  }else swap();
  if(i>=0)lastI=i;
  wasDetail=i>=0;onScroll();buildTick()});
function detailMotion(){if(rm||EDIT)return;document.querySelectorAll('#detail .res b').forEach(b=>{const m=String(b.textContent).match(/^([\d,]+)(.*)$/);if(m&&m[2].length<=6)count(b)})}
// micro-interactions
const nav=$('nav');
let navSc=null;addEventListener('scroll',rafE(()=>{const v=scrollY>40;if(v!==navSc){navSc=v;nav.classList.toggle('sc',v)}}),{passive:true});
const navObs=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;document.querySelectorAll('nav .scroll a').forEach(a=>{const on=a.getAttribute('href')==='#'+e.target.id;a.classList.toggle('on',on);if(on){a.setAttribute('aria-current','true');const sc=a.parentElement;if(sc.scrollWidth>sc.clientWidth+4){const l=a.offsetLeft-sc.clientWidth/2+a.offsetWidth/2;sc.scrollTo({left:Math.max(0,l),behavior:rm?'auto':'smooth'})}}else a.removeAttribute('aria-current')})}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('#main section[id]').forEach(s=>navObs.observe(s));
document.addEventListener('pointerdown',e=>{if(rm)return;const b=e.target.closest('.btn,.filters button,#bar button,.add,.links a');if(!b)return;
  const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height)*2.2,s=document.createElement('span');s.className='rip';
  s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;
  if(getComputedStyle(b).position==='static')b.style.position='relative';b.style.overflow='hidden';b.append(s);setTimeout(()=>s.remove(),650)});
if(fine&&!rm){
  document.addEventListener('pointermove',rafE(e=>{const b=e.target.closest('.btn');if(!b)return;const r=b.getBoundingClientRect();
    b.style.translate=`${(e.clientX-r.left-r.width/2)*.18}px ${(e.clientY-r.top-r.height/2)*.3}px`}),{passive:true});
  document.addEventListener('pointerout',e=>{const b=e.target.closest('.btn');if(b&&!b.contains(e.relatedTarget))b.style.translate=''});
  const hero=$('.hero');
  hero.addEventListener('pointermove',rafE(e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--mx',e.clientX-r.left+'px');hero.style.setProperty('--my',e.clientY-r.top+'px');hero.style.setProperty('--spot',1)}),{passive:true});
  hero.addEventListener('pointerleave',()=>hero.style.setProperty('--spot',0));
}

// hero diagram icons
const HI={'git push':'branch','OIDC role':'key','Terraform':'layers','CloudFront':'globe','Lambda':'lambda','ECS Fargate':'container','SQS':'queue','EventBridge':'bolt','RDS':'db','CloudWatch':'watch','Prometheus · Grafana · Loki':'chart'};
document.querySelectorAll('#art .nd').forEach(g=>{const r=g.querySelector('rect'),t=g.querySelector('text.lbl');if(!r||!t||!HI[t.textContent])return;
  const gl=HI[t.textContent],c=RULES.find(x=>x[1]===gl)?.[2]||(gl==='key'?'#d93f3f':'#2b89ff');
  const x=+r.getAttribute('x'),y=+r.getAttribute('y'),h=+r.getAttribute('height'),tall=h>60,iy=tall?y+10:y+(h-24)/2;
  const w=document.createElementNS('http://www.w3.org/2000/svg','g');w.innerHTML=icon(gl,c,x+8,iy,24);r.after(w);
  t.setAttribute('x',x+38);if(tall)t.setAttribute('y',y+27)});
// motion graphics
const ORB=['lambda','container','db','globe','queue','shield','layers','chart'];
$('#orbit').innerHTML=ORB.map((g,k)=>{const a=k/ORB.length*Math.PI*2,c=RULES.find(r=>r[1]===g)?.[2]||'#2b89ff';
  return `<span style="left:${50+50*Math.cos(a)}%;top:${50+50*Math.sin(a)}%"><svg viewBox="0 0 52 52">${icon(g,c,0,0,52)}</svg></span>`}).join('');
const SH=[
  '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="none" stroke="#00ca8e" stroke-width="2.5" stroke-dasharray="6 6"/></svg>',
  '<svg viewBox="0 0 40 40"><path d="M20 4v32M4 20h32" stroke="#ffcf25" stroke-width="3" stroke-linecap="round"/></svg>',
  '<svg viewBox="0 0 40 40"><rect x="8" y="8" width="24" height="24" rx="4" fill="none" stroke="#2b89ff" stroke-width="2.5"/></svg>',
  '<svg viewBox="0 0 40 40"><path d="M20 5l15 26H5z" fill="none" stroke="#2b89ff" stroke-width="2.5" stroke-linejoin="round"/></svg>',
  '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="6" fill="#00ca8e"/></svg>',
  '<svg viewBox="0 0 40 40"><path d="M6 26l7-12 7 12 7-12 7 12" fill="none" stroke="#ffcf25" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/></svg>'];
function addShapes(root){root.querySelectorAll(':scope .band:not(#build):not(#hire):not(#work)').forEach((b,n)=>{if(b.querySelector(':scope>.shapes'))return;const d=document.createElement('div');d.className='shapes';d.setAttribute('aria-hidden','true');
  d.innerHTML=Array.from({length:6},(_,k)=>{const q=(n*7+k*13)%17,sz=18+(q*5)%34;return `<i style="left:${(k*37+n*11)%92}%;top:${(k*23+n*29)%86}%;width:${sz}px;height:${sz}px;--d:${40+(q%6)*35};--sp:${16+q*2}s">${SH[(k+n)%SH.length]}</i>`}).join('');
  b.prepend(d)})}
// background shapes removed for a cleaner, more professional look
function splitH(){if(EDIT||rm)return;document.querySelectorAll('#main h2,#detail h2').forEach(h=>{if(h.dataset.k||h.querySelector('.w'))return;
  h.innerHTML=h.textContent.split(/\s+/).filter(Boolean).map((w,k)=>`<span class="w" style="--i:${k}"><span class="wi">${esc(w)}</span></span>`).join(' ')})}
let RT=0,rti=0;
function rotStart(){clearInterval(RT);const el=$('#rotw');if(!el||EDIT||rm)return;const sp=[...el.children];if(sp.length<2)return;rti=0;
  RT=setInterval(()=>{const a=sp[rti%sp.length],b=sp[(rti+1)%sp.length];a.classList.remove('on');a.classList.add('out');b.classList.remove('out');b.classList.add('on');
    setTimeout(()=>a.classList.remove('out'),650);rti++},2400)}
// cursor follower removed (v20): it ran every frame while hidden

// interactive terminal
const TH=[];let thi=0,TBUSY=false;
const tline=(html,cls='')=>{const o=$('#tout');if(!o)return;const p=document.createElement('p');p.className='to '+cls;p.innerHTML=html;o.append(p);o.scrollTop=o.scrollHeight;return p};
const tsay=(lines,cls)=>lines.forEach(l=>tline(l,cls));
const CMDS={
  ask:()=>{qaOpen();return tsay(['Opening Ask about Shad…'])},
  help:()=>tsay(['Commands:','  <span class="k">whoami</span>      who I am','  <span class="k">projects</span>    my work · <span class="k">project 2</span> opens one','  <span class="k">impact</span>      results in numbers','  <span class="k">skills</span>      the stack I use','  <span class="k">experience</span>  where I\u2019ve worked','  <span class="k">deploy</span>      watch a deploy run','  <span class="k">ai</span>          how AI speeds me up','  <span class="k">lessons</span>     what went wrong and what I learned','  <span class="k">blog</span>        my writing','  <span class="k">contact</span>     how to reach me','  <span class="k">hire</span>        the short version for recruiters','  <span class="k">tour</span>        a 60-second guided tour','  <span class="k">cv</span>          a one-page CV to save as PDF','  <span class="k">open verso</span>  open a project by name','  <span class="k">email</span>       copy my email address','  <span class="k">github</span> · <span class="k">linkedin</span> · <span class="k">blog</span> · <span class="k">youtube</span>','  <span class="k">uptime</span>      years in production engineering','  <span class="k">results</span>     every measured result','  <span class="k">fit</span> &lt;text&gt;  check a job description','  <span class="k">tree</span>        the site as a file tree','  <span class="k">history</span>     commands you ran','  <span class="k">fullscreen</span>  a bigger terminal','  <span class="k">clear</span>       clear the screen (Ctrl L)','','Tip: press Tab to complete a command, ↑ ↓ for history.']),
  whoami:()=>tsay([`<b>${esc(D.name)}</b> · ${esc(D.role)}`,esc(D.intro),esc(D.location)+(D.chip?' · '+esc(D.chip):'')]),
  projects:()=>{tsay(D.projects.map((p,k)=>`  ${String(k+1).padStart(2)}  ${esc(p.h)} <span class="g">${esc(p.k)}</span>`));tline('Type <span class="k">project 1</span> to open one.','dim')},
  project:a=>{const n=parseInt(a,10)-1,p=D.projects[n]??D.projects.find(x=>pid(x)===String(a||'').toLowerCase());if(!p){tline('Usage: project &lt;number&gt;. Type <span class="k">projects</span> for the list.','err');return}
    tsay([`<b>${esc(p.h)}</b> · ${esc(p.m)}`,esc(p.p),...(p.results||[]).map(r=>`  <span class="g">${esc(r.n)}</span> ${esc(r.t)}`)]);
    if(p.problem||p.built?.length||p.arch?.length||p.map)tline(`<a href="#p-${esc(pid(p))}">Open the case study \u2192</a>`)},
  impact:()=>tsay([...D.bars.map(b=>`  ${esc(b.t)}: ${esc(b.a)} \u2192 <span class="g">${esc(b.b)}</span>`),...D.big.slice(0,3).map(b=>`  <span class="g">${esc(b.n)}</span> ${esc(b.t)}`)]),
  skills:()=>tsay(D.stack.map(s=>`  <span class="k">${esc(s.h)}</span>: ${esc(s.i.join(', '))}`)),
  experience:()=>tsay(D.jobs.map(j=>`  ${esc(j.when)} · <b>${esc(j.h)}</b> · ${esc(j.o)}`)),
  ai:()=>tsay([...D.ai.map(x=>`  <span class="g">\u2713</span> ${esc(x.h)}: ${esc(x.p)}`),'',`  ${esc(D.aiPlayTitle||'How I work with AI')}:`,...(D.aiTech||[]).map(x=>`  <span class="g">\u203a</span> ${esc(x.h)}`)]),
  lessons:()=>tsay(D.fails.flatMap(x=>[`  <b>${esc(x.h)}</b>`,`    ${esc(x.lesson)}`])),
  blog:()=>tsay(D.series.map(s=>`  ${esc(s.h)} (${s.posts.length} posts)`).concat(url(D.writing[0]?.u)?[`  <a href="${url(D.writing[0].u)}" target="_blank" rel="noopener">${esc(D.writing[0].h)} \u2197</a>`]:[])),
  contact:()=>tsay([`  Email: <a href="mailto:${esc(D.email)}">${esc(D.email)}</a>`,...D.links.filter(l=>url(l.u)).map(l=>`  ${esc(l.l)}: <a href="${url(l.u)}" target="_blank" rel="noopener">${esc(l.u.replace(/^https:\/\//,''))}</a>`)]),
  hire:()=>{tsay([esc(D.hire.where),'Roles: '+esc(D.hire.roles.join(', ')),...D.hire.wins.map(w=>'  \u2713 '+rich(w))]);tline('<a href="#hire">Jump to the hiring summary \u2192</a>')},
  'sudo':a=>a&&/hire/.test(a)?(tline('Permission granted. Redirecting you to the good part\u2026','g'),setTimeout(()=>document.getElementById('hire')?.scrollIntoView({behavior:rm?'auto':'smooth'}),700)):tline('Nice try. Type <span class="k">help</span>.','err'),
  clear:()=>{const o=$('#tout');if(o)o.innerHTML=''},
  deploy:()=>{TBUSY=true;const L=BLOG.map(([t,h])=>h.replace(/<span id="tasks">.*?<\/span>/,'ECS: 6/6 tasks healthy'));let k=0;
    const go=()=>{tline(L[k]);k++;if(k<L.length)setTimeout(go,rm?0:260);else{TBUSY=false;tline('Illustrative deploy. Scroll to the live build to watch the stack assemble.','dim')}};go()}
};
CMDS.cv=()=>{tline('Opening a one-page CV…','g');setTimeout(cvOpen,400)};CMDS.tour=()=>{tline('Starting the 60-second tour…','g');setTimeout(tourStart,500)};CMDS.ls=CMDS.projects;CMDS['?']=CMDS.help;CMDS.cat=a=>a&&/principles/.test(a)?tsay(D.principles.map(p=>esc(p.k)+': '+esc(p.v))):tline('cat: '+esc(a||'')+': no such file','err');
function run(raw){const v=String(raw||'').trim();if(!v||TBUSY)return;TH.push(v);thi=TH.length;
  tline(`<span class="c">${esc(String(D.name).split(' ')[0].toLowerCase())}@cloud</span>:~$ ${esc(v)}`,'cmd');
  const [c,...rest]=v.split(/\s+/),f=CMDS[c.toLowerCase()];if(f)return f(rest.join(' '));const sug=closeCmd(c.toLowerCase());tline(`command not found: ${esc(c)}.`+(sug?` Did you mean <span class="k">${esc(sug)}</span>?`:'')+` Type <span class="k">help</span>.`,'err')}
document.addEventListener('submit',e=>{if(e.target.id!=='tform')return;e.preventDefault();const i=$('#tin');run(i.value);i.value=''});
document.addEventListener('click',e=>{const b=e.target.closest?.('#tchips [data-cmd]');if(b)run(b.dataset.cmd);const t=e.target.closest?.('#term');if(t&&!e.target.closest('a')&&matchMedia('(pointer:fine)').matches)$('#tin')?.focus()});
document.addEventListener('keydown',e=>{if(e.target.id!=='tin')return;if(e.key==='ArrowUp'&&TH.length){thi=Math.max(0,thi-1);e.target.value=TH[thi];e.preventDefault()}else if(e.key==='ArrowDown'){thi=Math.min(TH.length,thi+1);e.target.value=TH[thi]||''}});

// command palette (Ctrl/Cmd+K, / or the Search button)
const kd=$('#kd');let KL=[],KA=0;
document.querySelectorAll('.kic').forEach(e=>e.innerHTML=ui('u_search'));
if(!/Mac|iPhone|iPad/.test(navigator.platform||''))document.querySelectorAll('#kOpen kbd').forEach(k=>k.textContent='Ctrl K');
const host=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch{return ''}};
const kItems=()=>[
  ...[...document.querySelectorAll('nav .scroll a')].map(a=>({g:'Sections',t:a.textContent.trim(),i:'u_arrow',go:()=>{location.hash=a.hash}})),
  {g:'Sections',t:'Hiring summary',s:'Roles, Saudi Arabia and GCC, top results',i:'u_arrow',go:()=>{location.hash='#hire'}},
  {g:'Sections',t:'Contact',i:'u_arrow',go:()=>{location.hash='#contact'}},
  ...D.projects.map(p=>({g:'Projects',t:plain(p.h),s:plain(p.k||p.m||''),i:'u_rocket',go:()=>{location.hash=(p.sum||p.problem||(p.built||[]).length)?'#p-'+p.id:'#projects'}})),
  {g:'Actions',t:'Ask about Shad',s:'Questions answered from this page',i:'u_rocket',go:()=>qaOpen()},
  {g:'Actions',t:'Take the 60-second tour',s:'A guided walk through the highlights',i:'u_rocket',go:()=>tourStart()},
  {g:'Actions',t:'Download CV (PDF)',s:'A one-page CV to save or print',i:'doc',go:()=>cvOpen()},
  {g:'Actions',t:'Copy recruiter summary',s:'Roles, results, skills and contact as plain text',i:'u_copy',go:async()=>{try{await navigator.clipboard.writeText(summary());toast('Summary copied. Paste it anywhere.')}catch{$('#jt').value=summary();jd.showModal()}}},
  {g:'Actions',t:'Email Shad',s:D.email,i:'u_mail',go:()=>{location.href='mailto:'+D.email}},
  {g:'Actions',t:'Open the terminal',s:'Type commands like whoami or projects',i:'u_term',go:()=>{location.hash='#approach';setTimeout(()=>$('#tin')?.focus({preventScroll:true}),700)}},
  {g:'Actions',t:'Run a live deploy',s:'Streams a Terraform apply in the terminal',i:'u_term',go:()=>{location.hash='#approach';setTimeout(()=>run('deploy'),700)}},
  {g:'Actions',t:'Recruiter view',s:'Everything a recruiter needs on one screen',i:'u_rocket',go:()=>recOpen()},
  {g:'Actions',t:'Check fit for your role',s:'Paste a job description and see the match',i:'u_rocket',go:()=>{location.hash='#fit';setTimeout(()=>$('#fitIn')?.focus({preventScroll:true}),600)}},
  {g:'Sections',t:'My work in data',s:'Tech radar, skills heatmap, every result, AWS footprint',i:'u_arrow',go:()=>{location.hash='#data'}},
  {g:'Actions',t:'Quick read',s:'Hide long text, keep results and headlines',i:'u_rocket',go:()=>quickSet(!QUICK)},
  {g:'Sections',t:'Interview questions and FAQ',i:'u_arrow',go:()=>{location.hash='#faq'}},
  {g:'Actions',t:'Copy email address',s:D.email,i:'u_copy',go:()=>copyText(D.email,'Email address copied.')},
  {g:'Actions',t:'Save contact card',s:'Add Shad to your phone or address book',i:'u_mail',go:()=>vcard()},
  {g:'Actions',t:'Share this page',s:'Send the portfolio link',i:'u_ext',go:()=>document.querySelector('[data-share]')?.click()},
  ...D.fails.map(f=>({g:'Lessons',t:plain(f.h),s:plain(f.lesson||'').slice(0,80),i:'u_arrow',go:()=>{location.hash='#lessons'}})),
  ...(D.aiTech||[]).map(x=>({g:'How I work with AI',t:plain(x.h),s:plain(x.p||'').slice(0,80),i:'u_arrow',go:()=>{location.hash='#ai'}})),
  ...D.links.map(l=>({g:'Links',t:l.l,s:host(l.u),i:'u_ext',go:()=>window.open(l.u,'_blank','noopener,noreferrer')})),
  {g:'Actions',t:'Watch the 30-second intro',s:'Who I am, my results and how to reach me',i:'u_rocket',go:()=>introOpen()},
  {g:'Actions',t:'Story mode',s:'All case studies, one at a time',i:'u_rocket',go:()=>storyOpen(0)},
  {g:'Actions',t:'Save all case studies as PDF',s:'One document with every case study',i:'doc',go:()=>printAll()},
  {g:'Actions',t:'Make a tailored link',s:'A link that greets a company and opens on the right work',i:'u_ext',go:()=>tailorOpen()},
  ...ftItems().map(x=>({...x,i:'u_arrow',ft:1}))];
const kScore=(it,q)=>{if(it.ft){if(!q||q.length<3)return 0;return it._t.includes(nrm(q))?1:0}if(!q)return 1;const h=(it.t+' '+(it.s||'')+' '+it.g).toLowerCase();let sc=0;
  for(const w of q.toLowerCase().split(/\s+/).filter(Boolean)){const i=h.indexOf(w);if(i<0){let j=0;for(const c of w){j=h.indexOf(c,j);if(j<0)return 0;j++}sc+=1}else sc+=i===0?6:it.t.toLowerCase().includes(w)?4:2}return sc};
function kDraw(){const q=$('#kq').value.trim();
  KL=kItems().map(it=>({...it,sc:kScore(it,q)})).filter(it=>it.sc>0);
  if(q)KL.sort((a,b)=>b.sc-a.sc);
  KA=Math.min(KA,Math.max(0,KL.length-1));let g='',h='';
  KL.forEach((it,i)=>{if(!q&&it.g!==g){g=it.g;h+=`<li class="kg" role="presentation">${esc(g)}</li>`}
    h+=`<li class="ki${i===KA?' on':''}" role="option" id="ko${i}" data-i="${i}" aria-selected="${i===KA}">${ui(it.i)}<span class="kx"><b>${esc(it.t)}</b>${it.s?`<small>${esc(it.s)}</small>`:''}</span>${q?`<em>${esc(it.g)}</em>`:''}<span class="ke">${ui('u_enter')}</span></li>`});
  $('#kl').innerHTML=h||`<li class="kn" role="presentation">Nothing matches “${esc(q)}”. Try a project, a skill or “contact”.</li>`;
  $('#kq').setAttribute('aria-activedescendant',KL.length?'ko'+KA:'')}
function kMove(d){if(!KL.length)return;KA=(KA+d+KL.length)%KL.length;document.querySelectorAll('#kl .ki').forEach(li=>{const on=+li.dataset.i===KA;li.classList.toggle('on',on);li.setAttribute('aria-selected',on);if(on)li.scrollIntoView({block:'nearest'})});$('#kq').setAttribute('aria-activedescendant','ko'+KA)}
function kOpen(){if(EDIT||kd.open)return;$('#kq').value='';KA=0;kDraw();kd.showModal();document.documentElement.classList.add('kopen');setTimeout(()=>$('#kq').focus(),0)}
function kClose(){if(kd.open)kd.close()}
kd.addEventListener('close',()=>document.documentElement.classList.remove('kopen'));
function kGo(i){const it=KL[i];if(!it)return;kClose();setTimeout(()=>it.go(),60)}
$('#kOpen').addEventListener('click',kOpen);
$('#kq').addEventListener('input',()=>{KA=0;kDraw()});
$('#kq').addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();kMove(1)}else if(e.key==='ArrowUp'){e.preventDefault();kMove(-1)}else if(e.key==='Enter'){e.preventDefault();kGo(KA)}});
$('#kl').addEventListener('click',e=>{const li=e.target.closest('.ki');if(li)kGo(+li.dataset.i)});
$('#kl').addEventListener('mousemove',e=>{const li=e.target.closest('.ki');if(li&&+li.dataset.i!==KA)kMove(+li.dataset.i-KA)});
kd.addEventListener('click',e=>{if(e.target===kd)kClose()});
document.addEventListener('keydown',e=>{const typing=e.target.closest?.('input,textarea,[contenteditable="true"]');
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();kd.open?kClose():kOpen()}
  else if(e.key==='/'&&!typing&&!kd.open&&!e.metaKey&&!e.ctrlKey){e.preventDefault();kOpen()}});
function toast(t){let el=$('#toast');if(!el){el=document.createElement('div');el.id='toast';el.setAttribute('role','status');document.body.append(el)}el.textContent=t;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2600)}

// 60-second guided tour (spotlight + captions, built only from page data)
const TOUR=()=>{const H=D.hire,fp=D.projects.find(p=>p.f)||D.projects[0],b0=D.bars[0];return [
  {el:'#heroText',k:'Who I am',t:plain(D.role),d:plain(H.where)},
  {el:'#bars',k:'Impact',t:b0?`${plain(b0.t)}: ${plain(b0.a)} → ${plain(b0.b)}`:'Results',d:plain(D.impactLead||'')},
  {el:'#cards .card',k:'Featured work',t:plain(fp.h),d:plain(fp.k)+(fp.sum?' · '+plain(fp.sum):''),go:'#p-'+fp.id,gl:'Open this case study'},
  {el:'#buildHead',k:'How I ship',t:plain(D.buildTitle||'Live build'),d:plain(D.buildLead||'')},
  {el:'#hireW',k:'For recruiters',t:'Roles: '+H.roles.join(', '),d:plain(H.wins[0]||'')},
  {el:'#fit .fitw',k:'Check the fit',t:'Does Shad fit your role?',d:'Paste a job description to see a match score and the proof for each skill.'},
  {el:'#dtabs',k:'Evidence',t:'My work in data',d:'A tech radar, a skills heatmap, every result and the AWS footprint, all drawn from this page.'},
  {el:'#contactW',k:'Get in touch',t:D.email,d:'Email me, or copy a plain-text summary to share with your team.',end:1}]};
let TS=null;
function tourStart(){if(EDIT||TS)return;if(location.hash.startsWith('#p-'))location.hash='#top';
  const o=document.createElement('div');o.id='tour';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Guided tour');
  o.innerHTML=`<div class="tspot"></div><div class="tcap"><div class="tbar"><i></i></div><p class="tstep"></p><h3 class="tk"></h3><p class="tt"></p><p class="td"></p><div class="tnav"><button type="button" class="btn s" data-tb>Back</button><button type="button" class="btn s tgo" data-tgo hidden></button><button type="button" class="btn p" data-tn>Next</button><button type="button" class="tx" data-tx aria-label="Close tour">×</button></div></div>`;
  document.body.append(o);document.documentElement.classList.add('touring');TS={i:-1,S:TOUR(),o,t:0};tourGo(0);
  o.querySelector('[data-tn]').focus({preventScroll:true})}
function tourEnd(){if(!TS)return;clearTimeout(TS.t);TS.o.remove();document.documentElement.classList.remove('touring');TS=null;$('#kOpen')?.focus({preventScroll:true})}
function tourPlace(){if(!TS)return;const s=TS.S[TS.i],el=document.querySelector(s.el),sp=TS.o.querySelector('.tspot');if(!el){sp.style.opacity=0;return}
  const r=el.getBoundingClientRect(),pad=12,cap=TS.o.querySelector('.tcap').getBoundingClientRect(),maxH=Math.max(120,innerHeight-cap.height-110);
  const h=Math.min(r.height+pad*2,maxH);sp.style.opacity=1;
  sp.style.transform=`translate(${Math.max(6,r.left-pad)}px,${Math.max(64,r.top-pad)}px)`;sp.style.width=Math.min(innerWidth-12,r.width+pad*2)+'px';sp.style.height=h+'px'}
function tourGo(i){if(!TS)return;const S=TS.S;if(i<0)return;if(i>=S.length)return tourEnd();TS.i=i;clearTimeout(TS.t);const s=S[i],o=TS.o;
  o.querySelector('.tstep').textContent=`${i+1} / ${S.length}`;o.querySelector('.tk').textContent=s.k;o.querySelector('.tt').textContent=s.t;o.querySelector('.td').textContent=s.d;
  o.querySelector('[data-tb]').disabled=!i;o.querySelector('[data-tn]').textContent=s.end?'Finish':'Next';
  const g=o.querySelector('[data-tgo]');g.hidden=!s.go;g.textContent=s.gl||'';
  const bar=o.querySelector('.tbar i');bar.style.animation='none';void bar.offsetWidth;bar.style.animation='';
  const cap=o.querySelector('.tcap');cap.classList.remove('in');void cap.offsetWidth;cap.classList.add('in');
  const el=document.querySelector(s.el);if(el){const r=el.getBoundingClientRect(),y=scrollY+r.top-88;scrollTo({top:Math.max(0,y),behavior:rm?'auto':'smooth'})}
  tourPlace();setTimeout(tourPlace,450);setTimeout(tourPlace,900);
  if(!rm)TS.t=setTimeout(()=>tourGo(i+1),10000)}
addEventListener('scroll',()=>TS&&requestAnimationFrame(tourPlace),{passive:true});addEventListener('resize',()=>TS&&tourPlace());
document.addEventListener('click',e=>{if(e.target.closest('[data-tour]')){e.preventDefault();tourStart();return}if(!TS)return;
  if(e.target.closest('[data-tn]'))tourGo(TS.i+1);else if(e.target.closest('[data-tb]'))tourGo(TS.i-1);else if(e.target.closest('[data-tx]'))tourEnd();
  else if(e.target.closest('[data-tgo]')){const g=TS.S[TS.i].go;tourEnd();location.hash=g}
  else if(e.target.closest('.tcap')){clearTimeout(TS.t);TS.o.classList.add('paused')}});
document.addEventListener('keydown',e=>{if(!TS)return;if(e.key==='Escape'){e.preventDefault();tourEnd()}else if(e.key==='ArrowRight'){e.preventDefault();tourGo(TS.i+1)}else if(e.key==='ArrowLeft'){e.preventDefault();tourGo(TS.i-1)}
  else if(e.key==='Tab'){const f=[...TS.o.querySelectorAll('button:not([disabled]):not([hidden])')],k=f.indexOf(document.activeElement);e.preventDefault();f[(k+(e.shiftKey?-1:1)+f.length)%f.length]?.focus()}});

// one-page CV (preview, then the browser's Save as PDF), built only from page data
function cvHTML(){const H=D.hire,lk=D.links.filter(l=>url(l.u)),fp=D.projects.filter(p=>p.f);
  const sec=(h,b)=>b?`<section><h2>${h}</h2>${b}</section>`:'';
  return `<header class="cvh"><div><h1>${esc(D.name)}</h1><p class="cvr">${esc(D.role)}</p></div><ul class="cvc"><li>${esc(plain(D.location))}${D.chip?' · '+esc(plain(D.chip)):''}</li><li><a href="mailto:${esc(D.email)}">${esc(D.email)}</a></li>${lk.map(l=>`<li><a href="${url(l.u)}">${esc(l.l)}: ${esc(host(l.u)+new URL(l.u).pathname.replace(/\/$/,''))}</a></li>`).join('')}</ul></header>
  <div class="cvg"><div class="cvm">
  ${sec('Summary',`<p>${rich(D.intro)}</p><p>${rich(H.where)}</p>`)}
  ${sec('Key results',`<ul>${H.wins.map(w=>`<li>${rich(w)}</li>`).join('')}</ul>`)}
  ${sec('Experience',[...D.jobs].reverse().map(j=>`<div class="cvj"><div class="cvjh"><b>${esc(j.h)}</b><span>${esc(j.when)}</span></div><p class="cvo">${esc(j.o)}</p>${(j.li||[]).length?`<ul>${j.li.map(x=>`<li>${rich(x)}</li>`).join('')}</ul>`:''}</div>`).join(''))}
  ${D.education?.length?sec('Education',D.education.map(e=>`<div class="cvj"><div class="cvjh"><b>${esc(e.h)}</b><span>${esc(e.when)}</span></div><p class="cvo">${esc(e.o)}</p></div>`).join('')):''}
  ${sec('Selected projects',fp.map(p=>`<div class="cvp"><b>${esc(p.h)}</b>${p.k?` <span class="cvk">${esc(p.k)}</span>`:''}<p>${rich(p.sum||p.p||'')}</p></div>`).join(''))}
  </div><aside class="cvs">
  ${sec('Target roles',`<p>${esc(H.roles.join(' · '))}</p>`)}
  ${sec('Skills',D.stack.map(g=>`<p><b>${esc(g.h)}</b><br>${esc(g.i.join(', '))}</p>`).join(''))}
  ${(D.earned||[]).length?sec('Certifications',`<ul>${D.earned.map(c=>`<li>${esc(c.h)}, ${esc(c.org)}${c.when?` (${esc(c.when)})`:''}</li>`).join('')}</ul>`):''}${D.certs?.length?sec(esc(String(D.certLabel||'Learning next').replace(/:$/,'')),`<ul>${D.certs.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`):''}
  ${(D.aiTech||[]).length?sec('How I work with AI',`<p>${esc(D.aiTech.map(x=>plain(x.h)).join(' · '))}</p>`):''}
  </aside></div><p class="cvf">Portfolio and case studies: ${esc(location.href.split('#')[0])}${D.updated?' · Updated '+esc(D.updated):''}</p>`}
let cvd=null;
function cvOpen(){if(EDIT)return;if(!cvd){cvd=document.createElement('dialog');cvd.id='cvd';cvd.setAttribute('aria-label','One-page CV');document.body.append(cvd);
    cvd.addEventListener('click',e=>{if(e.target===cvd||e.target.closest('[data-cvx]'))cvd.close();else if(e.target.closest('[data-cvp]'))cvPrint()});
    cvd.addEventListener('close',()=>document.documentElement.classList.remove('cvopen'))}
  cvd.innerHTML=`<div class="cvbar"><p><b>One-page CV</b><span>Choose “Save as PDF” in the print dialog.</span></p><div><button type="button" class="btn p" data-cvp>${ui('doc')}Save as PDF</button><button type="button" class="btn s" data-cvx>Close</button></div></div><article class="cvpage">${cvHTML()}</article>`;
  cvd.showModal();document.documentElement.classList.add('cvopen');cvd.querySelector('[data-cvp]').focus({preventScroll:true})}
function cvPrint(){const t=document.title;document.title=D.name+' - CV';document.documentElement.classList.add('printcv');
  const done=()=>{document.documentElement.classList.remove('printcv');document.title=t;removeEventListener('afterprint',done)};addEventListener('afterprint',done);
  try{print()}catch{}setTimeout(()=>{if(!matchMedia('print').matches)done()},1500)}
document.addEventListener('click',e=>{if(e.target.closest('[data-cv]')){e.preventDefault();cvOpen()}});

// pointer-following glow on cards (fine pointers only)
if(matchMedia('(pointer:fine)').matches&&!rm)document.addEventListener('pointermove',rafE(e=>{const c=e.target.closest?.('.aic,.fail,.hbox,.ser,.pil,.shift');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}),{passive:true});

// smoothness: pause animations in sections that are off screen
const offObs=new IntersectionObserver(es=>es.forEach(e=>{const t=e.target,v=e.isIntersecting;t.classList.toggle('off',!v);if(t.id==='build'){BVIS=v;if(v)buildTick()}
  t.querySelectorAll(':scope svg.blobs').forEach(g=>{try{v?g.unpauseAnimations():g.pauseAnimations()}catch{}})}),{rootMargin:'200px 0px'});
const watchOff=()=>document.querySelectorAll('#main>section,#main>header,#detail>section,#contact').forEach(el=>offObs.observe(el));
watchOff();addEventListener('hashchange',()=>setTimeout(watchOff,80));





// accessibility helpers (round 1)
function a11yPass(){
  document.querySelectorAll('#main>section,#detail>section').forEach(sec=>{const h=sec.querySelector('h2');if(!h)return;if(!h.id)h.id=(sec.id||'s')+'T';const c=h.cloneNode(true);c.querySelectorAll('.hlink').forEach(x=>x.remove());sec.setAttribute('aria-label',c.textContent.replace(/\s+/g,' ').trim());sec.removeAttribute('aria-labelledby')});
  document.querySelectorAll('a[target="_blank"]').forEach(a=>{const r=new Set((a.getAttribute('rel')||'').split(/\s+/).filter(Boolean));r.add('noopener');r.add('noreferrer');a.setAttribute('rel',[...r].join(' '));if(!a.querySelector('.sr.nt'))a.insertAdjacentHTML('beforeend','<span class="sr nt"> (opens in a new tab)</span>')});
}
let LASTOP=null;document.addEventListener('pointerdown',e=>{const b=e.target.closest?.('button,a,[tabindex]');if(b&&!b.closest('dialog'))LASTOP=b},true);
document.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){const b=document.activeElement;if(b&&b!==document.body&&!b.closest('dialog'))LASTOP=b}},true);
document.addEventListener('close',e=>{if(e.target.tagName!=='DIALOG')return;const b=LASTOP;LASTOP=null;if(b&&b.isConnected&&!b.closest('[hidden]'))setTimeout(()=>{try{b.focus({preventScroll:true})}catch{}},30)},true);
{const hs=document.querySelector('#art .svgw>svg');if(hs&&!rm){new IntersectionObserver(es=>es.forEach(e=>{try{e.isIntersecting?hs.unpauseAnimations():hs.pauseAnimations()}catch{}}),{rootMargin:'100px 0px'}).observe(hs)}}

// phones and layout helpers (round 2)
{let ly=scrollY,tk=0;const nv=document.querySelector('nav'),fab=()=>document.querySelector('.qafab');const mq=matchMedia('(max-width:899px)');
 const upd=()=>{tk=0;const y=scrollY,dn=y>ly+6,up=y<ly-6;if(mq.matches&&!document.querySelector('dialog[open]')&&!document.body.classList.contains('edit')){if(dn&&y>240){nv?.classList.add('navhide');fab()?.classList.add('mini')}else if(up||y<120){nv?.classList.remove('navhide');fab()?.classList.remove('mini')}}else{nv?.classList.remove('navhide');fab()?.classList.remove('mini')}if(dn||up)ly=y};
 addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(upd)}},{passive:true});
 document.addEventListener('focusin',e=>{if(e.target.closest?.('nav'))nv?.classList.remove('navhide')})}
function mapHints(){document.querySelectorAll('.mapsc').forEach(m=>{if(m.previousElementSibling?.classList?.contains('swipeh'))return;m.insertAdjacentHTML('beforebegin','<p class="swipeh" aria-hidden="true">Swipe sideways to see the whole map →</p>');m.addEventListener('scroll',()=>m.classList.toggle('scrolled',m.scrollLeft>20),{passive:true})})}

// sharing and search helpers (round 3)
function seoPass(){try{let el=document.getElementById('ldp');if(!el){el=document.createElement('script');el.type='application/ld+json';el.id='ldp';document.head.append(el)}
  el.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Person',name:D.name,jobTitle:plain(D.role||''),email:D.email?'mailto:'+D.email:undefined,address:{'@type':'PostalAddress',addressLocality:'Dhaka',addressCountry:'BD'},alumniOf:{'@type':'CollegeOrUniversity',name:'Military Institute of Science and Technology (MIST)'},sameAs:D.links.map(l=>url(l.u)).filter(Boolean),knowsAbout:D.stack.flatMap(s=>s.i).slice(0,30)}).replace(/</g,'\\u003c')}catch{}}
function vcard(){const L=['BEGIN:VCARD','VERSION:3.0','FN:'+D.name,'N:'+(String(D.name).split(' ').slice(1).join(' '))+';'+String(D.name).split(' ')[0]+';;;','TITLE:'+plain(D.role||''),'EMAIL;TYPE=INTERNET:'+D.email,...D.links.filter(l=>url(l.u)).map(l=>'URL;TYPE='+l.l+':'+url(l.u)),'ADR;TYPE=WORK:;;;Dhaka;;;Bangladesh','NOTE:'+plain(D.chip||''),'END:VCARD'];
  const fn=String(D.name).replace(/\s+/g,'-')+'.vcf',txt=L.join('\r\n');
  if(DLNS){DLNS.save({filename:fn,data:new Blob([txt],{type:'text/vcard'})}).then(()=>toast('Contact card saved. Open it to add Shad to your contacts.')).catch(()=>{});return}
  if(window.claude){copyText(txt,'Contact card copied as text.');return}
  const b=new Blob([txt],{type:'text/vcard'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fn;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast('Contact card saved. Open it to add Shad to your contacts.')}
let DLNS=null;try{window.claude?.use?.('downloads')?.then(n=>{DLNS=n||null}).catch(()=>{})}catch{}
async function copyText(t,msg){try{await navigator.clipboard.writeText(t);toast(msg)}catch{prompt('Copy this:',t)}}
const pageUrl=h=>{try{const u=new URL(location.href);u.hash=h||'';return u.href}catch{return location.href}};
document.addEventListener('click',e=>{const t=e.target.closest?.('[data-vcf],[data-cpmail],[data-share],[data-cplink],.hlink');if(!t)return;
  if(t.matches('[data-vcf]')){e.preventDefault();vcard()}
  else if(t.matches('[data-cpmail]')){e.preventDefault();copyText(D.email,'Email address copied.')}
  else if(t.matches('[data-cplink]')){e.preventDefault();copyText(pageUrl(t.dataset.cplink),'Link copied.')}
  else if(t.matches('.hlink')){e.preventDefault();const id=t.getAttribute('href').slice(1);copyText(pageUrl(id),'Link to this section copied.');history.replaceState(null,'','#'+id)}
  else if(t.matches('[data-share]')){e.preventDefault();const d={title:D.name+' · '+plain(D.role||''),text:plain(D.chip||''),url:pageUrl('')};if(navigator.share)navigator.share(d).catch(()=>{});else copyText(d.url,'Page link copied.')}});
document.addEventListener('visibilitychange',()=>{document.documentElement.classList.toggle('tabhidden',document.hidden);document.querySelectorAll('svg').forEach(g=>{try{if(document.hidden)g.pauseAnimations?.()}catch{}});if(!document.hidden){const hs=document.querySelector('#art .svgw>svg');const r=hs?.getBoundingClientRect();if(hs&&r&&r.bottom>0&&r.top<innerHeight&&!rm)try{hs.unpauseAnimations()}catch{}}});
function headAnchors(){if(EDIT)return;document.querySelectorAll('#main>section[id] h2:first-of-type').forEach(h=>{if(h.querySelector('.hlink'))return;const sec=h.closest('section');h.insertAdjacentHTML('beforeend',`<a class="hlink" href="#${sec.id}" aria-label="Copy link to the ${esc(h.textContent.trim())} section">#</a>`)})}

// polish helpers (round 4)
{const nv=document.querySelector('nav');let tk=0;const f=()=>{tk=0;nv?.classList.toggle('scrolled',scrollY>8)};addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(f)}},{passive:true});f()}

// content, CV and terminal helpers (round 5)
const MON={jan:0,feb:1,mar:2,apr:3,may:4,jun:5,jul:6,aug:7,sep:8,oct:9,nov:10,dec:11};
function durTag(w){const m=String(w||'').toLowerCase().match(/([a-z]{3})\w*\s+(\d{4})\s+to\s+(now|present|([a-z]{3})\w*\s+(\d{4}))/);if(!m||!(m[1] in MON))return '';
  const a=new Date(+m[2],MON[m[1]]),b=m[3]==='now'||m[3]==='present'?new Date():new Date(+m[5],MON[m[4]]??0);let n=(b.getFullYear()-a.getFullYear())*12+b.getMonth()-a.getMonth();if(n<1)n=1;
  const y=Math.floor(n/12),mo=n%12;return `<span class="dur">${[y?y+(y>1?' yrs':' yr'):'',mo?mo+(mo>1?' mos':' mo'):''].filter(Boolean).join(' ')}</span>`}
const lev=(a,b)=>{const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]};
function closeCmd(c){let best='',bd=9;Object.keys(CMDS).forEach(k=>{if(k.length<2)return;const x=lev(c,k);if(x<bd){bd=x;best=k}});return bd<=2?best:''}
CMDS.open=a=>{const q=String(a||'').toLowerCase().trim();if(!q){tline('Usage: open &lt;project name&gt;, for example <span class="k">open verso</span>.','err');return}
  const p=D.projects.find(x=>pid(x)===q)||D.projects.find(x=>plain(x.h).toLowerCase().includes(q));if(!p){tline(`No project matches "${esc(q)}". Type <span class="k">projects</span>.`,'err');return}
  tline(`Opening ${esc(p.h)}…`,'g');setTimeout(()=>{location.hash='#p-'+pid(p)},400)};
CMDS.email=()=>{copyText(D.email,'Email address copied.');tline(`Copied ${esc(D.email)} to your clipboard.`,'g')};
D.links.forEach(l=>{const k=String(l.l).toLowerCase().replace(/[^a-z]/g,'');if(k&&!CMDS[k])CMDS[k]=()=>{if(!url(l.u))return;tline(`Opening ${esc(l.l)} in a new tab…`,'g');window.open(url(l.u),'_blank','noopener,noreferrer')}});
CMDS.uptime=()=>{const a=new Date(2023,9,15),n=new Date();let m=(n.getFullYear()-a.getFullYear())*12+n.getMonth()-a.getMonth();tline(`up ${Math.floor(m/12)} years, ${m%12} months in production engineering (since Oct 2023)`,'g')};
document.addEventListener('keydown',e=>{if(e.target.id!=='tin')return;
  if(e.key==='Tab'&&!e.shiftKey&&e.target.value.trim()){const v=e.target.value.trim().toLowerCase(),m=Object.keys(CMDS).filter(k=>k.startsWith(v)&&k.length>1);if(m.length===1){e.preventDefault();e.target.value=m[0]+' '}else if(m.length>1){e.preventDefault();tline(m.join('  '),'dim')}}
  else if(e.key.toLowerCase()==='l'&&e.ctrlKey){e.preventDefault();CMDS.clear()}});
// keyboard shortcuts: ? help, h hiring, t top, a ask
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||EDIT)return;const t=e.target;if(t.closest?.('input,textarea,select,[contenteditable],dialog'))return;
  const k=e.key;if(k==='?'){e.preventDefault();shortcutsOpen()}else if(k==='h'){e.preventDefault();document.getElementById('hire')?.scrollIntoView({behavior:rm?'auto':'smooth'})}else if(k==='t'){e.preventDefault();scrollTo({top:0,behavior:rm?'auto':'smooth'})}else if(k==='a'){e.preventDefault();qaOpen()}else if(k==='r'){e.preventDefault();recOpen()}else if(k==='q'){e.preventDefault();quickSet(!QUICK)}});
function shortcutsOpen(){let d=document.getElementById('scd');if(!d){d=document.createElement('dialog');d.id='scd';d.setAttribute('aria-labelledby','scdT');
  d.innerHTML=`<div class="qah"><h3 id="scdT">Keyboard shortcuts</h3><button type="button" class="qax" aria-label="Close">×</button></div><dl class="scl">${[['/ or Ctrl K','Search the site'],['A','Ask about Shad'],['H','Jump to the hiring summary'],['T','Back to top'],['R','Recruiter view'],['Q','Quick read'],['?','Show these shortcuts'],['Esc','Close a dialog']].map(([a,b])=>`<div><dt>${a.split(' or ').map(x=>`<kbd>${x}</kbd>`).join(' or ')}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
  document.body.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.qax'))d.close()})}d.showModal()}
function readMins(p){const t=[p.p,p.sum,p.problem,...(p.built||[]),...(p.lessons||[]),...((p.results||[]).map(r=>r.t))].map(x=>plain(typeof x==='string'?x:JSON.stringify(x||''))).join(' ');return Math.max(1,Math.round(t.split(/\s+/).length/200))}

// ===== MAJOR FEATURES (Dec 20) =====
const nrm=x=>String(x||'').toLowerCase();
const projText=p=>nrm([p.h,p.k,p.m,p.p,p.sum,p.problem,...(p.built||[]),...(p.results||[]).map(r=>r.n+' '+r.t),...(p.arch||[]).map(a=>a.n+' '+a.d),...(p.t||[])].map(x=>plain(typeof x==='string'?x:'')).join(' '));
const ALIAS={'ecs':['ecs','fargate'],'fargate':['fargate','ecs'],'aws cdk':['cdk'],'cdk':['cdk'],'github actions':['github actions'],'iam and security':['iam','security'],'ecs / fargate':['ecs','fargate'],'ecs in production':['ecs'],'distributed workers':['worker'],'incident response':['incident','breach']};
const kws=sk=>ALIAS[nrm(sk)]||[nrm(sk)];
const hasWord=(txt,w)=>{w=w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return new RegExp('(^|[^a-z0-9])'+w+'($|[^a-z0-9])').test(txt)};
function evidence(sk){const ks=kws(sk);const P=D.projects.filter(p=>{const tx=projText(p);return ks.some(k=>hasWord(tx,k))});
  const J=D.jobs.filter(j=>{const tx=nrm([j.h,j.o,...(j.li||[])].map(plain).join(' '));return ks.some(k=>hasWord(tx,k))});return {P,J}}

// M3: skills explorer, every stack chip shows where it was used
function skillOpen(sk,el){const {P,J}=evidence(sk);let pn=document.getElementById('skp');if(!pn){pn=document.createElement('div');pn.id='skp';pn.className='skp';pn.setAttribute('role','region');pn.setAttribute('aria-live','polite');$('#stk').after(pn)}
  document.querySelectorAll('#stk .chips span.on').forEach(x=>x.classList.remove('on'));el?.classList.add('on');
  pn.innerHTML=`<div class="skh"><h3>Where I used <b>${esc(sk)}</b></h3><button type="button" class="qax" data-skx aria-label="Close">×</button></div>`+
   (P.length||J.length?`<div class="skg">${P.map(p=>`<a class="skc" href="#p-${esc(pid(p))}"><small>Project</small><b>${esc(p.h)}</b><span>${esc(plain(p.k||''))}</span></a>`).join('')}${J.map(j=>`<a class="skc" href="#work"><small>Role</small><b>${esc(j.h)}</b><span>${esc(j.when)}</span></a>`).join('')}</div>`
   :`<p class="lead" style="font-size:15px">I use this in production in my work. No case study on this page is built around it yet.</p>`);pn.hidden=false;pn.classList.remove('pop');void pn.offsetWidth;pn.classList.add('pop')}
document.addEventListener('click',e=>{if(EDIT)return;const c=e.target.closest?.('#stk .chips span');if(c){skillOpen(c.textContent.trim(),c);return}if(e.target.closest?.('[data-skx]')){const pn=$('#skp');if(pn)pn.hidden=true;document.querySelectorAll('#stk .chips span.on').forEach(x=>x.classList.remove('on'))}});
document.addEventListener('keydown',e=>{const c=e.target.closest?.('#stk .chips span');if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();skillOpen(c.textContent.trim(),c)}});
function skillChipsA11y(){if(EDIT)return;document.querySelectorAll('#stk .chips span').forEach(c=>{c.tabIndex=0;c.setAttribute('role','button');c.setAttribute('aria-label','Where I used '+c.textContent.trim())})}

// M4: project filters by area
const PAREAS=[['All',null],['AWS platforms',/\b(ecs|lambda|eventbridge|sqs|cdk|fargate|step functions|cloudfront|s3|dynamodb)\b/],['Security',/\b(iam|cloudtrail|mfa|security|vulnerab\w*|breach|incident)\b/],['AI and automation',/\b(ai|automation|agents?|bedrock|browser|workflows?|zta)\b/],['CI/CD and observability',/\b(github actions|ansible|docker|grafana|loki|pipeline|release)\b/],['Cost',/\b(cost|budget)\b/]];
let PAREA='All';
let PQ='',PSORT='impact',PVIEW='grid',STAR=new Set();
const LENS=[['DevOps engineer','CI/CD and observability',['github actions','ansible','docker','terraform','grafana','prometheus','ci/cd','loki']],['Cloud architect','AWS platforms',['ecs','lambda','eventbridge','sqs','cdk','fargate','cloudfront','vpc','step functions','s3']],['Security-minded','Security',['iam','cloudtrail','mfa','kms','secrets manager','security groups']],['Team lead',null,['team','lead','engineers']],['AI and automation','AI and automation',['ai','automation','agents','bedrock','workflows']]];
let LENSI=-1;
function pareaBar(){if(EDIT)return '';return `<div class="lens" role="group" aria-label="I'm hiring for"><span class="lensl">I'm hiring for</span>${LENS.map(([n],k)=>`<button type="button" data-lens="${k}" aria-pressed="${k===LENSI}">${esc(n)}</button>`).join('')}</div>
  <div class="ptools"><div class="pfil" role="group" aria-label="Filter projects by area">${PAREAS.map(([n,re])=>{const c=re?D.projects.filter(p=>re.test(projText(p))).length:D.projects.length;return c?`<button type="button" data-pa="${esc(n)}" aria-pressed="${n===PAREA}">${esc(n)} <small>${c}</small></button>`:''}).join('')}</div>
  <div class="pctl"><label class="psrch"><span class="sr">Search projects</span><input id="pq" type="search" placeholder="Search projects, e.g. SQS" value="${esc(PQ)}" autocomplete="off"></label>
  <label class="psort"><span class="sr">Sort projects</span><select id="psort"><option value="impact"${PSORT==='impact'?' selected':''}>Biggest impact first</option><option value="az"${PSORT==='az'?' selected':''}>A to Z</option><option value="stack"${PSORT==='stack'?' selected':''}>Most technologies</option></select></label>
  <div class="pview" role="group" aria-label="Layout"><button type="button" data-pv="grid" aria-pressed="${PVIEW==='grid'}" aria-label="Cards">▦</button><button type="button" data-pv="table" aria-pressed="${PVIEW==='table'}" aria-label="Table">☰</button></div></div></div>
  <div id="ptab"></div><div id="pshort"></div>`}
function pScore(p){return (p.results||[]).length*3+(p.f?5:0)+((p.built||[]).length)}
function pareaApply(){const re=(PAREAS.find(x=>x[0]===PAREA)||[])[1];const cs=[...document.querySelectorAll('#cards>.card')];const q=nrm(PQ).trim();
  const lens=LENSI>=0?LENS[LENSI]:null;
  const rel=p=>lens?lens[2].filter(k=>hasWord(projText(p),k)).length:0;
  const idx=D.projects.map((p,i)=>i);
  const ok=i=>{const p=D.projects[i];return (!re||re.test(projText(p)))&&(!q||projText(p).includes(q))&&(!FITSET||FITSET.has(pid(p)))};
  const ord=[...idx].sort((a,b)=>{const A=D.projects[a],B=D.projects[b];if(lens){const d=rel(B)-rel(A);if(d)return d}if(PSORT==='az')return plain(A.h).localeCompare(plain(B.h));if(PSORT==='stack')return (B.t||[]).length-(A.t||[]).length;return idx.indexOf(a)-idx.indexOf(b)});
  const filtering=!!(re||q||lens||PSORT!=='impact'||FITSET);
  let shown=0;ord.forEach((i,pos)=>{const c=cs[i];if(!c)return;c.style.order=pos;const v=ok(i)&&(filtering||PALL||pos<PSHOW);c.hidden=!v;if(v)shown++;c.classList.toggle('lensfit',!!lens&&rel(D.projects[i])>0);c.querySelector('.star')?.setAttribute('aria-pressed',STAR.has(i))});
  $('#cardsAdd').innerHTML=filtering?'':(D.projects.length>PSHOW?pBtn(D.projects.length):'');
  const tb=$('#ptab');if(tb){tb.hidden=PVIEW!=='table';$('#cards').hidden=PVIEW==='table';if(PVIEW==='table')tb.innerHTML=`<div class="ptw"><table class="ptable"><thead><tr><th scope="col">Project</th><th scope="col">Result</th><th scope="col">Context</th><th scope="col">Stack</th></tr></thead><tbody>${ord.filter(ok).map(i=>{const p=D.projects[i];return `<tr><th scope="row"><a href="#p-${esc(pid(p))}">${esc(p.h)}</a></th><td>${esc(plain(p.k||''))}</td><td>${esc(plain(p.m||''))}</td><td>${esc((p.t||[]).join(', '))}</td></tr>`}).join('')}</tbody></table></div>`}
  const em=$('#pEmpty');if(!shown&&PVIEW==='grid'){if(!em)$('#cards').insertAdjacentHTML('afterend','<p id="pEmpty" class="fitn">No project matches that search. Try another word, or clear the filters.</p>')}else em?.remove();
  document.querySelectorAll('#stk .chips span').forEach(c=>c.classList.toggle('lenshl',!!lens&&lens[2].some(k=>nrm(c.textContent).includes(k))));
  $('#pLive').textContent=filtering?`${shown} projects shown.`:'';shortDraw();requestAnimationFrame(()=>{try{reveal()}catch{}})}
function shortDraw(){const el=$('#pshort');if(!el)return;if(!STAR.size){el.innerHTML='';return}const L=[...STAR].map(i=>D.projects[i]).filter(Boolean);
  el.innerHTML=`<div class="shortl"><b>Your shortlist (${L.length})</b>${L.map(p=>`<a href="#p-${esc(pid(p))}">${esc(p.h)}</a>`).join('')}<button type="button" class="lkb" data-shcp>Copy shortlist</button><button type="button" class="lkb" data-shclr>Clear</button></div>`}
document.addEventListener('click',e=>{const t=e.target.closest?.('[data-pa],[data-lens],[data-pv],.star,[data-shcp],[data-shclr]');if(!t)return;
  FITSET=null;
  if(t.matches('[data-pa]')){PAREA=t.dataset.pa;document.querySelectorAll('[data-pa]').forEach(x=>x.setAttribute('aria-pressed',x===t))}
  else if(t.matches('[data-lens]')){const k=+t.dataset.lens;LENSI=LENSI===k?-1:k;document.querySelectorAll('[data-lens]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.lens===LENSI));const a=LENSI>=0?LENS[LENSI][1]:null;PAREA=a||'All';document.querySelectorAll('[data-pa]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.pa===PAREA));if(LENSI>=0)toast(`Showing my work most relevant to a ${LENS[LENSI][0].toLowerCase()} role.`)}
  else if(t.matches('[data-pv]')){PVIEW=t.dataset.pv;document.querySelectorAll('[data-pv]').forEach(x=>x.setAttribute('aria-pressed',x===t))}
  else if(t.matches('.star')){e.preventDefault();const i=+t.dataset.i;STAR.has(i)?STAR.delete(i):STAR.add(i);if(STAR.has(i))toast('Added to your shortlist.')}
  else if(t.matches('[data-shcp]')){copyText([`Shortlisted work by ${D.name} (${plain(D.role)}):`,...[...STAR].map(i=>D.projects[i]).map(p=>`- ${plain(p.h)}: ${plain(p.k||'')}. ${pageUrl('p-'+pid(p))}`),`Contact: ${D.email}`].join('\n'),'Shortlist copied.');return}
  else if(t.matches('[data-shclr]')){STAR.clear()}
  pareaApply()});
document.addEventListener('input',e=>{if(e.target.id==='pq'){PQ=e.target.value;pareaApply()}});
document.addEventListener('change',e=>{if(e.target.id==='psort'){PSORT=e.target.value;pareaApply()}});

// M1: recruiter view, the whole case on one screen
function recOpen(){let d=document.getElementById('rec');if(!d){d=document.createElement('dialog');d.id='rec';d.setAttribute('aria-labelledby','recT');document.body.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-recx]'))d.close();if(e.target.closest('a[href^="#"]'))d.close()})}
  const H=D.hire,fp=(D.projects.filter(p=>p.f).length?D.projects.filter(p=>p.f):D.projects).slice(0,3);
  d.innerHTML=`<div class="rech"><div class="recid">${D.photo?`<img src="${D.photo}" alt="" width="56" height="56">`:''}<div><p class="reck">Recruiter view</p><h3 id="recT">${esc(D.name)}</h3><p class="recr">${esc(plain(D.role))}</p></div></div><button type="button" class="qax" data-recx aria-label="Close">×</button></div>
  <div class="recg"><div><h4>At a glance</h4><ul class="recl">${D.hero.map(h=>`<li><b>${esc(h.n)}</b> ${esc(h.t)}</li>`).join('')}</ul>
  <h4>Looking for</h4><p>${esc(H.roles.join(' · '))}</p><h4>Location</h4><p>${esc(plain(H.where))}</p>
  <h4>Core skills</h4><div class="pills">${H.skills.map(x=>`<span class="p">${esc(x)}</span>`).join('')}</div></div>
  <div><h4>Top results</h4><ol class="wins">${H.wins.map(w=>`<li>${rich(w)}</li>`).join('')}</ol>
  ${RECENT.length?`<h4>You recently viewed</h4><div class="recp">${RECENT.map(id=>D.projects.find(p=>pid(p)===id)).filter(Boolean).map(p=>`<a href="#p-${esc(pid(p))}"><b>${esc(p.h)}</b></a>`).join('')}</div>`:''}<h4>Proof</h4><div class="recp">${fp.map(p=>`<a href="#p-${esc(pid(p))}"><b>${esc(p.h)}</b><span>${esc(plain(p.k||''))}</span></a>`).join('')}</div></div></div>
  <div class="ctas"><a class="btn p" href="mailto:${esc(D.email)}?subject=${encodeURIComponent('Cloud / DevOps role, from your portfolio')}">Email Shad <span class="ar" aria-hidden="true">→</span></a><button type="button" class="btn s" data-cv>Download CV (PDF)</button><button type="button" class="btn s" data-recsum>Copy summary</button><a class="btn s" href="#fit">Check fit for your role</a><button type="button" class="btn s" data-recpdf>Save this as PDF</button></div>`;
  d.showModal()}
document.addEventListener('click',e=>{if(e.target.closest?.('[data-rec]')){e.preventDefault();recOpen()}if(e.target.closest?.('[data-recsum]'))copyText(summary(),'Summary copied. Paste it anywhere.')});

// M2: job description matcher
const EXTRA_SYN={'amazon web services':'AWS','aws':'AWS','iac':'Terraform','infrastructure as code':'Terraform','ci/cd':'CI/CD','cicd':'CI/CD','continuous integration':'CI/CD','continuous delivery':'CI/CD','containers':'Docker','containerization':'Docker','serverless':'Lambda','monitoring':'Observability','observability':'Observability','prometheus':'Prometheus','grafana':'Grafana','python':'Python','golang':'Go','bash':'Bash','linux':'Linux','incident response':'Incident response','cost optimization':'Cost optimization','finops':'Cost optimization','security':'Security','devsecops':'Security','sso':'IAM','least privilege':'IAM','mentoring':'Team leadership','team lead':'Team leadership','leadership':'Team leadership','automation':'Automation','event-driven':'EventBridge','message queue':'SQS','queues':'SQS','load balancer':'ALB','autoscaling':'Auto Scaling','auto scaling':'Auto Scaling','blue-green':'Blue-green releases','blue/green':'Blue-green releases','gitops':'GitHub Actions','ai':'AI','llm':'AI','generative ai':'AI','agents':'AI'};
const LEARNING=['kubernetes','k8s','eks','helm','cka','argo cd','argocd'];
const NOT_SHOWN=['azure','gcp','google cloud','jenkins','gitlab ci','circleci','pulumi','datadog','new relic','splunk','elk','elasticsearch','kafka','java','c#','.net','openshift','vault','istio','chef','puppet','nomad','oracle','sap','mongodb'];
function fitVocab(){const v=new Map();const add=(k,c)=>{k=nrm(k).trim();if(k.length>=2&&!v.has(k))v.set(k,c)};
  D.stack.forEach(g=>g.i.forEach(x=>{add(x,x);kws(x).forEach(k=>add(k,x))}));D.projects.forEach(p=>(p.t||[]).forEach(x=>add(x,x)));D.hire.skills.forEach(x=>add(x,x));Object.entries(EXTRA_SYN).forEach(([k,c])=>add(k,c));
  ['ansible','docker','terraform','linux','bash'].forEach(x=>add(x,x[0].toUpperCase()+x.slice(1)));return v}
function fitRun(txt){const t=' '+nrm(txt).replace(/\s+/g,' ')+' ';const out=$('#fitOut');if(t.trim().length<20){out.innerHTML='<p class="fitn">Paste a bit more of the job description, at least a few lines.</p>';return}
  const V=fitVocab(),hit=new Map();V.forEach((c,k)=>{if(hasWord(t,k))hit.set(c,(hit.get(c)||0)+1)});
  const learn=LEARNING.filter(k=>hasWord(t,k)),miss=NOT_SHOWN.filter(k=>hasWord(t,k));
  const proven=[...hit.keys()].map(c=>({c,ev:evidence(c)}));const strong=proven.filter(x=>x.ev.P.length||x.ev.J.length),tool=proven.filter(x=>!(x.ev.P.length||x.ev.J.length));
  const total=hit.size+learn.length+miss.length,score=total?Math.round(100*(hit.size+learn.length*.35)/total):0;
  const rank=D.projects.map(p=>({p,n:[...hit.keys()].filter(c=>kws(c).some(k=>hasWord(projText(p),k))).length})).filter(x=>x.n).sort((a,b)=>b.n-a.n).slice(0,3);
  if(!total){out.innerHTML='<p class="fitn">I couldn\u2019t find cloud or DevOps skills in that text. Try pasting the requirements part of the job description.</p>';return}
  out.innerHTML=`<div class="fith"><div class="fitring" style="--v:${score}"><b>${score}%</b><small>match</small></div><div><h3>${score>=75?'Strong fit':score>=50?'Good fit':'Partial fit'} for this role</h3><p class="fitn">Based on ${total} skills the job asks for, checked against the projects and roles on this page.</p></div></div>
   <div class="fitg">${strong.length?`<div class="fitc ok"><h4>Proven in projects (${strong.length})</h4><ul>${strong.map(x=>`<li><b>${esc(x.c)}</b><span>${[...x.ev.P.slice(0,2).map(p=>`<a href="#p-${esc(pid(p))}">${esc(p.h)}</a>`),...(x.ev.P.length?[]:x.ev.J.slice(0,1).map(j=>esc(j.h)))].join(' · ')}</span></li>`).join('')}</ul></div>`:''}
   ${tool.length?`<div class="fitc"><h4>In my toolkit (${tool.length})</h4><div class="pills">${tool.map(x=>`<span class="p">${esc(x.c)}</span>`).join('')}</div></div>`:''}
   ${learn.length?`<div class="fitc lr"><h4>Learning next</h4><p>${esc(learn.join(', '))}: Kubernetes and the CKA are next on my learning path. I run containers in production on ECS and Fargate today.</p></div>`:''}
   ${miss.length?`<div class="fitc no"><h4>Not shown on this page</h4><p>${esc(miss.join(', '))}. Ask me directly about these.</p></div>`:''}</div>
   <details class="fitjd"><summary>Show the job description with matches highlighted</summary><div class="fitjdt">${fitMarks(txt,[...hit.keys()].flatMap(c=>[c,...kws(c)]).concat(learn,miss))}</div></details>
   ${rank.length?`<h4 class="fitk">Most relevant case studies</h4><div class="recp">${rank.map(x=>`<a href="#p-${esc(pid(x.p))}"><b>${esc(x.p.h)}</b><span>${x.n} matching skills</span></a>`).join('')}</div>`:''}
   <div class="ctas"><a class="btn p" href="mailto:${esc(D.email)}?subject=${encodeURIComponent('Cloud / DevOps role, from your portfolio')}">Email Shad about this role <span class="ar" aria-hidden="true">→</span></a><button type="button" class="btn s" data-fitcp>Copy result for my notes</button>${rank.length?`<button type="button" class="btn s" data-fitproj='${esc(JSON.stringify(rank.map(x=>pid(x.p))))}'>Show only matching projects</button>`:''}</div>`;
  out.classList.remove('pop');void out.offsetWidth;out.classList.add('pop')}
document.addEventListener('submit',e=>{if(e.target.id!=='fitF')return;e.preventDefault();fitRun($('#fitIn').value)});

// M6: career journey graphic
function journeyHTML(){const ev=[];const now=new Date(),NOW=now.getFullYear()+now.getMonth()/12;const P=w=>{const m=nrm(w).match(/([a-z]{3})\w*\s+(\d{4})\s+to\s+(now|([a-z]{3})\w*\s+(\d{4}))/);if(m&&m[1] in MON){const a=+m[2]+MON[m[1]]/12;const b=m[3]==='now'?NOW:+m[5]+(MON[m[4]]??0)/12;return [a,b]}const y=nrm(w).match(/(\d{4})\s+to\s+(\d{4})/);return y?[+y[1],+y[2]+.45]:null};
  (D.education||[]).forEach(e=>{const r=P(e.when);if(r)ev.push({h:'BSc, MIST',w:e.when,r,c:'edu'})});D.jobs.forEach(j=>{const r=P(j.when);if(r)ev.push({h:j.h,w:j.when,r,c:j.now?'now':j.side?'side':'past'})});
  if(!ev.length)return '';const y0=Math.floor(Math.min(...ev.map(e=>e.r[0]))),y1=NOW+.45,sp=y1-y0,x=v=>((v-y0)/sp*100).toFixed(2)+'%';
  const nx=D.path.find(p=>p.y==='Next');const ticks=[];for(let y=y0;y<=Math.floor(NOW);y++)ticks.push(y);
  return `<div class="jrny" aria-label="Career timeline from ${y0} to today"><div class="jax">${ticks.map(y=>`<span style="left:${x(y)}">${y}</span>`).join('')}</div>
   ${ev.map((e,k)=>`<div class="jrow"><span class="jl${(e.r[0]-y0)/sp>.5?' jr':''}" style="--l:${x(e.r[0])}"><b>${esc(e.h)}</b> <small>${esc(e.w)}</small></span><div class="jbar ${e.c}" style="left:${x(e.r[0])};width:calc(${x(e.r[1])} - ${x(e.r[0])});--d:${k*120}ms"></div></div>`).join('')}
   ${nx?`<div class="jrow"><span class="jl nxl jr" style="--l:${x(NOW)}"><b>Next: ${esc(String(nx.h).replace(/\s+next$/i,''))}</b></span><div class="jbar nxt" style="left:${x(NOW)};width:calc(100% - ${x(NOW)});--d:${ev.length*120}ms"></div></div>`:''}
   <i class="jnow" style="left:${x(NOW)}"><span>Today</span></i></div>`}

// M5: case study table of contents
function detailTOC(){const d=$('#detail');if(!d||EDIT)return;const hs=[...d.querySelectorAll('.dsec>h2')];const a=d.querySelector('.aside');if(!a||hs.length<3||a.querySelector('.toc'))return;
  hs.forEach((h,k)=>{const sec=h.parentElement;if(!sec.id)sec.id='ds'+k});
  a.insertAdjacentHTML('afterbegin',`<div class="toc" role="navigation" aria-label="On this page"><h3>On this page</h3><ol>${hs.map(h=>`<li><a href="#${h.parentElement.id}" data-toc>${esc(h.textContent.replace(/#\s*$/,'').trim())}</a></li>`).join('')}</ol></div>`);
  const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)a.querySelectorAll('[data-toc]').forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-30% 0px -60% 0px'});hs.forEach(h=>ob.observe(h.parentElement))}
document.addEventListener('click',e=>{const l=e.target.closest?.('[data-toc]');if(!l)return;e.preventDefault();document.getElementById(l.getAttribute('href').slice(1))?.scrollIntoView({behavior:rm?'auto':'smooth',block:'start'})});

// ===== MAJOR 7-20: recruiter tools =====
function iqHTML(){const L=[];D.projects.forEach(p=>{const r=(p.results||[])[0];if(!plain(p.k)||/design$/i.test(plain(p.k)))return;L.push({q:`How did you get to "${plain(p.k)}" on ${plain(p.h)}?`,p})});
  (D.fails||[]).slice(0,3).forEach(f=>L.push({q:`What did "${plain(f.h)}" teach you?`,f}));
  return L.slice(0,9).map(x=>`<li><span>${esc(x.q)}</span>${x.p?`<a href="#p-${esc(pid(x.p))}">See the case study →</a>`:x.f&&url(x.f.u)?`<a href="${url(x.f.u)}" target="_blank" rel="noopener">Read the story ↗</a>`:`<a href="#lessons">See the lesson →</a>`}</li>`).join('')}
function faqHTML(){const H=D.hire,lead=D.jobs.find(j=>/lead/i.test(j.h));const Q=[
  ['Where is he based, and will he relocate?',plain(H.where)],
  ['Which roles is he looking for?',H.roles.join(', ')+'.'],
  ['What is his strongest area?','Production AWS platforms: '+D.projects.filter(p=>p.f).slice(0,3).map(p=>plain(p.h)).join(', ')+'.'],
  ['Has he led a team?',plain((lead?.li||[]).join(' '))||plain(D.intro)],
  ['Does he know Kubernetes?','Not yet in production. Kubernetes and the CKA are next on his learning path. He runs containers in production on ECS and Fargate today.'],
  ['What is his education?',(D.education||[]).map(e=>`${plain(e.h)}, ${plain(e.o)} (${plain(e.when)})`).join('. ')+'.'],
  ['How does he use AI at work?','Mostly with Claude Code. His playbook: '+(D.aiTech||[]).map(x=>plain(x.h)).join('; ')+'.'],
  ['How do I reach him?',`Email ${D.email}, or use the buttons in the contact section.`]];
  return Q.map(([q,a],k)=>`<details class="fqi"${k===0?' open':''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
const FITS=[['DevOps Engineer','We are hiring a DevOps Engineer to own CI/CD with GitHub Actions, infrastructure as code with Terraform, Docker containers on AWS ECS, monitoring with Prometheus and Grafana, and Python automation. Experience with Kubernetes is a plus.'],
 ['Cloud Architect','Cloud Architect to design secure, scalable AWS architectures: VPC, IAM, ECS Fargate, Lambda, SQS, EventBridge, S3, CloudFront and RDS. Infrastructure as code with Terraform or AWS CDK. Cost optimization, security reviews and mentoring engineers.'],
 ['Site Reliability Engineer','SRE to improve reliability of production systems: observability with Prometheus, Grafana and Loki, incident response, on-call, autoscaling, SLOs, CI/CD and automation in Python or Go. Kubernetes and Helm experience preferred.']];
function fitSampHTML(){return `<span class="fitn">Or try a sample:</span>${FITS.map(([n],k)=>`<button type="button" class="lkb" data-fs="${k}">${esc(n)}</button>`).join('')}`}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-fs]');if(b){const t=FITS[+b.dataset.fs][1];$('#fitIn').value=t;fitRun(t);return}
  if(e.target.closest?.('[data-fitcp]')){const o=$('#fitOut');copyText(`Fit check for ${D.name}\n`+o.innerText.replace(/\n{2,}/g,'\n').replace(/Email Shad about this role.*$/s,'').trim()+`\nPortfolio: ${pageUrl('')}`,'Fit result copied for your notes.')}});
// email builder
function mailHTML(){return `<form class="mailb" id="mailB" autocomplete="off"><h3>Write to ${esc(String(D.name).split(' ')[0])}</h3><div class="mbg"><label><span>Your company</span><input id="mbC" type="text" maxlength="80"></label><label><span>Role title</span><input id="mbR" type="text" maxlength="80" placeholder="e.g. Senior DevOps Engineer"></label><label><span>Location or remote</span><input id="mbL" type="text" maxlength="60" placeholder="e.g. Riyadh, on site"></label><label><span>Job link (optional)</span><input id="mbU" type="url" maxlength="300" placeholder="https://"></label></div><button type="submit" class="btn p">Open the email <span class="ar" aria-hidden="true">→</span></button><span class="fitn">Opens your own email app with the details filled in.</span></form>`}
document.addEventListener('submit',e=>{if(e.target.id!=='mailB')return;e.preventDefault();const v=id=>($('#'+id)?.value||'').trim();const c=v('mbC'),r=v('mbR'),l=v('mbL'),u=v('mbU');
  const sub=`${r||'Cloud / DevOps role'}${c?' at '+c:''}`;const body=[`Hi ${String(D.name).split(' ')[0]},`,'',`I found your portfolio and would like to talk about ${r?'the '+r+' role':'a role'}${c?' at '+c:''}${l?' ('+l+')':''}.`,u?`Job details: ${u}`:'','','Are you available for a call this week?','',''].filter((x,k,a)=>x!==''||a[k-1]!=='').join('\n');
  location.href=`mailto:${D.email}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`});
// time zones
function tzHTML(){return `<div class="tzw"><h3>Working hours overlap</h3><div class="tzg" id="tzg"></div><p class="fitn">Dhaka is 3 hours ahead of Riyadh and 2 ahead of Dubai, so a normal Gulf working day overlaps most of his.</p></div>`}
function tzTick(){const g=$('#tzg');if(!g)return;const Z=[['Dhaka','Asia/Dhaka'],['Riyadh','Asia/Riyadh'],['Dubai','Asia/Dubai'],['London','Europe/London']];
  g.innerHTML=Z.map(([n,z])=>{let t='';try{t=new Intl.DateTimeFormat('en-GB',{timeZone:z,hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date())}catch{}const h=+t.slice(0,2);return `<div class="tz${h>=9&&h<18?' on':''}"><small>${n}</small><b>${t}</b><span>${h>=9&&h<18?'working hours':'off hours'}</span></div>`}).join('')}
setInterval(()=>{if(!document.hidden)tzTick()},30000);
// Arabic summary
function arHTML(){return `<details class="arw"><summary>ملخص بالعربية <span class="fitn">(Summary in Arabic)</span></summary><div dir="rtl" lang="ar" class="arb"><p><b>شاد رضا</b>: مهندس برمجيات (مهندس معماري سحابي) وقائد فريق.</p><p>أصمم وأؤتمت وأشغّل منصات AWS في بيئات الإنتاج، وأقود المهندسين الذين يبنون عليها. أدير من 11 إلى 13 حسابًا على AWS، وأقود فريقًا من 6 مهندسين.</p><p>أبرز النتائج: خفض تكلفة مشروع بنسبة 92%، ورفع نجاح المهام من 32% إلى 100% بالانتقال من Lambda إلى ECS، وخفض وقت النشر بنسبة 70%، واحتواء اختراق لحساب AWS خلال يومين.</p><p>مقيم في دكا، ومستعد للانتقال إلى المملكة العربية السعودية ودول الخليج، أو العمل عن بُعد.</p><p>الأدوار المطلوبة: مهندس DevOps، مهندس سحابي، مهندس منصات، مهندس موثوقية المواقع، مهندس معماري سحابي.</p></div></details>`}
// glossary
const GLOSS={'ECS':'Amazon ECS runs and scales containers on AWS.','Fargate':'AWS Fargate runs containers without managing servers.','Lambda':'AWS Lambda runs code on demand, with no servers to manage.','SQS':'Amazon SQS is a message queue that buffers work between systems.','EventBridge':'Amazon EventBridge routes events and runs scheduled jobs.','Terraform':'Terraform describes cloud infrastructure as code, so it can be reviewed and repeated.','CDK':'AWS CDK defines cloud infrastructure in a programming language.','IAM':'AWS IAM controls who and what can access each resource.','CloudTrail':'AWS CloudTrail records every API call made in an account, for audits.','CloudFront':'Amazon CloudFront is a content delivery network for fast global delivery.','MFA':'Multi-factor authentication: a second check beyond a password.','Ansible':'Ansible automates server setup and deployments.','Grafana':'Grafana shows metrics and logs on dashboards.','Prometheus':'Prometheus collects metrics and raises alerts.','Loki':'Grafana Loki stores and searches logs.','CI/CD':'Continuous integration and delivery: tested, automatic releases.','Blue-green':'A release method that switches traffic between two copies, so it can roll back instantly.','noVNC':'noVNC shows a remote computer screen in a web browser.','Step Functions':'AWS Step Functions chains steps of a workflow with retries.','Bedrock':'Amazon Bedrock gives access to AI models on AWS.'};
function glossPass(){if(EDIT)return;const keys=Object.keys(GLOSS).sort((a,b)=>b.length-a.length);const re=new RegExp('\\b('+keys.map(k=>k.replace(/[.*+?^${}()|[\]\\/]/g,'\\$&')).join('|')+')\\b');
  document.querySelectorAll('#cards .card>p:not(.k):not(.meta), .dsec p, .dsec li, .fail p, .job li').forEach(el=>{if(el.dataset.gl)return;el.dataset.gl=1;const used=new Set();const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const ns=[];while(w.nextNode())ns.push(w.currentNode);
    ns.forEach(n=>{if(n.parentElement.closest('a,button,.gl'))return;const m=n.nodeValue.match(re);if(!m||used.has(m[1]))return;used.add(m[1]);const sp=document.createElement('span');sp.className='gl';sp.tabIndex=0;sp.textContent=m[1];sp.dataset.g=GLOSS[m[1]];sp.setAttribute('aria-label',m[1]+': '+GLOSS[m[1]]);const r=n.splitText(m.index);r.nodeValue=r.nodeValue.slice(m[1].length);n.parentNode.insertBefore(sp,r)})})}
// quick read
let QUICK=false;function quickSet(v){QUICK=v;document.documentElement.classList.toggle('quick',v);document.querySelectorAll('[data-quick]').forEach(b=>{b.setAttribute('aria-pressed',v);b.textContent=v?'Full read':'Quick read'});toast(v?'Quick read: results and headlines only.':'Full read: all details back.')}
document.addEventListener('click',e=>{if(e.target.closest?.('[data-quick]'))quickSet(!QUICK)});
// section mini-map
document.addEventListener('click',e=>{if(e.target.closest?.('[data-mmtop]'))scrollTo({top:0,behavior:rm?'auto':'smooth'})});
function miniMap(){if(document.getElementById('mmap'))return;const m=document.createElement('div');m.id='mmap';m.setAttribute('role','navigation');m.setAttribute('aria-label','Page sections');
  const S=[...document.querySelectorAll('#main>section[id],#main>header[id]')].filter(x=>x.id!=='build'||true);
  const MMI={top:'<path d="M4 11l8-7 8 7"/><path d="M6 10v9h12v-9"/>',projects:'<rect x="3" y="4" width="8" height="7" rx="1.5"/><rect x="13" y="4" width="8" height="7" rx="1.5"/><rect x="3" y="13" width="8" height="7" rx="1.5"/><rect x="13" y="13" width="8" height="7" rx="1.5"/>',arch:'<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',impact:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',data:'<circle cx="12" cy="12" r="8"/><path d="M12 4v8l6 4"/>',hire:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>',fit:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',faq:'<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/>',approach:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z"/>',ai:'<path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M19 16l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',build:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M12 15h5"/>',work:'<path d="M12 3v18"/><circle cx="12" cy="7" r="2.5"/><circle cx="12" cy="17" r="2.5"/>',certsec:'<circle cx="12" cy="9" r="5"/><path d="M9 13.5L7.5 21l4.5-2.5 4.5 2.5-1.5-7.5"/>',lessons:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',stack:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',vision:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',teaching:'<path d="M3 7l9-4 9 4-9 4z"/><path d="M7 9v5c0 1.5 2.5 3 5 3s5-1.5 5-3V9"/>'};
  m.innerHTML=S.map(x=>{const h=x.querySelector('h1,h2');const t=x.id==='top'?'Top':(h?h.textContent.replace(/#\s*$/,'').trim():x.id);const ic=MMI[x.id]||'<circle cx="12" cy="12" r="3"/>';return `<a href="#${x.id}" data-mm="${x.id}" aria-label="${esc(t)}"><svg viewBox="0 0 24 24" aria-hidden="true">${ic}</svg><span>${esc(t.slice(0,32))}</span></a>`}).join('')+'<i class="mmsep" aria-hidden="true"></i><button type="button" class="mmtop" data-mmtop aria-label="Back to top"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg><span>Back to top</span></button>';document.body.append(m);
  const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)m.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.dataset.mm===e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});S.forEach(x=>ob.observe(x))}
function recruiterExtras(){if(EDIT)return;const iq=$('#iq');if(iq)iq.innerHTML=iqHTML();const fq=$('#fq');if(fq)fq.innerHTML=faqHTML();const fs=$('#fitSamp');if(fs)fs.innerHTML=fitSampHTML();
  const hw=$('#hireW');if(hw&&!hw.querySelector('.hext')){hw.insertAdjacentHTML('beforeend',`<div class="hext">${tzHTML()}${arHTML()}<div class="qrw"><button type="button" class="btn s" data-quick aria-pressed="${QUICK}">${QUICK?'Full read':'Quick read'}</button><span class="fitn">Quick read hides long text and keeps results and headlines.</span></div></div>`);tzTick()}
  const cw=$('#contactW');if(cw&&!cw.querySelector('.mailb'))cw.querySelector('.links')?.insertAdjacentHTML('afterend',mailHTML());
  glossPass();miniMap()}

// ===== MAJOR 22-40: case studies and storytelling =====
const firstSent=t=>{t=plain(t||'');const m=t.match(/^.*?[.!?](\s|$)/);return (m?m[0]:t).trim()};
function caseEnhance(){if(EDIT)return;const i=cur();if(i<0)return;const p=D.projects[i],d=$('#detail');if(!d||d.dataset.enh===String(i))return;d.dataset.enh=String(i);
  // 22 key numbers strip + 35 problem/action/result
  const dh=d.querySelector('.dh .wrap');const R=(p.results||[]).filter(r=>r.n&&String(r.n).length<=14).slice(0,4);
  if(dh&&R.length)dh.insertAdjacentHTML('beforeend',`<div class="knum">${R.map(r=>`<div><b>${esc(r.n)}</b><span>${esc(plain(r.t))}</span></div>`).join('')}</div>`);
  if(dh&&p.problem&&(p.built||[]).length)dh.insertAdjacentHTML('beforeend',`<ol class="par"><li><small>Problem</small><p>${esc(firstSent(p.problem))}</p></li><li><small>What I did</small><p>${esc(firstSent(p.built[0]))}</p></li><li><small>Result</small><p>${esc(R[0]?plain(R[0].n+' '+R[0].t):plain(p.k))}</p></li></ol>`);
  // 26 31 30 38 actions
  const top=d.querySelector('.dtop');if(top)top.insertAdjacentHTML('beforeend',`<div class="cacts"><button type="button" class="lkb" data-caseask>Ask about this project</button><button type="button" class="lkb" data-casecp>Copy summary</button><a class="lkb" target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl('p-'+pid(p)))}">Share on LinkedIn</a><button type="button" class="lkb" data-casepdf>Save as PDF</button></div>`);
  // 24 related
  const rel=D.projects.map((q,k)=>({q,k,n:(q.t||[]).filter(t=>(p.t||[]).map(nrm).includes(nrm(t))).length+(PAREAS.slice(1).filter(([,re])=>re.test(projText(q))&&re.test(projText(p))).length)})).filter(x=>x.k!==i&&x.n>0).sort((a,b)=>b.n-a.n).slice(0,3);
  const pn=d.querySelector('.pn');if(pn&&rel.length)pn.insertAdjacentHTML('beforebegin',`<div class="wrap relp"><h2>Related work</h2><div class="recp rel3">${rel.map(x=>`<a href="#p-${esc(pid(x.q))}"><b>${esc(x.q.h)}</b><span>${esc(plain(x.q.k||''))}</span></a>`).join('')}</div></div>`);
  // 25 stack chips popover
  d.querySelectorAll('.aside .tags span').forEach(t=>{t.tabIndex=0;t.setAttribute('role','button');t.setAttribute('aria-label','Other projects using '+t.textContent)});
  // 39 zoom maps/diagrams
  d.querySelectorAll('.dg,.map').forEach(g=>{if(g.parentElement.querySelector('.zoomb'))return;g.insertAdjacentHTML('beforebegin','<button type="button" class="lkb zoomb" data-zoom>Full screen</button>')});
  // 36 recently viewed
  try{RECENT=[pid(p),...RECENT.filter(x=>x!==pid(p))].slice(0,5)}catch{}
  // 23 reading bar
  if(!$('#rbar')){const b=document.createElement('div');b.id='rbar';document.body.append(b)}
  // 29 auto trace
  const dg=d.querySelector('.dgall');if(dg&&!rm){const ob=new IntersectionObserver(es=>{if(es[0].isIntersecting){ob.disconnect();setTimeout(()=>{if(d.contains(dg))dg.click()},500)}},{threshold:.5});ob.observe(d.querySelector('.dg')||dg)}}
let RECENT=[];
{let tk=0;addEventListener('scroll',()=>{if(tk)return;tk=1;requestAnimationFrame(()=>{tk=0;const b=$('#rbar');if(!b)return;if(!document.body.classList.contains('detail')){b.style.transform='scaleX(0)';return}const h=document.documentElement;b.style.transform=`scaleX(${Math.min(1,h.scrollTop/((h.scrollHeight-h.clientHeight)||1))})`})},{passive:true})}
document.addEventListener('click',e=>{const t=e.target.closest?.('[data-caseask],[data-casecp],[data-casepdf],[data-zoom],#detail .aside .tags span,[data-ql],[data-cmp],[data-cmpgo],[data-cmpx]');if(!t)return;const i=cur(),p=D.projects[i];
  if(t.matches('[data-caseask]')){qaOpen();setTimeout(()=>{const q=$('#qaIn');if(q){q.value=`Tell me about ${plain(p.h)}`;q.focus()}},80)}
  else if(t.matches('[data-casecp]')){copyText([`${plain(p.h)} (${plain(p.k||'')})`,p.problem?'Problem: '+plain(p.problem):'',(p.built||[]).length?'What I did:\n'+p.built.map(x=>'- '+plain(x)).join('\n'):'',(p.results||[]).length?'Results:\n'+p.results.map(r=>`- ${plain(r.n)} ${plain(r.t)}`).join('\n'):'',`Stack: ${(p.t||[]).join(', ')}`,pageUrl('p-'+pid(p))].filter(Boolean).join('\n\n'),'Case study summary copied.')}
  else if(t.matches('[data-casepdf]')){const o=document.title;document.documentElement.classList.add('printcase');const done=()=>{document.documentElement.classList.remove('printcase');document.title=o;removeEventListener('afterprint',done)};addEventListener('afterprint',done);try{print()}catch{}setTimeout(()=>{if(!matchMedia('print').matches)done()},1500)}
  else if(t.matches('[data-zoom]')){const g=t.nextElementSibling;if(!g)return;let z=$('#zoomd');if(!z){z=document.createElement('dialog');z.id='zoomd';z.setAttribute('aria-label','Diagram, full screen');document.body.append(z);z.addEventListener('click',e=>{if(e.target===z||e.target.closest('[data-zx]'))z.close()});z.addEventListener('close',()=>{const ph=$('#zoomph');if(ph&&z.__g){ph.replaceWith(z.__g);z.__g=null}})}
    const ph=document.createElement('div');ph.id='zoomph';g.replaceWith(ph);z.__g=g;z.innerHTML='<div class="qah"><h3>Diagram</h3><button type="button" class="qax" data-zx aria-label="Close">×</button></div><div class="zbody"></div>';z.querySelector('.zbody').append(g);z.showModal()}
  else if(t.matches('#detail .aside .tags span')){const tech=t.textContent.trim(),{P}=evidence(tech);const o=P.filter(x=>x!==p);let pop=t.parentElement.nextElementSibling;if(!pop||!pop.classList.contains('tpop')){pop=document.createElement('div');pop.className='tpop';t.parentElement.after(pop)}
    pop.innerHTML=o.length?`<small>Also used ${esc(tech)} in</small>${o.map(x=>`<a href="#p-${esc(pid(x))}">${esc(x.h)}</a>`).join('')}`:`<small>${esc(tech)} is used only in this project here.</small>`}
  else if(t.matches('[data-ql]')){e.preventDefault();qlOpen(+t.dataset.ql)}
  else if(t.matches('[data-cmp]')){e.preventDefault();const k=+t.dataset.cmp;if(CMP.has(k))CMP.delete(k);else if(CMP.size<2){CMP.add(k);toast(CMP.size===1?'Added. Pick one more project to compare.':'Ready. Tap Compare in the bar below.')}else toast('You can compare two projects at a time.');cmpBar()}
  else if(t.matches('[data-cmpgo]')){cmpOpen()}else if(t.matches('[data-cmpx]')){CMP.clear();cmpBar()}});
document.addEventListener('keydown',e=>{const t=e.target.closest?.('#detail .aside .tags span');if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();t.click()}});
// 27 keyboard prev/next, 28 swipe
document.addEventListener('keydown',e=>{if(!document.body.classList.contains('detail')||e.ctrlKey||e.metaKey||e.altKey)return;if(e.target.closest?.('input,textarea,select,dialog,[contenteditable]'))return;const a=e.key==='ArrowRight'?'.pn a:last-child':e.key==='ArrowLeft'?'.pn a:first-child':null;if(a){const l=document.querySelector('#detail '+a);if(l){e.preventDefault();location.hash=l.getAttribute('href')}}});
{let sx=0,sy=0,st=0;document.addEventListener('touchstart',e=>{if(!document.body.classList.contains('detail'))return;const t=e.touches[0];sx=t.clientX;sy=t.clientY;st=Date.now()},{passive:true});
 document.addEventListener('touchend',e=>{if(!document.body.classList.contains('detail')||!st)return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;const ok=Math.abs(dx)>90&&Math.abs(dy)<40&&Date.now()-st<500&&!e.target.closest('.mapsc,.ptw,.dg,pre,.knum');st=0;if(!ok)return;const l=document.querySelector(dx<0?'#detail .pn a:last-child':'#detail .pn a:first-child');if(l)location.hash=l.getAttribute('href')},{passive:true})}
// 32 quick look
function qlOpen(i){const p=D.projects[i];if(!p)return;let d=$('#qld');if(!d){d=document.createElement('dialog');d.id='qld';d.setAttribute('aria-labelledby','qlT');document.body.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-qlx]')||e.target.closest('a[href^="#"]'))d.close()})}
  d.innerHTML=`<div class="qah"><div><p class="reck">${esc(plain(p.m||''))}</p><h3 id="qlT">${esc(p.h)}</h3></div><button type="button" class="qax" data-qlx aria-label="Close">×</button></div><p class="qlk">${esc(plain(p.k||''))}</p><p>${esc(plain(p.sum||p.p||''))}</p>${(p.results||[]).length?`<div class="knum">${p.results.slice(0,4).map(r=>`<div><b>${esc(r.n)}</b><span>${esc(plain(r.t))}</span></div>`).join('')}</div>`:''}<div class="tags">${(p.t||[]).map(t=>`<span>${esc(t)}</span>`).join('')}</div><div class="ctas"><a class="btn p" href="#p-${esc(pid(p))}">Open the full case study <span class="ar" aria-hidden="true">→</span></a></div>`;d.showModal()}
// 37 compare
const CMP=new Set();
function cmpBar(){document.querySelectorAll('[data-cmp]').forEach(b=>{const on=CMP.has(+b.dataset.cmp);b.setAttribute('aria-pressed',on);b.textContent=on?'Comparing ✓':'Compare'});let b=$('#cmpb');if(!CMP.size){b?.remove();return}if(!b){b=document.createElement('div');b.id='cmpb';b.setAttribute('role','region');b.setAttribute('aria-label','Compare projects');document.body.append(b)}
  b.innerHTML=`<span>${[...CMP].map(i=>esc(D.projects[i].h)).join(' <i>vs</i> ')}</span>${CMP.size===2?'<button type="button" class="btn p" data-cmpgo>Compare</button>':'<span class="fitn">Pick one more project</span>'}<button type="button" class="qax" data-cmpx aria-label="Clear comparison">×</button>`}
function cmpOpen(){const [a,b]=[...CMP].map(i=>D.projects[i]);if(!b)return;let d=$('#cmpd');if(!d){d=document.createElement('dialog');d.id='cmpd';d.setAttribute('aria-label','Project comparison');document.body.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-cdx]')||e.target.closest('a[href^="#"]'))d.close()})}
  const row=(l,f)=>`<tr><th scope="row">${l}</th><td>${f(a)}</td><td>${f(b)}</td></tr>`;
  d.innerHTML=`<div class="qah"><h3>Side by side</h3><button type="button" class="qax" data-cdx aria-label="Close">×</button></div><div class="ptw"><table class="ptable cmpt"><thead><tr><th></th><th scope="col"><a href="#p-${esc(pid(a))}">${esc(a.h)}</a></th><th scope="col"><a href="#p-${esc(pid(b))}">${esc(b.h)}</a></th></tr></thead><tbody>
  ${row('Headline',x=>esc(plain(x.k||'')))}${row('Context',x=>esc(plain(x.m||'')))}${row('My role',x=>esc(plain(x.role||'')))}${row('When',x=>esc(plain(x.when||'')))}${row('Results',x=>(x.results||[]).map(r=>`<div><b>${esc(r.n)}</b> ${esc(plain(r.t))}</div>`).join('')||'<span class="fitn">See case study</span>')}${row('Stack',x=>esc((x.t||[]).join(', ')))}${row('Problem',x=>esc(firstSent(x.problem||x.p)))}</tbody></table></div>`;d.showModal()}
// 40 arrow keys move between project cards
document.addEventListener('keydown',e=>{const c=e.target.closest?.('#cards>.card .more');if(!c||!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key))return;const L=[...document.querySelectorAll('#cards>.card:not([hidden]) .more')].sort((x,y)=>(+x.closest('.card').style.order||0)-(+y.closest('.card').style.order||0));const k=L.indexOf(c);const n=L[k+(e.key==='ArrowRight'||e.key==='ArrowDown'?1:-1)];if(n){e.preventDefault();n.focus()}});
function cardExtras(){if(EDIT)return;document.querySelectorAll('#cards>.card').forEach((c,i)=>{if(c.querySelector('.cbadges'))return;const p=D.projects[i];const R=(p.results||[]).filter(r=>String(r.n).length<=12).slice(0,2);
  const h=c.querySelector('h3');if(h&&R.length)h.insertAdjacentHTML('beforebegin',`<div class="cbadges">${R.map(r=>`<span><b>${esc(r.n)}</b> ${esc(plain(r.t).split(' ').slice(0,4).join(' '))}</span>`).join('')}</div>`);
  const m=c.querySelector('.more');if(m)m.insertAdjacentHTML('afterend',`<span class="cacts2"><button type="button" class="lkb" data-ql="${i}">Quick look</button><button type="button" class="lkb" data-cmp="${i}" aria-pressed="${CMP.has(i)}">Compare</button></span>`);
  if(i===0)c.classList.add('spot')});
  const rv=$('#recentW');}

// ===== MAJOR 41-60: data visuals =====
const XY=(cx,cy,r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];
function allSkills(){const m=new Map();D.stack.forEach(g=>g.i.forEach(x=>{if(!m.has(x))m.set(x,{s:x,g:g.g||g.h})}));return [...m.values()]}
const NOT_WORK=new Set(['sns']);
function radarSVG(){const S=allSkills().map(x=>({...x,n:evidence(x.s).P.length}));const prod=S.filter(x=>x.n>0).sort((a,b)=>b.n-a.n).slice(0,14),tool=S.filter(x=>x.n===0&&!NOT_WORK.has(nrm(x.s))),learn=(D.certs||[]).map(c=>({s:c}));
  const short=t=>{t=String(t).replace(/\s*\(.*?\)\s*/g,' ').trim();return t.length>26?t.slice(0,25)+'…':t};
  const ring=(L,r,cls,off)=>L.map((x,k)=>{const a=-Math.PI/2+off+(k+.5)*(2*Math.PI/L.length);const rr=r+(k%2?8:-8)*(cls==='rn'?0:1);const [x1,y1]=XY(300,300,rr,a);return `<g class="rd ${cls}" tabindex="0" role="button" data-skill="${esc(x.s)}" data-rk="${esc(nrm(x.s))}" aria-label="${esc(x.s)}"><circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="${cls==='rp'?6+Math.min(x.n,4):cls==='rn'?8:5}"/></g>`}).join('');
  const col=(h,L,cls,note)=>`<div class="rleg ${cls}"><h4><i></i>${h} <small>${L.length}</small></h4><p class="fitn">${note}</p><div class="rchips">${L.map(x=>`<button type="button" class="rchip" data-skill="${esc(x.s)}" data-rk="${esc(nrm(x.s))}">${esc(short(x.s))}${x.n?`<small>${x.n}</small>`:''}</button>`).join('')}</div></div>`;
  return `<div class="radw"><svg viewBox="0 0 600 600" class="radar" role="img" aria-label="Tech radar: ${prod.length} technologies proven in case studies, ${tool.length} proven in my work, ${learn.length} learning next"><circle cx="300" cy="300" r="280" class="rr3"/><circle cx="300" cy="300" r="190" class="rr2"/><circle cx="300" cy="300" r="100" class="rr1"/><text x="300" y="300" class="rl rlc">Case studies</text><text x="300" y="132" class="rl">My work</text><text x="300" y="44" class="rl">Learning next</text>${ring(prod,62,'rp',0)}${ring(tool,148,'rt',.13)}${ring(learn,236,'rn',.6)}</svg>
   <div class="rlegs">${col('Proven in case studies',prod,'rp','Shown in the case studies on this page. The number shows how many.')}${col('Proven in my work',tool,'rt','Used in production in my work, outside these case studies.')}${col('Learning next',learn,'rn','My next certifications.')}</div></div>`}

function heatHTML(){const S=D.hire.skills,P=D.projects;const has=(p,s)=>kws(s).some(k=>hasWord(projText(p),k));
  return `<div class="ptw"><table class="heat"><thead><tr><th scope="col">Skill</th>${P.map((p,k)=>`<th scope="col" title="${esc(p.h)}"><a href="#p-${esc(pid(p))}"><span>${esc(plain(p.h).split(/[:(]/)[0].slice(0,22))}</span></a></th>`).join('')}<th scope="col">Total</th></tr></thead><tbody>${S.map(s=>{const row=P.map(p=>has(p,s));return `<tr><th scope="row"><button type="button" class="hs" data-skill="${esc(s)}">${esc(s)}</button></th>${row.map((h,k)=>`<td>${h?`<a class="hc" href="#p-${esc(pid(P[k]))}" aria-label="${esc(s)} used in ${esc(P[k].h)}"></a>`:'<span class="hn"></span>'}</td>`).join('')}<td class="ht">${row.filter(Boolean).length}</td></tr>`}).join('')}</tbody></table></div>`}
const RCAT=[['Speed',/(min|faster|time|d\b|days|mo\b|→ \d+ ?(min|d))/i],['Cost',/(cost|budget|%\s*less|less)/i],['Reliability',/(success|stagnation|rebuild|healthy|0\b)/i],['Scale',/(\+|a day|teams|machines|languages|accounts)/i]];
function rcat(r){const t=r.n+' '+r.t;for(const [n,re] of RCAT)if(re.test(t))return n;return 'Other'}
let RFIL='All';
function resultsHTML(){const L=[];D.projects.forEach(p=>(p.results||[]).forEach(r=>{if(String(r.n).trim()&&String(r.n).length<=16)L.push({p,r,c:rcat(r)})}));const cats=['All',...new Set(L.map(x=>x.c))];
  return `<div class="rfil" role="group" aria-label="Filter results">${cats.map(c=>`<button type="button" data-rf="${esc(c)}" aria-pressed="${c===RFIL}">${esc(c)} <small>${c==='All'?L.length:L.filter(x=>x.c===c).length}</small></button>`).join('')}</div>
   <div class="rgrid">${L.filter(x=>RFIL==='All'||x.c===RFIL).map(x=>`<a class="rtile" href="#p-${esc(pid(x.p))}"><small>${esc(x.c)}</small><b>${esc(x.r.n)}</b><span>${esc(plain(x.r.t))}</span><em>${esc(plain(x.p.h))}</em></a>`).join('')}</div>`}
const AWS_SVC=['ECS','Fargate','Lambda','EventBridge','SQS','SNS','S3','CloudFront','RDS','DynamoDB','IAM','CloudTrail','CloudWatch','KMS','Secrets Manager','VPC','ALB','Auto Scaling','Route 53','API Gateway','Step Functions','Bedrock','Transcribe','Translate','Polly','ECR','EC2','EFS','CodePipeline','CDK'];
function awsHTML(){const own=new Set(D.stack.flatMap(g=>g.i).map(nrm));return `<div class="awsg">${AWS_SVC.map(sv=>{const n=evidence(sv).P.length,inS=own.has(nrm(sv))||n>0;return `<button type="button" class="aws${n?' on':inS?' kit':''}" data-skill="${esc(sv)}" style="--n:${Math.min(n,5)}"><b>${esc(sv)}</b><small>${n?n+(n>1?' projects':' project'):inS?(NOT_WORK.has(nrm(sv))?'familiar':'in my work'):'—'}</small></button>`}).join('')}</div><p class="fitn">Bright tiles appear in case studies. Outlined tiles are services I use in production in my work.</p>`}
function netSVG(){const P=D.projects,n=P.length,pts=P.map((p,k)=>XY(300,260,210,-Math.PI/2+k*2*Math.PI/n));const E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){const sh=(P[a].t||[]).filter(t=>(P[b].t||[]).map(nrm).includes(nrm(t)));const ar=PAREAS.slice(1).filter(([,re])=>re.test(projText(P[a]))&&re.test(projText(P[b]))).length;const w=sh.length*2+ar;if(w>=2)E.push([a,b,w,sh])}
  return `<svg viewBox="0 0 600 520" class="net" role="img" aria-label="How my projects connect through shared technology">${E.map(([a,b,w,sh])=>`<line class="ne" data-a="${a}" data-b="${b}" x1="${pts[a][0].toFixed(1)}" y1="${pts[a][1].toFixed(1)}" x2="${pts[b][0].toFixed(1)}" y2="${pts[b][1].toFixed(1)}" style="stroke-width:${Math.min(1+w*.5,5)}"><title>${esc(sh.join(', ')||'Same area')}</title></line>`).join('')}${P.map((p,k)=>`<a href="#p-${esc(pid(p))}" class="nn" data-k="${k}"><circle cx="${pts[k][0].toFixed(1)}" cy="${pts[k][1].toFixed(1)}" r="${8+Math.min((p.results||[]).length,5)*2}"/><text x="${pts[k][0].toFixed(1)}" y="${(pts[k][1]+(pts[k][1]>260?30:-18)).toFixed(1)}">${esc(plain(p.h).split(/[:(]/)[0].slice(0,24))}</text></a>`).join('')}</svg><p class="fitn">Lines join projects that share technology or an area. Hover a project to see its links.</p>`}
function donutSVG(){const G=D.stack.map(g=>({h:g.h,n:g.i.length})),T=G.reduce((a,b)=>a+b.n,0);let a0=-Math.PI/2;const C=['#00ca8e','#2b89ff','#8b5cf6','#ffcf25','#ff6b6b','#14b8a6','#f97316','#94a3b8'];
  const seg=G.map((g,k)=>{const a1=a0+g.n/T*2*Math.PI,[x0,y0]=XY(150,150,120,a0),[x1,y1]=XY(150,150,120,a1),lg=a1-a0>Math.PI?1:0;const d=`M${x0.toFixed(1)} ${y0.toFixed(1)}A120 120 0 ${lg} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;a0=a1;return `<path d="${d}" stroke="${C[k%C.length]}" class="dseg" style="--d:${k*90}ms"><title>${esc(g.h)}: ${g.n}</title></path>`}).join('');
  return `<div class="dnw"><svg viewBox="0 0 300 300" class="donut" role="img" aria-label="${T} tools across ${G.length} groups">${seg}<text x="150" y="146" class="dnn">${T}</text><text x="150" y="170" class="dnl">tools and services</text></svg><ul class="dnleg">${G.map((g,k)=>`<li><i style="background:${C[k%C.length]}"></i>${esc(g.h)}<b>${g.n}</b></li>`).join('')}</ul></div>`}
function numsHTML(){const now=new Date(),yrs=(y,m)=>((now.getFullYear()-y)*12+now.getMonth()-m)/12;const posts=D.series.reduce((a,s)=>a+s.posts.length,0);const N=[[Math.floor(yrs(2023,9)),'years in production engineering'],[D.projects.length,'projects on this page'],[allSkills().length,'tools and services'],[D.projects.reduce((a,p)=>a+(p.results||[]).length,0),'measured results'],[posts,'blog posts'],[D.series.length,'blog series'],[6,'engineers led'],[(D.aiTech||[]).length,'AI techniques I use']];
  return `<div class="nums">${N.map(([n,t])=>`<div><b class="cn">${n}</b><span>${esc(t)}</span></div>`).join('')}</div>`}
function writeHTML(){const M=Math.max(...D.series.map(s=>s.posts.length));return `<div class="wbars">${D.series.map(s=>`<div class="wb"><span>${esc(s.h)}</span><i style="--w:${(s.posts.length/M*100).toFixed(0)}%"></i><b>${s.posts.length}</b></div>`).join('')}</div>`}
function raceHTML(){const R=D.bars.filter(b=>/faster|months|days/i.test(b.d));return `<div class="race">${R.map(b=>`<div class="rc"><p><b>${esc(b.t)}</b> <span>${esc(b.d)}</span></p><div class="rl2"><small>Before · ${esc(b.a)}</small><i class="rb a" style="--t:${(b.aw/100*6).toFixed(2)}s"></i></div><div class="rl2"><small>After · ${esc(b.b)}</small><i class="rb b" style="--t:${(b.bw/100*6).toFixed(2)}s"></i></div></div>`).join('')}<p class="fitn">Each bar fills in time proportional to the real duration, then repeats.</p></div>`}
function budgetHTML(){const b=D.bars.find(x=>/cost/i.test(x.t));if(!b)return '';return `<div class="bud"><p><b>${esc(b.t)}</b> · ${esc(b.d)}</p><div class="budm"><i class="bfull"><span>${esc(b.a)}</span></i><i class="bspent" style="--w:${b.bw}%"><span>${esc(b.b)} spent</span></i></div></div>`}
function scaleHTML(){const acc=Array.from({length:13},(_,k)=>`<i class="ac${k<5?' cl':''}${k>=11?' mb':''}"></i>`).join('');const eng=Array.from({length:6},(_,k)=>`<i class="en" style="--k:${k}"></i>`).join('');
  return `<div class="scale"><div><h4>11–13 AWS accounts</h4><div class="accg">${acc}</div><p class="fitn"><i class="ac cl"></i> 4–5 client accounts · <i class="ac"></i> company accounts · <i class="ac mb"></i> range</p></div><div><h4>A team of 6 across 3–4 projects</h4><div class="team"><b class="ld">Lead</b><div class="engs">${eng}</div><div class="prjs"><span>Project</span><span>Project</span><span>Project</span><span class="mb">Project</span></div></div><p class="fitn">I set direction and the infrastructure boilerplate; the team ships on it.</p></div></div>`}
const DTABS=[['Tech radar',()=>radarSVG()],['Skills × projects',()=>heatHTML()],['Every result',()=>resultsHTML()],['AWS footprint',()=>awsHTML()],['Project network',()=>netSVG()],['Speed',()=>raceHTML()+budgetHTML()],['Scale',()=>scaleHTML()],['By the numbers',()=>numsHTML()+donutSVG()+`<h4 class="fitk">Writing</h4>`+writeHTML()]];
let DTI=0;
function dataDraw(){if(EDIT)return;const t=$('#dtabs'),p=$('#dpanes');if(!t||!p)return;t.innerHTML=DTABS.map(([n],k)=>`<button type="button" role="tab" id="dt${k}" aria-controls="dp" aria-selected="${k===DTI}" tabindex="${k===DTI?0:-1}">${esc(n)}</button>`).join('')+`<button type="button" class="lkb dcsv" data-csv>Export results (CSV)</button>`;
  p.innerHTML=`<div role="tabpanel" id="dp" aria-labelledby="dt${DTI}" class="dpane pop">${DTABS[DTI][1]()}</div>`;p.querySelectorAll('.cn').forEach(c=>{if(!rm)count(c)})}
document.addEventListener('click',e=>{const t=e.target.closest?.('#dtabs [role=tab]');if(t){DTI=+t.id.slice(2);dataDraw();$('#dt'+DTI)?.focus();return}
  const rf=e.target.closest?.('[data-rf]');if(rf){RFIL=rf.dataset.rf;dataDraw();return}
  const sk=e.target.closest?.('#dpanes [data-skill]');if(sk){e.preventDefault();const n=sk.dataset.skill;const {P}=evidence(n);if(P.length===1){location.hash='#p-'+pid(P[0]);return}const st=document.getElementById('stack');const chip=[...document.querySelectorAll('#stk .chips span')].find(c=>nrm(c.textContent)===nrm(n));if(chip){st.scrollIntoView({behavior:rm?'auto':'smooth'});setTimeout(()=>skillOpen(chip.textContent,chip),400)}else if(P.length){location.hash='#p-'+pid(P[0])}else toast(n+' is not in a case study yet.');return}
  if(e.target.closest?.('[data-csv]')){const rows=[['Project','Result','What it measures','Area','Case study']];D.projects.forEach(p=>(p.results||[]).forEach(r=>rows.push([plain(p.h),plain(r.n),plain(r.t),rcat(r),pageUrl('p-'+pid(p))])));const csv=rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\r\n');
    if(DLNS)DLNS.save({filename:'shad-reza-results.csv',data:new Blob([csv],{type:'text/csv'})}).then(()=>toast('Results saved as CSV.')).catch(()=>{});else if(window.claude)copyText(csv,'Results copied as CSV text.');else{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='shad-reza-results.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)}}});
document.addEventListener('keydown',e=>{const t=e.target.closest?.('#dtabs [role=tab]');if(t&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();DTI=(DTI+(e.key==='ArrowRight'?1:-1)+DTABS.length)%DTABS.length;dataDraw();$('#dt'+DTI)?.focus()}
  const r=e.target.closest?.('#dpanes .rd');if(r&&(e.key==='Enter'||e.key===' ')){e.preventDefault();r.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
function radHi(rw,rk){rw.querySelectorAll('[data-rk]').forEach(x=>x.classList.toggle('hi',!!rk&&x.dataset.rk===rk));rw.classList.toggle('dim',!!rk);let t=rw.querySelector('.rtip');if(!t){t=document.createElement('div');t.className='rtip';t.setAttribute('aria-hidden','true');rw.append(t)}
  const dg=rk&&[...rw.querySelectorAll('.rd')].find(x=>x.dataset.rk===rk),dot=dg&&dg.querySelector('circle');if(!dot){t.classList.remove('on');return}const b=rw.getBoundingClientRect(),r=dot.getBoundingClientRect();t.textContent=dg.dataset.skill;t.style.left=(r.left-b.left+r.width/2)+'px';t.style.top=(r.top-b.top)+'px';t.classList.add('on')}
document.addEventListener('pointerover',e=>{const rc=e.target.closest?.('.rchip,.rd');const rw=e.target.closest?.('.radw');if(rw)radHi(rw,rc?.dataset.rk||'');const n=e.target.closest?.('.net .nn');const svg=e.target.closest?.('.net');if(!svg)return;svg.querySelectorAll('.ne').forEach(l=>l.classList.toggle('hi',!!n&&(l.dataset.a===n.dataset.k||l.dataset.b===n.dataset.k)));svg.classList.toggle('dim',!!n)});
// 53 architecture gallery
function galleryHTML(){const P=D.projects.filter(p=>(p.arch||[]).length);return `<h3 class="galh">Architecture gallery <small>${P.length} systems</small></h3><div class="gal">${P.map(p=>`<a class="galc" href="#p-${esc(pid(p))}"><div class="galm">${mini(p.arch)}</div><b>${esc(p.h)}</b><span>${p.arch.map(a=>esc(plain(a.n))).join(' → ')}</span></a>`).join('')}</div>`}
// 54 hero diagram tooltips
function htipShow(g){let t=$('#htip');if(!t){t=document.createElement('div');t.id='htip';t.setAttribute('role','tooltip');document.body.append(t)}const r=g.getBoundingClientRect();t.textContent=g.getAttribute('aria-label')||'';t.style.left=Math.max(12,Math.min(innerWidth-292,r.left+r.width/2-140))+'px';t.style.top=(r.top-10)+'px';t.classList.add('on')}
function htipHide(){$('#htip')?.classList.remove('on')}
document.addEventListener('pointerover',e=>{const g=e.target.closest?.('#art .nd.tip');if(g)htipShow(g);else if(e.target.closest?.('#art')===null)htipHide()});
document.addEventListener('pointerout',e=>{if(e.target.closest?.('#art .nd.tip')&&!e.relatedTarget?.closest?.('#art .nd.tip'))htipHide()});
document.addEventListener('focusin',e=>{const rc=e.target.closest?.('.radw .rchip,.radw .rd');if(rc)radHi(rc.closest('.radw'),rc.dataset.rk);const g=e.target.closest?.('#art .nd.tip');g?htipShow(g):htipHide()});
addEventListener('scroll',htipHide,{passive:true});
function heroTips(){const sv=document.querySelector('#art .svgw>svg');if(!sv||sv.querySelector('.nd.tip'))return;sv.removeAttribute('aria-hidden');sv.setAttribute('role','group');sv.setAttribute('aria-label','Pipeline diagram. Focus each service for a plain-English note.');
  sv.querySelectorAll('.nd').forEach(g=>{const l=g.querySelector('.lbl')?.textContent.trim()||'';const key=Object.keys(GLOSS).find(k=>l.toLowerCase().includes(k.toLowerCase()));const extra={'git push':'A developer pushes code, which starts the pipeline.','OIDC role':'GitHub signs in to AWS with short-lived credentials, so no long-lived keys exist.','RDS':'Amazon RDS runs managed databases.','CloudWatch':'Amazon CloudWatch collects metrics, logs and alarms.'};const d=extra[l]||(key&&GLOSS[key])||'';if(!d)return;
    g.setAttribute('tabindex','0');g.setAttribute('role','img');g.setAttribute('aria-label',l+': '+d);g.classList.add('tip')})}
// 59 incident playbook on the breach case study
function playbook(){const i=cur();if(i<0)return;const p=D.projects[i];if(!/breach|incident/i.test(projText(p))||!(p.built||[]).length)return;const d=$('#detail .dgrid>div');if(!d||d.querySelector('.pbk'))return;
  d.insertAdjacentHTML('afterbegin',`<div class="dsec pbk"><h2>Incident playbook</h2><ol class="pbs">${p.built.map((b,k)=>`<li style="--k:${k}"><span>${String(k+1).padStart(2,'0')}</span><p>${esc(firstSent(b))}</p></li>`).join('')}</ol></div>`)}
let DLAZY=null;function dataExtras(){if(EDIT)return;const ds=$('#data');if(ds&&!DLAZY&&'IntersectionObserver' in window){DLAZY=new IntersectionObserver(es=>{if(es[0].isIntersecting){DLAZY.disconnect();dataDraw()}},{rootMargin:'800px 0px'});DLAZY.observe(ds)}else if(!$('#dpanes')?.innerHTML)dataDraw();const g=$('#agal');if(g&&!g.innerHTML)g.innerHTML=galleryHTML();heroTips();setTimeout(heroTips,900);setTimeout(heroTips,2500)}

// 60 hero figures link to their proof
function heroProof(){if(EDIT)return;document.querySelectorAll('.hfoot>div').forEach((el,k)=>{if(el.dataset.pf)return;el.dataset.pf=1;const t=nrm(el.textContent);let go=null,lab='';
  if(/article|platform/.test(t)){const p=D.projects.find(x=>/article/i.test(x.h));if(p){go=()=>{location.hash='#p-'+pid(p)};lab='Open the case study'}}
  else if(/account|engineer/.test(t)){go=()=>{DTI=DTABS.findIndex(x=>x[0]==='Scale');dataDraw();document.getElementById('data')?.scrollIntoView({behavior:rm?'auto':'smooth'})};lab='See the scale'}
  else if(/year/.test(t)){go=()=>document.getElementById('work')?.scrollIntoView({behavior:rm?'auto':'smooth'});lab='See the experience'}
  if(!go)return;el.classList.add('pf');el.tabIndex=0;el.setAttribute('role','link');el.setAttribute('aria-label',el.textContent.trim()+'. '+lab);el.title=lab;el.addEventListener('click',go);el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();go()}})})}

// ===== MAJOR 61-80: AI, teaching, lessons, terminal =====
// 61 AI workflow loop
const AILOOP=[['Small context','One small feature at a time, not the whole codebase'],['Build with Claude Code','The agent writes; I steer and decide'],['Goldfish review','A fast read as a first-time user'],['Elephant review','A full check against every requirement'],['Ship','Merge, deploy and watch'],['Capture as a skill','Repeated work becomes a skill or automation']];
function aiLoopHTML(){const n=AILOOP.length,pts=AILOOP.map((_,k)=>XY(260,200,150,-Math.PI/2+k*2*Math.PI/n));
  return `<div class="ailoop"><svg viewBox="0 0 520 400" role="img" aria-label="My AI work loop: ${AILOOP.map(x=>x[0]).join(', then ')}, then back to the start"><circle cx="260" cy="200" r="150" class="alc"/><circle r="7" class="alp"><animateMotion dur="9s" repeatCount="indefinite" path="M260 50 A150 150 0 1 1 259.9 50"/></circle>
   ${pts.map(([x,y],k)=>`<g class="aln" data-al="${k}" tabindex="0" role="button" aria-label="${esc(AILOOP[k][0])}: ${esc(AILOOP[k][1])}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="30"/><text x="${x.toFixed(1)}" y="${(y+5).toFixed(1)}">${k+1}</text></g>`).join('')}
   <text x="260" y="194" class="alt1">My AI loop</text><text x="260" y="216" class="alt2">tap a step</text></svg><div class="alinfo" id="alinfo" aria-live="polite"><b>${esc(AILOOP[0][0])}</b><p>${esc(AILOOP[0][1])}</p></div></div>`}
document.addEventListener('click',e=>{const g=e.target.closest?.('.aln');if(!g)return;const k=+g.dataset.al;document.querySelectorAll('.aln').forEach(x=>x.classList.toggle('on',x===g));$('#alinfo').innerHTML=`<b>${esc(AILOOP[k][0])}</b><p>${esc(AILOOP[k][1])}</p>`});
document.addEventListener('keydown',e=>{const g=e.target.closest?.('.aln');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();g.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
// 62 context demo, 63 review modes, 64 STE example
function aiDemosHTML(){return `<div class="aidemo">
 <div class="aidc"><h4>Small parts of context</h4><p class="fitn">Illustration: the same feature, fed two ways.</p><div class="ctxr"><small>Whole codebase</small><div class="ctxb big"><i style="--w:96%"></i></div><span>noisy, slow, easy to drift</span></div><div class="ctxr"><small>One feature</small><div class="ctxb"><i style="--w:18%"></i></div><span>focused, fast, easy to check</span></div></div>
 <div class="aidc"><h4>Goldfish and elephant reviews</h4><div class="rvm" role="group" aria-label="Review mode"><button type="button" data-rvm="g" aria-pressed="true">Goldfish</button><button type="button" data-rvm="e" aria-pressed="false">Elephant</button></div><ul class="rvl" id="rvl"></ul></div>
 <div class="aidc"><h4>Simplified Technical English</h4><p class="fitn">Example of the rewrite rule I give my agents:</p><p class="ste0"><small>Before</small>It would be appreciated if the deployment could potentially be initiated once the tests have been completed.</p><p class="ste1"><small>After (STE)</small>Run the tests. Then start the deployment.</p></div></div>`}
const RVM={g:['Read it as a first-time visitor','Does the first screen say what it is?','Is anything confusing or doubled?','Fix what a new reader trips on'],e:['Check every requirement, one by one','Compare against earlier decisions','Look for edge cases and regressions','Nothing ships until every item passes']};
function rvmSet(m){document.querySelectorAll('[data-rvm]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.rvm===m));const l=$('#rvl');if(l)l.innerHTML=RVM[m].map(x=>`<li>${esc(x)}</li>`).join('')}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-rvm]');if(b)rvmSet(b.dataset.rvm)});
// 79 principles cards
function principlesHTML(){return `<div class="prc"><h3>My engineering principles</h3><div class="prg">${D.principles.map(p=>{const v=String(p.v).replace(/^\[|\]$/g,'').split(/,\s*/).filter(x=>x&&x!=='true');return `<div class="pri"><b>${esc(String(p.k).replace(/_/g,' ').replace(/^./,c=>c.toUpperCase()))}</b>${v.length?`<div class="tags">${v.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:''}</div>`}).join('')}</div></div>`}
// 66 post search, 67 start here, 68 youtube
function teachExtras(){const w=$('#teaching .wrap');if(!w||w.querySelector('.tsearch'))return;const all=D.series.flatMap(s=>s.posts.map(p=>({...p,s:s.h}))).filter(p=>url(p.u));
  const yts=D.links.filter(l=>/youtube/i.test(l.u)&&url(l.u));const YTD={nocturops:['NocturOps','My channel: AWS, DevOps and diagrams'],ilmandlegacy:['Ilm and Legacy','My Islamic content channel, run with Verso']};
  w.querySelector('#series')?.insertAdjacentHTML('beforebegin',`<div class="tx"><div class="tstart"><h3>New here? Start with these</h3><ol>${D.series.map(s=>s.posts.find(p=>url(p.u))).filter(Boolean).map(p=>`<li><a href="${url(p.u)}" target="_blank" rel="noopener">${esc(p.t)}</a></li>`).join('')}</ol></div>
   <div class="tsearch"><label for="tq" class="faqh">Search all ${all.length} posts</label><input id="tq" type="search" placeholder="e.g. MFA, emulator, agents" autocomplete="off"><ul id="tres" class="tres"></ul></div>
   ${yts.length?`<div class="ytcs">${yts.map(l=>{const k=(l.u.split('@')[1]||'').toLowerCase();const [n,t]=YTD[k]||[l.l.replace(/^YouTube\s*·\s*/,''),'My YouTube channel'];return `<a class="ytc" href="${url(l.u)}" target="_blank" rel="noopener"><span class="ytp" aria-hidden="true">▶</span><span><b>${esc(n)} on YouTube</b><small>${esc(t)}</small></span></a>`}).join('')}</div>`:''}</div>`);
  const run=()=>{const q=nrm($('#tq').value).trim();$('#tres').innerHTML=q?all.filter(p=>nrm(p.t+' '+p.s).includes(q)).map(p=>`<li><a href="${url(p.u)}" target="_blank" rel="noopener">${esc(p.t)}</a><small>${esc(p.s)}</small></li>`).join('')||'<li class="fitn">No post matches that.</li>':''};$('#tq').addEventListener('input',run)}
// 70 flip lessons, 71 theme filter, 72 related project
const LTH=[['All',null],['Leadership',/lead|team|bottleneck|ownership/i],['Security',/breach|key|security|iam|mfa/i],['Scaling',/scale|fleet|queue|batch|worker/i],['Debugging',/deadlock|bug|debug|transaction/i]];let LTI=0;
function lessonsExtras(){const f=$('#fails');if(!f||EDIT)return;if(!$('#lfil'))f.insertAdjacentHTML('beforebegin',`<div class="rfil" id="lfil" role="group" aria-label="Filter lessons">${LTH.map(([n,re],k)=>{const c=re?D.fails.filter(x=>re.test(x.h+' '+x.what+' '+x.lesson)).length:D.fails.length;return c?`<button type="button" data-lt="${k}" aria-pressed="${k===LTI}">${esc(n)} <small>${c}</small></button>`:''}).join('')}</div>`);
  f.querySelectorAll('.fail').forEach((el,k)=>{const x=D.fails[k];if(!x||el.querySelector('.flipb'))return;el.insertAdjacentHTML('beforeend',`<button type="button" class="lkb flipb" aria-pressed="false">Show what I learned</button>`);el.classList.add('flipc');
    const words=nrm(x.h+' '+x.what).split(/\W+/).filter(w=>w.length>4);const rp=D.projects.map(p=>({p,n:words.filter(w=>projText(p).includes(w)).length})).sort((a,b)=>b.n-a.n)[0];if(rp&&rp.n>=3&&!el.querySelector('.lrel'))el.insertAdjacentHTML('beforeend',`<a class="lrel" href="#p-${esc(pid(rp.p))}">Related project: ${esc(rp.p.h)} →</a>`)});lessonsApply()}
function lessonsApply(){const re=LTH[LTI][1];document.querySelectorAll('#fails .fail').forEach((el,k)=>{const x=D.fails[k];el.hidden=!!re&&!re.test(x.h+' '+x.what+' '+x.lesson)})}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-lt]');if(b){LTI=+b.dataset.lt;document.querySelectorAll('[data-lt]').forEach(x=>x.setAttribute('aria-pressed',x===b));lessonsApply();return}
  const fb=e.target.closest?.('.flipb');if(fb){const c=fb.closest('.fail');const on=!c.classList.contains('flipped');c.classList.toggle('flipped',on);fb.setAttribute('aria-pressed',on);fb.textContent=on?'Show what happened':'Show what I learned'}});
// 73-77 terminal
CMDS.fit=a=>{if(!a||a.length<20){tline('Usage: fit &lt;paste a job description&gt;. Or open the fit checker: <a href="#fit">Does Shad fit your role?</a>','err');return}const t=$('#fitIn');if(t)t.value=a;fitRun(a);const sc=$('#fitOut .fitring b')?.textContent||'';tline(`Match: <span class="g">${esc(sc)}</span>. <a href="#fit">See the proof for each skill →</a>`)};
CMDS.results=()=>{const L=[];D.projects.forEach(p=>(p.results||[]).forEach(r=>{if(String(r.n).length<=16)L.push(`  <span class="g">${esc(String(r.n).padEnd(14))}</span> ${esc(plain(r.t))} <span class="dim">(${esc(plain(p.h).split(/[:(]/)[0].slice(0,26))})</span>`)}));tsay(L)};
CMDS.tree=()=>tsay(['<span class="k">shad-reza/</span>',...[...document.querySelectorAll('#main>section[id],#main>header[id]')].map((x,k,a)=>{const h=x.querySelector('h1,h2');return `${k===a.length-1?'└──':'├──'} <a href="#${x.id}">${esc((h?h.textContent:x.id).replace(/#\s*$/,'').trim())}</a>`})]);
CMDS.history=()=>tsay(TH.length?TH.map((c,k)=>`  ${String(k+1).padStart(3)}  ${esc(c)}`):['  (no commands yet)']);
CMDS.fullscreen=()=>{const t=$('#term');t?.classList.toggle('tfull');document.documentElement.classList.toggle('tfullon',!!t?.classList.contains('tfull'));tline(t?.classList.contains('tfull')?'Full screen. Type <span class="k">fullscreen</span> or press Esc to exit.':'Back to normal size.','g')};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#term')?.classList.contains('tfull'))CMDS.fullscreen()});
// 78 certification roadmap cards
const CERTINFO={'kubernetes':['Certified Kubernetes Administrator (CKA)','The Linux Foundation and CNCF','https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/'],'solutions architect professional':['AWS Certified Solutions Architect – Professional','Amazon Web Services','https://aws.amazon.com/certification/certified-solutions-architect-professional/'],'security specialty':['AWS Certified Security – Specialty','Amazon Web Services','https://aws.amazon.com/certification/certified-security-specialty/']};
function certCards(){const g=$('#certGrid');if(!g)return;const E=D.earned||[];$('#certL').textContent=plain(D.certLead||'');const nxt=(D.certs||[]).map(x=>{const k=Object.keys(CERTINFO).find(k=>nrm(x).includes(k));return k?CERTINFO[k]:[x,'','']});
  g.innerHTML=`<h3 class="certh">Earned <small>${E.length}</small></h3><div class="certe">${E.map((c,k)=>`<article class="cert"><button type="button" class="certimg" data-certv="${k}" aria-label="View the ${esc(c.h)} certificate"><img src="${c.img}" alt="${esc(c.h)} certificate from ${esc(c.org)}" loading="lazy" decoding="async"></button><div class="certb"><small>${esc(c.org)}${c.when?` · ${esc(c.when)}`:''}</small><b>${esc(c.h)}</b><p>${esc(c.note||'')}</p><button type="button" class="lkb" data-certv="${k}">View certificate</button></div></article>`).join('')}</div>
  <h3 class="certh">Next on my path <small>${nxt.length}</small></h3><div class="crdg">${nxt.map(([n,o,u],k)=>`<div class="crd"><small>Learning next · ${k+1}</small><b>${esc(n)}</b>${o?`<span>${esc(o)}</span>`:''}${u?`<a href="${u}" target="_blank" rel="noopener">About this exam ↗</a>`:''}</div>`).join('')}</div>`}
function certView(k){const c=(D.earned||[])[k];if(!c)return;let d=$('#certd');if(!d){d=document.createElement('dialog');d.id='certd';d.setAttribute('aria-labelledby','certdT');document.body.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-certx]'))d.close()})}
  d.innerHTML=`<div class="qah"><h3 id="certdT">${esc(c.h)}</h3><button type="button" class="qax" data-certx aria-label="Close">×</button></div><p class="fitn">${esc(c.org)}${c.when?` · ${esc(c.when)}`:''}</p><img src="${c.img}" alt="${esc(c.h)} certificate from ${esc(c.org)}">`;d.showModal()}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-certv]');if(b)certView(+b.dataset.certv)});
// 80 Ask: show where the answer came from
const QSRC=[[/kubernetes|k8s|cka/,'#vision','Where I\u2019m taking this'],[/saudi|gcc|relocat|where|based|located/,'#hire','Hiring summary'],[/contact|email|reach/,'#contact','Contact'],[/result|impact|biggest|number/,'#impact','Results'],[/team|lead|mentor|advis/,'#work','Experience'],[/skill|stack|tool|tech/,'#stack','Stack'],[/\bai\b|claude|agent/,'#ai','AI in my daily work'],[/certif|course|credential/,'#certsec','Certifications'],[/educat|degree|mist/,'#work','Experience'],[/project|built|aws/,'#projects','Selected work']];
function qaSource(q){q=nrm(q);const m=QSRC.find(([re])=>re.test(q));return m?`<a class="qasrc" href="${m[1]}">Source on this page: ${esc(m[2])} →</a>`:''}
document.addEventListener('click',e=>{if(e.target.closest?.('.qasrc'))$('#qa')?.close();if(e.target.closest?.('[data-qacp]')){const t=[...document.querySelectorAll('#qaLog .qam')].map(m=>(m.classList.contains('me')?'Q: ':'A: ')+m.textContent.replace(/Source on this page:.*$/,'').trim()).join('\n');copyText(t+`\n\n${pageUrl('')}`,'Conversation copied.')}});
function aiExtras(){if(EDIT)return;const ap=$('#ai .aiplay');if(ap&&!$('.ailoop'))ap.insertAdjacentHTML('afterend',aiLoopHTML()+aiDemosHTML());rvmSet('g');
  const tw=$('#approach .termw');if(tw&&!$('.prc'))$('#approach .wrap').insertAdjacentHTML('afterend',`<div class="wrap">${principlesHTML()}</div>`);
  teachExtras();lessonsExtras();certCards()}

// ===== MAJOR 81-100 =====
// 82-84 tailored links
const URLP=(()=>{try{return new URLSearchParams(location.search)}catch{return new URLSearchParams()}})();
const FORCO=String(URLP.get('for')||'').replace(/[^\p{L}\p{N} .&'-]/gu,'').trim().slice(0,40);
function tailorApply(){if(EDIT)return;if(FORCO&&!$('#forco')){$('#heroText')?.insertAdjacentHTML('afterbegin',`<p id="forco" class="forco">Prepared for <b>${esc(FORCO)}</b></p>`);document.querySelectorAll('a[href^="mailto:"]').forEach(a=>{if(!/for%20/.test(a.href)&&a.href.includes('subject='))a.href=a.href.replace(/subject=([^&]*)/,(m,v)=>'subject='+v+encodeURIComponent(' · '+FORCO))})}
  const L=URLP.get('lens');if(L!=null&&LENSI<0){const k=LENS.findIndex(x=>nrm(x[0]).startsWith(nrm(L)));if(k>=0){LENSI=k;PAREA=LENS[k][1]||'All';const pw=$('#pfilW');if(pw)pw.innerHTML=pareaBar();pareaApply()}}}
function tailorOpen(){let d=$('#tld');if(!d){d=document.createElement('dialog');d.id='tld';d.setAttribute('aria-labelledby','tldT');document.body.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-tlx]'))d.close()})}
  d.innerHTML=`<div class="qah"><h3 id="tldT">Make a tailored link</h3><button type="button" class="qax" data-tlx aria-label="Close">×</button></div><p class="fitn">Send a company a link that greets them by name and opens on the work most relevant to the role.</p><form id="tlf" class="mbg" style="margin-top:12px"><label><span>Company name</span><input id="tlC" maxlength="40" required></label><label><span>Role focus</span><select id="tlL"><option value="">Everything</option>${LENS.map(x=>`<option value="${esc(nrm(x[0]).split(' ')[0])}">${esc(x[0])}</option>`).join('')}</select></label></form><p class="tlo" id="tlo"></p><div class="ctas"><button type="button" class="btn p" data-tlmk>Create and copy the link</button></div>`;d.showModal()}
document.addEventListener('click',e=>{if(!e.target.closest?.('[data-tlmk]'))return;const c=$('#tlC').value.trim();if(!c){$('#tlC').focus();return}const u=new URL(location.href.split('#')[0]);u.searchParams.set('for',c);const l=$('#tlL').value;if(l)u.searchParams.set('lens',l);else u.searchParams.delete('lens');$('#tlo').textContent=u.href;copyText(u.href,'Tailored link copied. It works once the page is on a public address.')});
// 85 print all case studies
function caseHTML(p){return `<article class="pcase"><h2>${esc(p.h)}</h2><p class="pk">${esc(plain(p.k||''))} · ${esc(plain(p.m||''))}</p>${p.problem?`<h3>The problem</h3><p>${esc(plain(p.problem))}</p>`:''}${(p.built||[]).length?`<h3>What I did</h3><ul>${p.built.map(x=>`<li>${esc(plain(x))}</li>`).join('')}</ul>`:`<p>${esc(plain(p.sum||p.p||''))}</p>`}${(p.results||[]).length?`<h3>Results</h3><ul>${p.results.map(r=>`<li><b>${esc(r.n)}</b> ${esc(plain(r.t))}</li>`).join('')}</ul>`:''}<p class="pk">Stack: ${esc((p.t||[]).join(', '))}</p></article>`}
function printAll(){let w=$('#pall');if(!w){w=document.createElement('div');w.id='pall';document.body.append(w)}w.innerHTML=`<header><h1>${esc(D.name)}: case studies</h1><p>${esc(plain(D.role))} · ${esc(D.email)} · ${esc(location.href.split('#')[0])}</p></header>`+D.projects.map(caseHTML).join('');
  const o=document.title;document.title=D.name+' - case studies';document.documentElement.classList.add('printall');const done=()=>{document.documentElement.classList.remove('printall');document.title=o;removeEventListener('afterprint',done)};addEventListener('afterprint',done);try{print()}catch{}setTimeout(()=>{if(!matchMedia('print').matches)done()},1500)}
// 86 full-text search source
function ftItems(){const I=[];D.projects.forEach(p=>{const tx=projText(p);I.push({g:'Inside case studies',t:plain(p.h),s:'',_t:tx,go:()=>{location.hash='#p-'+pid(p)}})});
  D.series.forEach(s=>s.posts.forEach(pt=>{if(url(pt.u))I.push({g:'Blog posts',t:plain(pt.t),s:plain(s.h),_t:nrm(pt.t+' '+s.h+' '+s.p),go:()=>window.open(url(pt.u),'_blank','noopener,noreferrer')})}));
  D.jobs.forEach(j=>I.push({g:'Experience',t:plain(j.h),s:plain(j.when),_t:nrm([j.h,j.o,...(j.li||[])].map(plain).join(' ')),go:()=>{location.hash='#work'}}));return I}
// 87 deep links to data tabs
function dataHash(){const m=location.hash.match(/^#data\/([a-z-]+)$/);if(!m)return;const k=DTABS.findIndex(x=>nrm(x[0]).replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'')===m[1]);if(k>=0){DTI=k;dataDraw();setTimeout(()=>document.getElementById('data')?.scrollIntoView(),50)}}
addEventListener('hashchange',dataHash);
// 88 highlight matched words in the JD + 98 show matching projects
function fitMarks(txt,terms){let h=esc(txt);const ts=[...new Set(terms)].filter(t=>t.length>=2).sort((a,b)=>b.length-a.length).map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));if(!ts.length)return h;return h.replace(new RegExp('(^|[^A-Za-z0-9])('+ts.join('|')+')(?=$|[^A-Za-z0-9])','gi'),'$1<mark>$2</mark>')}
// 89 recruiter view PDF
function recPrint(){const d=$('#rec');if(!d)return;const o=document.title;document.title=D.name+' - recruiter brief';document.documentElement.classList.add('printrec');const done=()=>{document.documentElement.classList.remove('printrec');document.title=o;removeEventListener('afterprint',done)};addEventListener('afterprint',done);try{print()}catch{}setTimeout(()=>{if(!matchMedia('print').matches)done()},1500)}
// 90 voice input for Ask
function voiceAsk(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){toast('Voice input isn\u2019t supported in this browser.');return}const r=new SR();r.lang='en-US';r.interimResults=false;const b=$('#qaMic');b?.classList.add('rec');r.onresult=e=>{const t=e.results[0][0].transcript;$('#qaIn').value=t;qaAsk(t);$('#qaIn').value=''};r.onend=()=>b?.classList.remove('rec');r.onerror=ev=>{b?.classList.remove('rec');if(/not-allowed|service-not-allowed|audio-capture|network/.test(ev?.error||'')){try{localStorage.setItem('srNoMic','1')}catch{}b?.remove();toast('Voice questions don\u2019t work in this browser window. Please type your question.')}else toast('I couldn\u2019t hear that. Try typing instead.')};try{r.start()}catch{b?.remove();toast('Voice questions don\u2019t work in this browser window. Please type your question.')}}
// 91 listen to summary
function speakSummary(btn){if(!('speechSynthesis' in window)){toast('Read aloud isn\u2019t supported in this browser.');return}if(speechSynthesis.speaking){speechSynthesis.cancel();btn?.setAttribute('aria-pressed','false');return}
  const t=`${D.name}. ${plain(D.role)}. ${plain(D.intro)} Top results: ${D.hire.wins.map(plain).join(' ')} ${plain(D.hire.where)}`;const u=new SpeechSynthesisUtterance(t);u.rate=1;u.onend=()=>btn?.setAttribute('aria-pressed','false');btn?.setAttribute('aria-pressed','true');speechSynthesis.speak(u)}
// 92 30-second intro
function introSlides(){const H=D.hire,fp=D.projects.filter(p=>p.f).slice(0,3);return [
  `<small>Hello, I'm</small><h3>${esc(D.name)}</h3><p>${esc(plain(D.role))}</p>`,
  `<small>What I do</small><p class="isl">${esc(firstSent(D.intro))}</p>`,
  ...H.wins.slice(0,3).map(w=>`<small>Result</small><p class="isl">${rich(w)}</p>`),
  `<small>Proof</small>${fp.map(p=>`<p class="isp"><b>${esc(p.h)}</b> ${esc(plain(p.k||''))}</p>`).join('')}`,
  `<small>Looking for</small><p class="isl">${esc(H.roles.slice(0,3).join(' · '))}</p><p>${esc(plain(H.where))}</p>`,
  `<small>Let's talk</small><h3>${esc(D.email)}</h3><div class="ctas"><a class="btn p" href="mailto:${esc(D.email)}?subject=${encodeURIComponent('Cloud / DevOps role, from your portfolio')}">Email Shad</a><button type="button" class="btn s" data-rec>Recruiter view</button></div>`]}
let IT=null,IK=0;function introOpen(){let d=$('#intro');if(!d){d=document.createElement('dialog');d.id='intro';d.setAttribute('aria-label','30-second intro');document.body.append(d);d.addEventListener('close',()=>{clearInterval(IT);IT=null});d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-ix]'))d.close();if(e.target.closest('[data-rec]'))d.close();const n=e.target.closest('[data-in]');if(n)introGo(IK+(+n.dataset.in))})}
  const S=introSlides();d.innerHTML=`<div class="ibar">${S.map((_,k)=>`<i data-k="${k}"><b></b></i>`).join('')}</div><button type="button" class="qax ix" data-ix aria-label="Close">×</button><div class="istage" aria-live="polite"></div><div class="inav"><button type="button" class="lkb" data-in="-1">← Back</button><button type="button" class="lkb" data-in="1">Next →</button></div>`;d.__S=S;IK=0;d.showModal();introGo(0)}
function introGo(k){const d=$('#intro');if(!d)return;const S=d.__S;if(k>=S.length){clearInterval(IT);IT=null;return}IK=Math.max(0,k);d.querySelector('.istage').innerHTML=`<div class="isl0">${S[IK]}</div>`;d.querySelectorAll('.ibar i').forEach((b,j)=>{b.className=j<IK?'done':j===IK?'on':''});clearInterval(IT);if(!rm&&IK<S.length-1)IT=setInterval(()=>introGo(IK+1),3800)}
// 93 story mode
let SK=0;function storyOpen(k=0){let d=$('#story');if(!d){d=document.createElement('dialog');d.id='story';d.setAttribute('aria-label','Case studies, one at a time');document.body.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-sx]'))d.close();const n=e.target.closest('[data-sn]');if(n)storyGo(SK+(+n.dataset.sn));if(e.target.closest('a[href^="#p-"]'))d.close()});d.addEventListener('keydown',e=>{if(e.key==='ArrowRight')storyGo(SK+1);if(e.key==='ArrowLeft')storyGo(SK-1)})}d.showModal();storyGo(k)}
function storyGo(k){const d=$('#story'),n=D.projects.length;SK=(k+n)%n;const p=D.projects[SK];d.innerHTML=`<div class="qah"><p class="reck">Story mode · ${SK+1} of ${n}</p><button type="button" class="qax" data-sx aria-label="Close">×</button></div><div class="sbody">${caseHTML(p)}${(p.arch||[]).length?`<div class="galm">${mini(p.arch)}</div>`:''}</div><div class="inav"><button type="button" class="lkb" data-sn="-1">← Previous</button><a class="btn s" href="#p-${esc(pid(p))}">Open full case study</a><button type="button" class="lkb" data-sn="1">Next →</button></div>`}
// 94 LinkedIn message template
function liMsg(){const H=D.hire;return `Hi ${String(D.name).split(' ')[0]}, I saw your portfolio. Your work on ${D.projects.filter(p=>p.f).slice(0,2).map(p=>plain(p.h)).join(' and ')} fits a ${H.roles[0]} role we're hiring for. Are you open to a quick call this week?`}
// 95 what's new
const NEWS=[['December 2026','Recruiter view, job-fit checker, interview questions and FAQ'],['December 2026','"My work in data": tech radar, skills heatmap, every result, AWS footprint'],['December 2026','Deeper case studies: key numbers, related work, compare and story mode'],['December 2026','AI loop, engineering principles, lesson cards and new terminal commands']];
// 97 phone action bar
function phoneBar(){if(EDIT||$('#pbar'))return;const b=document.createElement('div');b.id='pbar';b.setAttribute('role','navigation');b.setAttribute('aria-label','Quick actions');b.innerHTML=`<a href="mailto:${esc(D.email)}?subject=${encodeURIComponent('Cloud / DevOps role, from your portfolio')}"><svg class="pbi" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>Email</a><button type="button" data-cv><svg class="pbi" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M12 11v6m-3-3 3 3 3-3"/></svg>CV</button><a href="#fit"><svg class="pbi" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/></svg>Fit</a><button type="button" data-qa><svg class="pbi" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/><path d="M9.8 9.6a2.3 2.3 0 0 1 4.4.9c0 1.6-2.2 2-2.2 3.2"/><circle cx="12" cy="16.4" r=".6" fill="currentColor"/></svg>Ask</button><button type="button" data-top><svg class="pbi" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>Top</button>`;document.body.append(b);
  const hero=$('#top');if(hero){new IntersectionObserver(es=>b.classList.toggle('on',!es[0].isIntersecting),{threshold:0}).observe(hero)}}
// 99 owner page check, 100 phone preview
function ownerCheck(){const issues=[];D.projects.forEach(p=>{if(!plain(p.k))issues.push(`${p.h}: no headline result`);if(!(p.t||[]).length)issues.push(`${p.h}: no stack tags`);if(!(p.results||[]).length&&!/design/i.test(p.k))issues.push(`${p.h}: no measured results`);(p.rel||[]).forEach(r=>{if(r.u&&!url(r.u))issues.push(`${p.h}: a related link is not https`)})});
  D.links.forEach(l=>{if(!url(l.u))issues.push(`Link "${l.l}" is not a valid https address`)});if(!D.email||!/@/.test(D.email))issues.push('Email address looks wrong');document.querySelectorAll('img:not([alt])').forEach(()=>issues.push('An image has no description'));
  D.series.forEach(s=>s.posts.forEach(pt=>{if(!url(pt.u))issues.push(`Post "${pt.t}" has no https link`)}));return issues}
function ownerTools(){const bar=$('#bar');if(!bar||!CAN||$('#bChk'))return;bar.insertAdjacentHTML('beforeend','<button type="button" id="bChk">Check my page</button><button type="button" id="bPhone">Phone preview</button>')}
document.addEventListener('click',e=>{const t=e.target.closest?.('#bChk,#bPhone,[data-tailor],[data-printall],[data-recpdf],#qaMic,[data-speak],[data-intro],[data-story],[data-limsg],[data-news],[data-fitproj]');if(!t)return;
  if(t.id==='bChk'){const L=ownerCheck();toast(L.length?`${L.length} things to look at. Details are in the panel.`:'Everything checks out.');let d=$('#chkd');if(!d){d=document.createElement('dialog');d.id='chkd';document.body.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-cx]'))d.close()})}d.innerHTML=`<div class="qah"><h3>Page check</h3><button type="button" class="qax" data-cx aria-label="Close">×</button></div>${L.length?`<ul>${L.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'<p>No missing results, tags or broken link formats found.</p>'}`;d.showModal()}
  else if(t.id==='bPhone'){let d=$('#phd');if(!d){d=document.createElement('dialog');d.id='phd';d.setAttribute('aria-label','Phone preview');document.body.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-phx]'))d.close()})}d.innerHTML=`<div class="qah"><h3>Phone preview (390px)</h3><button type="button" class="qax" data-phx aria-label="Close">×</button></div><iframe title="Phone preview" class="phf" sandbox="allow-scripts"></iframe>`;d.querySelector('iframe').srcdoc=doc();d.showModal()}
  else if(t.matches('[data-tailor]'))tailorOpen();else if(t.matches('[data-printall]'))printAll();else if(t.matches('[data-recpdf]'))recPrint();else if(t.id==='qaMic')voiceAsk();else if(t.matches('[data-speak]'))speakSummary(t);else if(t.matches('[data-intro]'))introOpen();else if(t.matches('[data-story]'))storyOpen(0);
  else if(t.matches('[data-limsg]')){copyText(liMsg(),'LinkedIn message copied. Paste it into a message to Shad.');const li=D.links.find(l=>/linkedin/i.test(l.u));if(li&&url(li.u))setTimeout(()=>window.open(url(li.u),'_blank','noopener,noreferrer'),600)}
  else if(t.matches('[data-news]')){const n=t.nextElementSibling;n.hidden=!n.hidden;t.setAttribute('aria-expanded',!n.hidden)}
  else if(t.matches('[data-fitproj]')){const ks=JSON.parse(t.dataset.fitproj||'[]');PQ='';LENSI=-1;PAREA='All';FITSET=new Set(ks);const pw=$('#pfilW');if(pw)pw.innerHTML=pareaBar();pareaApply();document.getElementById('projects')?.scrollIntoView({behavior:rm?'auto':'smooth'});toast('Showing the projects that match this job.')}});
let FITSET=null;
document.addEventListener('click',e=>{if(e.target.closest?.('#pbar [data-top]'))scrollTo({top:0,behavior:rm?'auto':'smooth'})});
function finalExtras(){if(EDIT)return;tailorApply();phoneBar();ownerTools();dataHash();
  const hc=$('#heroCtas');if(hc&&!hc.querySelector('[data-intro]'))hc.insertAdjacentHTML('beforeend','<button type="button" class="btn s" data-intro>▶ 30-second intro</button>');
  const cp=$('#cardsAdd');const pt=$('#pfilW .ptools');if(pt&&!pt.querySelector('[data-story]'))pt.querySelector('.pctl')?.insertAdjacentHTML('beforeend','<button type="button" class="lkb" data-story>Story mode</button><button type="button" class="lkb" data-printall>All case studies (PDF)</button>');
  const micOK=(()=>{try{const fp=document.permissionsPolicy||document.featurePolicy;if(fp&&fp.allowsFeature&&!fp.allowsFeature('microphone'))return false}catch{}return !localStorage.getItem('srNoMic')})();const qf=$('#qaF');if(qf&&!$('#qaMic')&&micOK&&(window.SpeechRecognition||window.webkitSpeechRecognition))qf.insertAdjacentHTML('beforeend','<button type="button" id="qaMic" class="qamic" aria-label="Ask by voice" title="Ask by voice">🎙</button>');
  const hx=$('#hireW .qrw');if(hx&&!hx.querySelector('[data-speak]'))hx.insertAdjacentHTML('beforeend',(('speechSynthesis' in window)&&window.SpeechSynthesisUtterance?'<button type="button" class="btn s" data-speak aria-pressed="false">Listen to my summary</button>':'')+'<button type="button" class="btn s" data-limsg>Copy a LinkedIn message</button>');
  const cw=$('#contactW');if(cw&&!cw.querySelector('.news'))cw.querySelector('.copy')?.insertAdjacentHTML('beforebegin',`<div class="news"><button type="button" class="lkb" data-news aria-expanded="false">What's new on this page</button><ul hidden>${NEWS.map(([d,t])=>`<li><small>${esc(d)}</small> ${esc(t)}</li>`).join('')}</ul></div>`)}
// nav: fade the link strip's edges only when it overflows
function navFit(){const sc=document.querySelector('nav .scroll');if(!sc)return;const upd=()=>{const o=sc.scrollWidth>sc.clientWidth+2;sc.classList.toggle('ovf',o);sc.classList.toggle('fl',o&&sc.scrollLeft>4);sc.classList.toggle('fr',o&&sc.scrollLeft+sc.clientWidth<sc.scrollWidth-4)};
  if(!sc.dataset.fit){sc.dataset.fit=1;sc.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd,{passive:true});if(window.ResizeObserver)new ResizeObserver(upd).observe(sc)}upd();
  const on=sc.querySelector('a.on,a[aria-current]');if(on&&sc.classList.contains('ovf')){const r=on.offsetLeft-sc.clientWidth/2+on.offsetWidth/2;sc.scrollTo({left:r,behavior:'auto'})}}
// small animated graphics for the AI playbook (CSS-animated SVG, paused off screen)
function aicViz(h,ic){h=String(h).toLowerCase();ic=String(ic||'');const S=(c,b)=>`<svg viewBox="0 0 64 64" class="av-${c}">${b}</svg>`;
  if(/youtube|channel|video/.test(h)||/video/.test(ic))return S('play','<rect x="8" y="14" width="48" height="34" rx="8"/><path class="tri" d="M28 24l12 7-12 7z"/><path class="bar" d="M14 54h36"/><path class="prog" d="M14 54h36"/>');
  if(/learn/.test(h)||/book/.test(ic))return S('learn','<path d="M10 16h18a4 4 0 0 1 4 4v30a4 4 0 0 0-4-4H10z"/><path d="M54 16H36a4 4 0 0 0-4 4v30a4 4 0 0 1 4-4h18z"/><path class="pg" d="M36 24h12M36 31h12M36 38h8"/><circle class="spark" cx="52" cy="10" r="3"/>');
  if(/faster|deliver|speed/.test(h))return S('speed','<path class="sl s1" d="M6 24h14"/><path class="sl s2" d="M4 32h18"/><path class="sl s3" d="M8 40h12"/><path class="rk" d="M26 32c6-12 18-18 30-18-0 12-6 24-18 30l-8-4z"/><circle class="rk" cx="44" cy="26" r="3"/>');
  if(/mvp|two days|days/.test(h))return S('clock','<circle cx="32" cy="34" r="20"/><path d="M28 10h8M32 10v4"/><path class="hand" d="M32 34V20"/><path class="arc" d="M32 14a20 20 0 0 1 20 20"/>');
  if(/automation|fleet|thinks/.test(h))return S('fleet','<rect class="m m1" x="6" y="18" width="16" height="11" rx="2"/><rect class="m m2" x="24" y="18" width="16" height="11" rx="2"/><rect class="m m3" x="42" y="18" width="16" height="11" rx="2"/><rect class="m m4" x="15" y="36" width="16" height="11" rx="2"/><rect class="m m5" x="33" y="36" width="16" height="11" rx="2"/><path class="lnk" d="M14 29v3M32 29v3M50 29v3M23 47v6h18v-6"/>');
  if(/safe|agent|shield|sandbox/.test(h)||/shield/.test(ic))return S('shield','<path d="M32 8l20 8v14c0 13-9 22-20 26-11-4-20-13-20-26V16z"/><path class="ck" d="M23 32l6 6 12-13"/><path class="ring" d="M32 8l20 8v14c0 13-9 22-20 26-11-4-20-13-20-26V16z"/>');
  if(/team|whole/.test(h)||/team/.test(ic))return S('team','<circle class="n n0" cx="32" cy="22" r="7"/><circle class="n n1" cx="14" cy="44" r="5"/><circle class="n n2" cx="32" cy="48" r="5"/><circle class="n n3" cx="50" cy="44" r="5"/><path class="e" d="M28 28L17 40M32 29v14M36 28l11 12"/>');
  return aiViz(h)}
function aiViz(h){h=String(h).toLowerCase();const S=(c,b)=>`<svg viewBox="0 0 64 64" class="av-${c}">${b}</svg>`;
  if(/claude/.test(h))return S('term','<rect x="6" y="12" width="52" height="40" rx="6"/><path class="p" d="M14 26l6 5-6 5"/><rect class="cur" x="24" y="34" width="10" height="3" rx="1"/>');
  if(/context|small part/.test(h))return S('blocks','<rect class="b b1" x="10" y="40" width="14" height="14" rx="3"/><rect class="b b2" x="25" y="40" width="14" height="14" rx="3"/><rect class="b b3" x="40" y="40" width="14" height="14" rx="3"/><rect class="b b4" x="25" y="24" width="14" height="14" rx="3"/>');
  if(/caveman/.test(h))return S('squeeze','<rect class="l l1" x="10" y="16" width="44" height="5" rx="2"/><rect class="l l2" x="10" y="29" width="44" height="5" rx="2"/><rect class="l l3" x="10" y="42" width="44" height="5" rx="2"/>');
  if(/graph/.test(h))return S('graph','<path class="e" d="M16 18L32 32L48 16M32 32L20 48M32 32L46 46"/><circle class="n n0" cx="32" cy="32" r="6"/><circle class="n n1" cx="16" cy="18" r="4"/><circle class="n n2" cx="48" cy="16" r="4"/><circle class="n n3" cx="20" cy="48" r="4"/><circle class="n n4" cx="46" cy="46" r="4"/>');
  if(/goldfish|elephant|review/.test(h))return S('scan','<rect x="10" y="10" width="44" height="44" rx="6"/><path class="g1" d="M16 22h32M16 32h24M16 42h28"/><rect class="beam" x="10" y="10" width="44" height="6" rx="3"/>');
  if(/skill/.test(h))return S('loop','<path class="ring" d="M32 12a20 20 0 1 1-17.3 10"/><path class="hd" d="M10 18l5 5 6-4"/>');
  if(/automat|tool/.test(h))return S('gears','<g class="g gA"><circle cx="24" cy="26" r="9"/><path d="M24 12v5M24 35v5M10 26h5M33 26h5"/></g><g class="g gB"><circle cx="42" cy="42" r="7"/><path d="M42 31v4M42 49v4M31 42h4M49 42h4"/></g>');
  if(/agent|structure/.test(h))return S('tree','<path class="e" d="M32 16v10M32 26L18 40M32 26L46 40M32 26v14"/><rect class="n n0" x="25" y="8" width="14" height="10" rx="3"/><rect class="n n1" x="11" y="40" width="14" height="10" rx="3"/><rect class="n n2" x="25" y="40" width="14" height="10" rx="3"/><rect class="n n3" x="39" y="40" width="14" height="10" rx="3"/>');
  if(/ste|writing|simplified/.test(h))return S('lines','<path class="w w1" d="M12 20h40"/><path class="w w2" d="M12 32h40"/><path class="w w3" d="M12 44h40"/>');
  return S('dot','<circle class="n n0" cx="32" cy="32" r="8"/>')}
// Ask about Shad: answers grounded in the page's own content. Uses Claude when the visitor's view allows it, otherwise a built-in matcher.
let QS=null,QBUSY=false;
{const tt=document.createElement('button');tt.type='button';tt.className='totop';tt.setAttribute('aria-label','Back to top');tt.title='Back to top';tt.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';tt.addEventListener('click',()=>{window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});setTimeout(()=>{const f=document.querySelector('nav a,a[href="#top"],h1');if(f&&f.focus)f.focus({preventScroll:true})},500)});document.body.append(tt);let tk=0;const upd=()=>{tk=0;tt.classList.toggle('on',scrollY>innerHeight*1.2)};addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(upd)}},{passive:true});upd()}
{const fb=document.createElement('button');fb.type='button';fb.className='qafab';fb.dataset.qa='';fb.innerHTML='<i aria-hidden="true"></i><span>Ask about me</span>';document.body.append(fb)}
const QCHIPS=['What has he built on AWS?','Is he open to roles in Saudi Arabia?','What is his biggest result?','How does he use AI?','Does he know Kubernetes?','How do I contact him?'];
function qaFacts(){const d=structuredClone(D);delete d.photo;return JSON.stringify(d).replace(/\*\*/g,'')}
function qaLocal(q){q=q.toLowerCase();const H=D.hire,P=D.projects,pl=s=>plain(s||'');
  {const pj=P.find(p=>q.includes(pl(p.h).toLowerCase())||q.includes(pid(p).replace(/-/g,' ')));if(pj){if(/result/.test(q))return `${pl(pj.h)}: `+((pj.results||[]).map(r=>`${pl(r.n)} ${pl(r.t)}`).join('; ')||pl(pj.k))+'.';return `${pl(pj.h)}: ${pl(pj.sum||pj.p)} `+((pj.built||[]).slice(0,3).map(pl).join(' '))}}
  if(/\bai\b|claude|agent|prompt|llm|gpt|caveman|graphify|ste100|ste 100|simplified/.test(q))return 'He uses AI daily, mostly Claude Code. His playbook: '+(D.aiTech||[]).map(x=>pl(x.h)).join('; ')+'.';
  if(/educat|degree|universit|mist|bsc|graduat|study|studied/.test(q))return (D.education||[]).map(e=>`${pl(e.h)}, ${pl(e.o)} (${pl(e.when)})`).join('. ')+'.';
  if(/advis|mentor|coach|guide other/.test(q))return pl((D.jobs.find(j=>/lead/i.test(j.h))?.li||[]).find(x=>/advis/i.test(x))||'He leads a team of 6 engineers and advises other project teams.');
  if(/how long|years|experience|since when|senior/.test(q)&&!/kubernetes/.test(q))return pl(D.intro)+' Roles: '+D.jobs.map(j=>`${pl(j.h)} (${pl(j.when)})`).join('; ')+'.';
  if(/certif|course|credential|kodekloud|programming hero/.test(q)&&!/cka|kubernetes/.test(q))return 'Earned: '+(D.earned||[]).map(c=>`${pl(c.h)} (${pl(c.org)}${c.when?', '+pl(c.when):''})`).join('; ')+'. Next on his path: '+(D.certs||[]).join(', ')+'.';
  if(/kubernetes|k8s|eks|cka/.test(q))return 'Not yet in production. Kubernetes and the CKA are next on his learning path, after his current AWS work with ECS, Fargate and Lambda.';
  if(/saudi|gcc|relocat|riyadh|dubai|move|visa|where|located|based/.test(q))return pl(H.where);
  if(/contact|email|reach|hire him|call/.test(q))return `Email ${D.email||'him'}. Links: ${D.links.map(l=>l.l).join(', ')}.`;
  if(/result|impact|achiev|biggest|best|number/.test(q))return 'Top results: '+H.wins.map(w=>pl(w).replace(/\.$/,'')).join('; ')+'.';
  if(/team|lead|manage/.test(q))return pl(D.jobs.find(j=>/lead/i.test(j.h))?.li?.join(' ')||D.intro);
  if(/skill|stack|tool|tech|terraform|aws|docker|ci|cd/.test(q)&&!/built|project/.test(q))return D.stack.map(s=>`${s.h}: ${s.i.slice(0,6).join(', ')}`).join('. ')+'.';
  if(/project|built|build|work|aws/.test(q))return 'Highlights: '+P.slice(0,4).map(p=>`${p.h} (${pl(p.k)})`).join('; ')+'. Each has a full page under Selected work.';
  if(/experience|years|job|role|career/.test(q))return [...D.jobs].reverse().map(j=>`${j.h}, ${j.when}`).join('; ')+'.';
  return 'I can only answer from this page. Try one of the suggested questions, or email him directly.'}
function qaAdd(who,txt){const d=document.createElement('div');d.className='qam '+who;d.textContent=txt;$('#qaLog').append(d);d.scrollIntoView({block:'nearest'});return d}
async function qaAsk(q){q=q.trim();if(!q||QBUSY)return;QBUSY=true;qaAdd('me',q);const out=qaAdd('ai','…');
  try{if(QS===null){try{QS=await Promise.race([window.claude?.use?.('sample'),new Promise(r=>setTimeout(()=>r(false),2500))])||false}catch{QS=false}}
    if(QS){const prompt=`You answer recruiters' questions about Shad Reza for his portfolio site. Use ONLY the facts in the JSON below. If the answer is not in it, say you don't know from this page and suggest emailing him. Never invent numbers, employers, dates, certifications or skills. Kubernetes is not production experience; it is on his learning path. Reply in 1 to 3 short plain sentences, no markdown.\n\nFACTS:\n${qaFacts()}\n\nQUESTION: ${q}`;
      const r=await QS(prompt,{modelTier:'default',cache:false,onText:({text})=>{out.textContent=text}});out.textContent=(r&&r.text)||out.textContent}
    else out.textContent=qaLocal(q)}
  catch(e){out.textContent=qaLocal(q)}
  {const sl=qaSource(q);if(sl)out.insertAdjacentHTML('beforeend',sl)}
  QBUSY=false}
function qaOpen(){const dl=$('#qa');if(!dl)return;if(!$('#qaLog').childElementCount)qaAdd('ai','Hi. Ask me about Shad’s work, skills or availability, and I’ll answer from this page.');
  {const ci=cur(),pq=ci>=0?[`What did he build in ${plain(D.projects[ci].h)}?`,`What were the results of ${plain(D.projects[ci].h)}?`]:[];$('#qaChips').innerHTML=[...pq,...QCHIPS].slice(0,7).map(c=>`<button type="button" data-q="${esc(c)}">${esc(c)}</button>`).join('')+'<button type="button" class="qacp" data-qacp>Copy conversation</button>'}dl.showModal();setTimeout(()=>$('#qaIn').focus(),50)}
document.addEventListener('click',e=>{if(e.target.closest('[data-qa]')){qaOpen();return}const c=e.target.closest('#qaChips [data-q]');if(c){qaAsk(c.dataset.q);return}if(e.target.closest('#qa [data-close]'))$('#qa').close();if(e.target===$('#qa'))$('#qa').close()});
$('#qaF')?.addEventListener('submit',e=>{e.preventDefault();const i=$('#qaIn');qaAsk(i.value);i.value=''});
// scroll motion after Shad's reference: curtain over the top of the page, titles grow up, items rise in by column.
// Native scrolling. One passive scroll listener, reads before writes, only on-screen elements, transforms and opacity only.
const MOS='.card,.job,.step,.pil,.ser,.wr,.hbox,.aic,.fail,.big>div,.res>div,.term,.grp,.dsec,.shift,.aip';
const MOSCALE='.card,.pil,.ser,.hbox,.aic,.fail,.big>div,.res>div';
const MO={act:new Set(),items:[],heads:[],q:false,VH:innerHeight,W:innerWidth,on:false,hero:null,hw:null,proj:null};
const moIO=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?MO.act.add(e.target):MO.act.delete(e.target)),{rootMargin:'25% 0px'});
const moClamp=v=>v<0?0:v>1?1:v,moEase=t=>1-Math.pow(1-t,3);
function moPin(){MO.VH=innerHeight;if(MO.tl){MO.tlH=MO.tl.offsetHeight||1;MO.tlJ=[...MO.tl.querySelectorAll(':scope>.job')].map(j=>[j,(j.offsetTop+12)/MO.tlH])}if(MO.pa){MO.paS=[...MO.pa.querySelectorAll(':scope>.step')];}if(MO.on&&MO.hero)MO.hero.style.top=Math.min(0,MO.VH-MO.hero.offsetHeight)+'px';
  MO.items.forEach(el=>{const par=el.parentElement,w=el.offsetWidth||1,cols=Math.max(1,Math.round(par.clientWidth/w));el.__lag=([...par.children].indexOf(el)%cols)*.08})}
function reveal(){moIO.disconnect();MO.act.clear();
  document.querySelectorAll('.mo').forEach(el=>{el.classList.remove('mo');el.style.transform='';el.style.opacity=''});
  document.querySelectorAll('h2 .wi').forEach(w=>w.style.transform='');
  MO.hero=$('#top');MO.hw=MO.hero?.querySelector('.wrap');MO.proj=$('#projects');
  MO.on=!(EDIT||rm)&&!!MO.hero&&!!MO.proj;
  if(MO.hero){MO.hero.classList.toggle('curtain',MO.on);MO.hero.classList.remove('covered');if(!MO.on){MO.hero.style.top='';if(MO.hw){MO.hw.style.transform='';MO.hw.style.opacity=''}}}
  document.querySelectorAll('#main section:not(#build) h2').forEach(h=>h.classList.toggle('h-xl',(h.textContent||'').replace(/#\s*$/,'').trim().length<=16));
  if(!MO.on){MO.items=[];MO.heads=[];return}
  MO.heads=[...document.querySelectorAll('#main section:not(#build) h2,#detail h2')].filter(h=>h.querySelector('.wi'));
  const all=[...document.querySelectorAll(`#main section:not(#build) :is(${MOS}),#detail :is(${MOS})`)];const set=new Set(all);
  MO.items=all.filter(el=>{for(let n=el.parentElement;n;n=n.parentElement)if(set.has(n))return false;return true});
  MO.items.forEach(el=>{el.classList.add('mo');el.__sc=el.matches(MOSCALE)});
  MO.tl=$('#jobs');MO.pa=$('#path');
  [[MO.tl,'tlfill'],[MO.pa,'pfill']].forEach(([el,c])=>{if(el&&!el.querySelector(':scope>.'+c))el.insertAdjacentHTML('afterbegin',`<i class="${c}" aria-hidden="true"><b></b></i>`)});
  moPin();[MO.hero,...MO.heads,...MO.items,MO.tl,MO.pa].filter(Boolean).forEach(el=>moIO.observe(el));
  document.querySelectorAll('#main :is(.hbox,.aic,.fail,.ser,.wr,.card,.res>div):not(.lit)').forEach(b=>litObs.observe(b));moTick()}
function moTick(){MO.q=false;if(!MO.on)return;const vh=MO.VH;
  const pr=MO.proj.getBoundingClientRect(),heroOn=MO.act.has(MO.hero);
  const hs=MO.heads.filter(h=>MO.act.has(h)).map(h=>[h,h.getBoundingClientRect().top]);
  const its=MO.items.filter(el=>MO.act.has(el)).map(el=>[el,el.getBoundingClientRect().top]);
  const tlr=MO.tl&&MO.act.has(MO.tl)?MO.tl.getBoundingClientRect():null,par=MO.pa&&MO.act.has(MO.pa)?MO.pa.getBoundingClientRect():null;
  if(tlr){const p=moClamp((vh*.62-tlr.top)/tlr.height),f=MO.tl.querySelector(':scope>.tlfill');if(f){f.style.transform=`scaleY(${p})`;f.firstChild.style.transform=`translate3d(0,${p*Math.max(0,tlr.height-20)}px,0)`}
    MO.tlJ?.forEach(([j,r])=>{const on=p>=r;if(on!==j.classList.contains('lit'))j.classList.toggle('lit',on)})}
  if(par){const p=moClamp((vh*.8-par.top)/(vh*.45)),f=MO.pa.querySelector(':scope>.pfill');if(f)f.style.transform=`scaleX(${p})`;
    const n=MO.paS?.length||0;MO.paS?.forEach((st,k)=>{const on=p>=(k+.15)/n||p>=1;if(on!==st.classList.contains('lit'))st.classList.toggle('lit',on)})}
  MO.hero.classList.toggle('covered',pr.top<=0&&pr.bottom>0||pr.bottom<=0);
  if(heroOn&&MO.hw){const e=moEase(moClamp(1-pr.top/vh));MO.hw.style.transform=`translate3d(0,${-e*6}vh,0) scale(${1-e*.08})`;MO.hw.style.opacity=String(1-e*.65)}
  hs.forEach(([h,t])=>{const p=moEase(moClamp((vh-t)/(vh*.3)));h.querySelectorAll('.wi').forEach((w,k)=>{const pk=moClamp(p*1.25-k*.1);w.style.transform=pk>=1?'':`translate3d(0,${(1-pk)*70}%,0) scaleY(${.55+.45*pk})`})});
  its.forEach(([el,t])=>{const p=moEase(moClamp((vh-t)/(vh*.3)-(el.__lag||0)));
    if(p>=1){el.style.transform='';el.style.opacity='';return}
    el.style.transform=el.__sc?`translate3d(0,${(1-p)*50}px,0) scale(${.94+.06*p})`:`translate3d(0,${(1-p)*40}px,0)`;el.style.opacity=String(.55+.45*p)})}
addEventListener('scroll',()=>{if(!MO.q){MO.q=true;requestAnimationFrame(moTick)}},{passive:true});
addEventListener('resize',()=>{if(innerWidth===MO.W)return;MO.W=innerWidth;moPin();moTick()});
addEventListener('hashchange',()=>setTimeout(reveal,120));addEventListener('load',reveal);document.fonts?.ready?.then(()=>{moPin();moTick()});
// editorial motion: giant section words, accordion, expanding panels, wayfinding frame
const KW={projects:'Projects',arch:'Architecture',impact:'Impact',hire:'For recruiters',work:'Since 2023',ai:'AI',lessons:'Lessons',stack:'Toolkit',vision:'Next',teaching:'Teaching'};
function kwords(){document.querySelectorAll('.kword').forEach(k=>k.remove());requestAnimationFrame(reveal);if(EDIT)return;
  Object.entries(KW).forEach(([id,w],n)=>{const sec=document.getElementById(id),wrap=sec?.querySelector(':scope>.wrap')||sec?.querySelector('.wrap');if(!wrap)return;
    wrap.insertAdjacentHTML('afterbegin',`<div class="kword" aria-hidden="true"><span class="kn">${String(n+1).padStart(2,'0')}</span><span class="kt">${esc(w)}</span></div>`)})}
document.addEventListener('click',e=>{if(e.target.closest('[data-pall]')){PALL=true;document.querySelectorAll('#cards>.card[hidden]').forEach(c=>c.hidden=false);$('#cardsAdd').innerHTML=pBtn();$('#pLive').textContent='Showing all '+document.querySelectorAll('#cards>.card').length+' projects.';reveal();return}
 if(e.target.closest('[data-pless]')){PALL=false;const cs=[...document.querySelectorAll('#cards>.card')];cs.forEach((c,i)=>c.hidden=i>=PSHOW);$('#cardsAdd').innerHTML=pBtn();const last=cs[PSHOW-1]||$('#projects');const r=last.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)last.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});$('#cardsAdd button')?.focus({preventScroll:true});$('#pLive').textContent='Showing the first '+PSHOW+' projects.';reveal();return}});
document.addEventListener('click',e=>{const t=e.target.closest('#jobs .jt,#jobs .job:not(.edu):not(.next)>h3');if(!t||EDIT)return;const j=t.closest('.job');const o=!j.classList.contains('open');j.classList.toggle('open',o);{const ix=[...document.querySelectorAll('#jobs .job:not(.edu):not(.next)')].indexOf(j);o?JCLOSED.delete(ix):JCLOSED.add(ix)}j.querySelector('.jt')?.setAttribute('aria-expanded',o)});
const vf=document.createElement('div');vf.className='vframe';vf.setAttribute('aria-hidden','true');vf.innerHTML='<span class="vlab"></span><span class="vnum"></span>';document.body.append(vf);
const vObs=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const id=e.target.id,k=Object.keys(KW).indexOf(id);
  vf.querySelector('.vlab').textContent=KW[id]||(id==='top'?'Shad Reza':id==='build'?'Live build':id==='approach'?'Approach':id==='contact'?'Contact':'');vf.querySelector('.vnum').textContent=k>=0?String(k+1).padStart(2,'0'):''}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('#main>section,#main>header,#contact').forEach(el=>vObs.observe(el));

// copy summary
const summary=()=>{const H=D.hire;return [`${D.name}: ${D.role}`,plain(H.where),'',`Target roles: ${H.roles.join(', ')}`,'','Top results:',...H.wins.map(w=>'- '+plain(w)),'',`Core skills: ${H.skills.join(', ')}`,'',...((D.education||[]).length?['Education: '+D.education.map(e=>`${plain(e.h)}, ${plain(e.o)} (${plain(e.when)})`).join('; '),'']:[]),...((D.aiTech||[]).length?['How I work with AI: '+D.aiTech.map(x=>plain(x.h)).join(', '),'']:[]),`Portfolio: ${location.href.split('#')[0]}`,`Email: ${D.email}`,...D.links.map(l=>`${l.l}: ${l.u}`)].join('\n')};
document.addEventListener('click',async e=>{if(!e.target.closest('#cpSum'))return;const m=$('#cpMsg');
  try{await navigator.clipboard.writeText(summary());m.textContent='Copied. Paste it anywhere.'}catch{$('#jt').value=summary();jd.showModal();m.textContent=''}});

// editing
document.addEventListener('input',e=>{const el=e.target.closest('[data-k]');if(!el||!EDIT)return;
  const txt=(el.innerText??el.textContent).replace(/\n+$/,''),k=el.dataset.kind;
  set(el.dataset.k,k==='a'?txt.split(',').map(s=>s.trim()).filter(Boolean):k==='n'?(parseFloat(txt)||0):txt);dirty(true)});
document.addEventListener('focusout',e=>{const el=e.target.closest?.('[data-k$=".id"]');if(el&&EDIT){const p=el.dataset.k;set(p,slug(get(p)));render()}});
document.addEventListener('keydown',e=>{const el=e.target.closest?.('[data-k]');if(el&&e.key==='Enter'&&el.dataset.kind!=='r'){e.preventDefault();el.blur()}});
document.addEventListener('click',e=>{
  const f=e.target.closest('[data-f]');if(f){FILTER=f.dataset.f;document.querySelectorAll('#filters button').forEach(b=>b.setAttribute('aria-pressed',b===f));
    document.querySelectorAll('.grp').forEach((g,i)=>{const on=FILTER==='All'||D.stack[i].g===FILTER;g.classList.toggle('dim',!on);g.classList.remove('hit');if(on&&FILTER!=='All'){void g.offsetWidth;g.classList.add('hit')}});return}
  const b=e.target.closest('[data-act]');if(!b||!EDIT)return;
  const lp=b.dataset.l,L=lp?get(lp):null,i=+b.dataset.i,a=b.dataset.act;
  if(a==='up'&&L&&i>0)[L[i-1],L[i]]=[L[i],L[i-1]];
  else if(a==='down'&&L&&i<L.length-1)[L[i+1],L[i]]=[L[i],L[i+1]];
  else if(a==='del'&&L)L.splice(i,1);
  else if(a==='add'&&L){const t=structuredClone(NEW[lp.split('.').pop()]??'New item');if(lp==='projects')t.id='project-'+(L.length+1);L.push(t)}
  else if(a==='now')D.jobs[i].now=!D.jobs[i].now;
  else if(a==='side')D.jobs[i].side=!D.jobs[i].side;
  else if(a==='feat')D.projects[i].f=!D.projects[i].f;
  else if(a==='state'){const o=['done','now',''];D.path[i].s=o[(o.indexOf(D.path[i].s)+1)%3]}
  else return;
  dirty(true);render();
});
const dirty=v=>{DIRTY=v;bar()};
function bar(){
  $('#kOpen').hidden=EDIT;
  $('#bar').classList.toggle('on',CAN&&UNLOCKED);
  $('#bEdit').hidden=EDIT;$('#bJson').hidden=!EDIT;$('#bCancel').hidden=!EDIT;$('#bPub').hidden=!EDIT;$('#bRev').hidden=!EDIT||!SAMPLE;$('#bAsk').hidden=!EDIT||!SAMPLE;
  $('#msg').textContent=EDIT?(DIRTY?'Unsaved changes':'Editing'):'';
  try{ownerTools()}catch{}
}
const clean=d=>{const c=structuredClone(d);
  c.jobs.forEach(j=>j.li=j.li.filter(s=>String(s).trim()));
  c.projects.forEach(p=>{p.id=slug(p.id||p.h);['built','lessons'].forEach(k=>p[k]=(p[k]||[]).filter(s=>String(s).trim()))});
  return c};
const doc=()=>'<!DOCTYPE html>\n<html lang="en">\n<head>\n<script type="text/plain" id="head">'+HEAD+'<\/script>\n'+HEAD+'\n<style id="css">'+CSS+'</style>\n</head>\n<body>\n<template id="shell">'+SHELL+'</template>\n<script type="application/json" id="data">'+JSON.stringify(clean(D),null,1).replace(/</g,'\\u003c')+'<\/script>\n<script id="app">'+APP+'<\/script>\n</body>\n</html>\n';
$('#bEdit').addEventListener('click',()=>{EDIT=true;render();$('[data-k]')?.focus()});
$('#bCancel').addEventListener('click',()=>{const c=$('#bCancel');if(DIRTY&&!c.dataset.sure){c.dataset.sure=1;c.textContent='Discard changes?';return}
  delete c.dataset.sure;c.textContent='Cancel';D=structuredClone(ORIG);EDIT=false;dirty(false);render()});
$('#bPub').addEventListener('click',async()=>{
  if(!ART){$('#msg').textContent='Publishing isn\'t available here';return}
  const html=doc();$('#msg').textContent='Publishing…';$('#bPub').disabled=true;EDIT=false;
  try{await ART.publish(html);$('#msg').textContent='Published'}
  catch(err){EDIT=true;const c=String(err?.code||err?.message||err);
    $('#msg').textContent=/conflict/.test(c)?'Someone else published first; reloading':/not_(granted|writer)/.test(c)?'Only the page owner can publish':'Couldn\'t publish, try again'}
  finally{$('#bPub').disabled=false}
});
const jd=$('#jd');
$('#bJson').addEventListener('click',()=>{$('#jt').value=JSON.stringify(D,null,2);jd.showModal()});
$('#jClose').addEventListener('click',()=>jd.close());
$('#jCopy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#jt').value);$('#jCopy').textContent='Copied'}catch{$('#jt').select();$('#jCopy').textContent='Select all and copy'}});
$('#jApply').addEventListener('click',()=>{try{const n=JSON.parse($('#jt').value);if(!n||!Array.isArray(n.projects))throw 0;D=n;dirty(true);jd.close();render()}catch{$('#jApply').textContent='Not valid JSON for this page'}});

// review with Claude: self-improvement loop
const rv=$('#rv');let SUG=[];
$('#bRev').addEventListener('click',()=>rv.showModal());
$('#rvClose').addEventListener('click',()=>rv.close());
const showRv=r=>{
  const body=$('#rvBody');body.textContent='';
  const h=document.createElement('div');
  const sc=document.createElement('p');sc.className='score';sc.textContent=(r.score??'?')+'/100';
  const sm=document.createElement('p');sm.textContent=r.summary||'';h.append(sc,sm);body.append(h);
  if(r.questions?.length){const q=document.createElement('div');q.className='sg';const t=document.createElement('b');t.textContent='Facts Claude needs from you';const ul=document.createElement('ul');
    r.questions.slice(0,8).forEach(x=>{const li=document.createElement('li');li.textContent=x;ul.append(li)});q.append(t,ul);body.append(q)}
  SUG.forEach((s,n)=>{const d=document.createElement('div');d.className='sg';
    const sml=document.createElement('small');sml.textContent=s.path;
    const why=document.createElement('p');why.textContent=s.why||'';
    const nv=document.createElement('div');nv.className='nv';nv.textContent=s.value;
    const bt=document.createElement('button');bt.type='button';bt.textContent=s.done?'Applied':'Apply';bt.disabled=!!s.done;bt.dataset.sg=n;
    d.append(sml,why,nv,bt);body.append(d)});
  $('#rvAll').hidden=!SUG.some(s=>!s.done);
};
const applySg=n=>{const s=SUG[n];if(!s||s.done)return;set(s.path,s.value);s.done=true;dirty(true);render()};
$('#rvBody').addEventListener('click',e=>{const b=e.target.closest('[data-sg]');if(b){applySg(+b.dataset.sg);b.textContent='Applied';b.disabled=true;$('#rvAll').hidden=!SUG.some(s=>!s.done)}});
$('#rvAll').addEventListener('click',()=>{SUG.forEach((s,n)=>applySg(n));showRv(LAST)});
let LAST={};
$('#rvGo').addEventListener('click',async()=>{
  if(!SAMPLE)return;const go=$('#rvGo');go.disabled=true;go.textContent='Reviewing…';
  $('#rvBody').textContent='Claude is reading the whole page. This can take a minute.';
  const prompt=`You review personal portfolio websites for hiring managers. This portfolio belongs to a DevOps and cloud engineer who wants to be hired fast, especially by employers in Saudi Arabia and the GCC, for DevOps, cloud, platform and SRE roles.
The page content is the JSON below. Find the changes that would most raise the chance of an interview: clearer outcomes, stronger first impression, tighter wording, consistent numbers, recruiter keywords, and gaps a hiring manager would notice.
Hard rules:
- Never invent facts, numbers, employers, dates, certifications, clients or results. Only reword what is already there, reorder words, or cut.
- If a fix needs a fact that is not in the JSON, put it in "questions" instead.
- Each suggestion's "path" must be a dot path to an existing string field in the JSON (array indexes as numbers, for example projects.2.p or hire.wins.0). Keep **bold** markers where numbers are bold.
- Plain, confident English. No buzzwords, no emoji.
Return only JSON: {"score": 0-100, "summary": "two sentences on how the page reads to a hiring manager", "suggestions": [{"path": "...", "why": "one sentence", "value": "the new text"}], "questions": ["..."]}. At most 12 suggestions, most valuable first.
PAGE JSON:
${JSON.stringify(D)}`;
  try{const r=await SAMPLE.json(prompt,{modelTier:'complex',cache:false});LAST=r||{};
    SUG=(Array.isArray(r?.suggestions)?r.suggestions:[]).filter(s=>s&&typeof s.path==='string'&&typeof s.value==='string'&&typeof get(s.path)==='string'&&s.value.trim()&&s.value!==get(s.path)).slice(0,12);
    showRv(LAST)}
  catch(err){const c=String(err?.code||'');$('#rvBody').textContent=c==='rate_limited'?'Claude is busy right now. Try again in a few minutes.':c==='not_granted'?'Reviews aren\'t allowed on this page view.':'The review didn\'t come back. Try again.'}
  finally{go.disabled=false;go.textContent='Run review again'}
});

// Tell Claude a change: speak or type, Claude drafts edits from your words only, you apply them
let ASK=[],REC=null;
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const askSt=t=>{$('#askSt').textContent=t||''};
$('#askMic').innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 2m0 3a3 3 0 0 1 3 -3h0a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3h0a3 3 0 0 1 -3 -3z"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M8 21l8 0"/><path d="M12 17l0 4"/></svg>';
$('#askMic').hidden=!SR;
$('#askMic').addEventListener('click',()=>{
  if(REC){REC.stop();return}
  try{REC=new SR();REC.lang=navigator.language||'en-US';REC.interimResults=true;REC.continuous=true;
    const base=$('#askT').value.trim();let fin='';
    REC.onresult=e=>{let im='';for(let k=e.resultIndex;k<e.results.length;k++){const r=e.results[k];if(r.isFinal)fin+=r[0].transcript+' ';else im+=r[0].transcript}
      $('#askT').value=[base,fin+im].filter(Boolean).join(' ').trim()};
    REC.onerror=e=>{askSt(e.error==='not-allowed'||e.error==='service-not-allowed'?'The microphone isn\'t allowed here. Use your keyboard\'s mic button to dictate instead.':'Voice input stopped. Try again, or type.')};
    REC.onend=()=>{REC=null;$('#askMic').classList.remove('on');$('#askMic').setAttribute('aria-pressed','false');if(!$('#askSt').textContent.startsWith('The mic'))askSt('')};
    REC.start();$('#askMic').classList.add('on');$('#askMic').setAttribute('aria-pressed','true');askSt('Listening… tap the mic again to stop.')}
  catch{REC=null;askSt('Voice input isn\'t available here. Use your keyboard\'s mic button to dictate instead.')}});
$('#bAsk').addEventListener('click',()=>{askSt('');$('#ask').showModal();setTimeout(()=>$('#askT').focus(),0)});
$('#askClose').addEventListener('click',()=>{if(REC)REC.stop();$('#ask').close()});
const parentOf=p=>{const ks=p.split('.'),last=ks.pop();return {o:ks.length?get(ks.join('.')):D,last}};
const okChange=c=>{if(!c||typeof c.path!=='string'||!/^[A-Za-z0-9_.]+$/.test(c.path)||c.value===undefined)return false;
  const {o,last}=parentOf(c.path);if(!o||typeof o!=='object')return false;
  if(Array.isArray(o)){const n=+last;if(!Number.isInteger(n)||n<0||n>o.length)return false}
  const old=get(c.path);if(old!==undefined&&old!==null){if(typeof old==='string'&&typeof c.value!=='string')return false;if(Array.isArray(old)!==Array.isArray(c.value))return false}
  return JSON.stringify(c.value)!==JSON.stringify(old)};
const showAsk=r=>{const body=$('#askBody');body.textContent='';
  if(r.summary){const p=document.createElement('p');p.textContent=r.summary;body.append(p)}
  if(r.questions?.length){const q=document.createElement('div');q.className='sg';const t=document.createElement('b');t.textContent='Claude needs these facts from you';const ul=document.createElement('ul');
    r.questions.slice(0,6).forEach(x=>{const li=document.createElement('li');li.textContent=String(x);ul.append(li)});q.append(t,ul);body.append(q)}
  if(!ASK.length&&!r.questions?.length){const p=document.createElement('p');p.textContent='No changes came back. Try saying it another way.';body.append(p)}
  ASK.forEach((c,n)=>{const d=document.createElement('div');d.className='sg';
    const sml=document.createElement('small');sml.textContent=(get(c.path)===undefined?'Add: ':'Change: ')+c.path;
    const why=document.createElement('p');why.textContent=c.why||'';
    const nv=document.createElement('div');nv.className='nv';nv.textContent=typeof c.value==='string'?c.value:JSON.stringify(c.value,null,1).slice(0,900);
    const bt=document.createElement('button');bt.type='button';bt.textContent=c.done?'Applied':'Apply';bt.disabled=!!c.done;bt.dataset.ak=n;
    d.append(sml,why,nv,bt);body.append(d)});
  $('#askAll').hidden=!ASK.some(c=>!c.done)};
const applyAsk=n=>{const c=ASK[n];if(!c||c.done||!okChange(c))return;set(c.path,structuredClone(c.value));c.done=true;dirty(true);render()};
$('#askBody').addEventListener('click',e=>{const b=e.target.closest('[data-ak]');if(b){applyAsk(+b.dataset.ak);b.textContent='Applied';b.disabled=true;$('#askAll').hidden=!ASK.some(c=>!c.done)}});
$('#askAll').addEventListener('click',()=>{ASK.forEach((c,n)=>applyAsk(n));$('#askBody').querySelectorAll('[data-ak]').forEach(b=>{b.textContent='Applied';b.disabled=true});$('#askAll').hidden=true});
$('#askGo').addEventListener('click',async()=>{const said=$('#askT').value.trim();if(!said){askSt('Say or type a change first.');return}
  if(!SAMPLE)return;if(REC)REC.stop();const go=$('#askGo');go.disabled=true;go.textContent='Drafting…';askSt('Claude is turning your words into edits.');$('#askBody').textContent='';
  const prompt=`You edit the content of a personal portfolio website. The owner, a DevOps and cloud engineer, has said or typed the change below. Turn it into precise edits to the page JSON.
Rules:
- Use only facts the owner states in their words or that are already in the JSON. Never invent numbers, employers, dates, clients, tools or results. If the change needs a fact they didn't give, ask for it in "questions" instead of guessing.
- Each change has "path": a dot path into the JSON (array indexes as numbers, for example projects.7.sum or projects.7.built.2). To add an item to a list, use the next index (the list's current length). To add a field to an object, use a new key that matches how sibling objects name it.
- "value" is the full new value for that path: a string, number, boolean, list or object. A new list item must follow the shape of the other items in that list. Keep **bold** markers around key numbers, as the page does.
- Keep the owner's meaning. Write plain, confident English, no buzzwords, no emoji. Speech-to-text may contain errors; fix obvious ones.
- To reorder a list, give the whole reordered list as one change on the list's path.
Return only JSON: {"summary":"one sentence on what you'll change","changes":[{"path":"...","value":...,"why":"one short sentence"}],"questions":["..."]}. At most 15 changes.
THE OWNER SAID:
${said}
PAGE JSON:
${JSON.stringify(D)}`;
  try{const r=await SAMPLE.json(prompt,{modelTier:'complex',cache:false});
    ASK=(Array.isArray(r?.changes)?r.changes:[]).filter(okChange).slice(0,15);askSt('');showAsk(r||{})}
  catch(err){const c=String(err?.code||'');askSt(c==='rate_limited'?'Claude is busy right now. Try again in a few minutes.':'The draft didn\'t come back. Try again.')}
  finally{go.disabled=false;go.textContent='Draft the changes'}});

function openEditLink(){if(!CAN)return;history.replaceState(null,'',location.pathname+location.search);PREVH='';UNLOCKED=true;EDIT=true;render()}
addEventListener('hashchange',()=>{if(location.hash==='#edit')openEditLink()});
// owner-only editing, no visible entry: long-press the copyright line for 1 second (works only for the signed-in owner; publishing is owner-only on the server)
let lp=0;
document.addEventListener('pointerdown',e=>{if(!CAN||!e.target.closest('.copy'))return;clearTimeout(lp);lp=setTimeout(()=>{UNLOCKED=true;EDIT=true;render()},1000)});
['pointerup','pointercancel','pointerleave'].forEach(t=>document.addEventListener(t,()=>clearTimeout(lp)));
const hot=window.claude?.hot;
hot?.snapshot?.(()=>EDIT&&DIRTY?{edit:1,data:D}:{});
const start=s=>{if(s&&s.edit&&s.data){D=s.data;EDIT=true;DIRTY=true;UNLOCKED=true}buildArt();wasDetail=cur()>=0;if(wasDetail)lastI=cur();render();onScroll();if(wasDetail)detailMotion()};
hot?.ready?hot.ready(start):start(hot?.data??{});

(async()=>{try{
  const u=await window.claude?.use?.('user');CAN=!!(u&&await u.canEdit());
  if(CAN){ART=await window.claude.use('artifact');SAMPLE=await window.claude.use('sample')}
  CAN=CAN&&!!ART;bar();
  if(CAN&&location.hash==='#edit')openEditLink();
}catch{}})();
addEventListener('claude:export',e=>e.detail?.setRows?.('#cards',D.projects.map(p=>({Project:p.h,Result:p.k,Context:p.m,Summary:p.p,Stack:p.t.join(', '),'Case study':'#p-'+pid(p)}))));
}
