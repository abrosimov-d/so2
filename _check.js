
"use strict";
/* ============ КОНТЕНТ ============ */
const RAR={rare:{c:"#4b69ff",n:"Редкое",ch:60,p:[20,60]},epic:{c:"#8847ff",n:"Эпическое",ch:25,p:[120,350]},
  legendary:{c:"#d32ce6",n:"Легендарное",ch:10,p:[600,1400]},arcane:{c:"#eb4b4b",n:"Арканное",ch:4,p:[1800,4000]},
  gold:{c:"#ffd700",n:"Золотое",ch:1,p:[7000,18000]}};
const SVG2={gun:'<svg viewBox="0 0 40 30"><polygon points="28,4 34,6 33,24 26,26" fill="currentColor"/><rect x="10" y="12" width="16" height="5" rx="1.5" fill="currentColor"/><circle cx="22" cy="17" r="3" fill="#0d1220" stroke="currentColor" stroke-width="1.4"/></svg>',
  awm:'<svg viewBox="0 0 46 30"><rect x="4" y="14" width="26" height="4" rx="1.5" fill="currentColor"/><path d="M30 12c2 3 4 5 8 5" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="34" cy="17" r="3" fill="#0d1220" stroke="currentColor" stroke-width="1.4"/></svg>',
  usp:'<svg viewBox="0 0 34 30"><polygon points="24,5 30,7 29,24 22,26" fill="currentColor"/><rect x="8" y="13" width="14" height="5" rx="1.5" fill="currentColor"/></svg>',
  deagle:'<svg viewBox="0 0 38 30"><polygon points="26,5 33,7 32,25 24,27" fill="currentColor"/><rect x="9" y="14" width="16" height="5" rx="1.5" fill="currentColor"/></svg>',
  knife:'<svg viewBox="0 0 34 30"><path d="M6 27 L16 6c3 6 5 10 5 15 0 2 1 3 3 3" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M16 3c3 6 5 11 5 16" fill="none" stroke="#222940" stroke-width="1.3" stroke-linecap="round"/></svg>',
  gloves:'<svg viewBox="0 0 34 30"><path d="M10 8c2 4 6 5 10 5 3 0 5-1 6-3l2-1h4c2 0 3 1 3 3v8c0 2-1 3-3 3h-8c-2 0-3-1-3-3V13z" fill="currentColor" stroke="#0d1220" stroke-width="1"/></svg>',
  coin:'<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="#ffe9a8" stroke="#b98a2e" stroke-width="2"/><circle cx="12" cy="12" r="5" stroke="#b98a2e" stroke-width="1.4"/></svg>'};
const rTint=r=>RAR[r].c;
function svg(kind,color){const t=SVG2[kind]||SVG2.gun;return color?t.replace(/currentColor/g,color):t;}
const WIMG={"AKR":"img/akr.jpg","M4":"img/m4.jpg","M16":"img/m16.jpg","P90":"img/p90.jpg","FabM":"img/fabm.jpg","MP5":"img/mp5.jpg","SM1014":"img/sm1014.jpg","USP":"img/usp.jpg","Deagle":"img/deagle.jpg","AWM":"img/awm.jpg","Керамбит":"img/kerambit.jpg","Бабочка":"img/babochka.jpg","Штык-нож":"img/shtyk.jpg","Танто":"img/tanto.jpg","Кукри":"img/kukri.jpg","Перчатки":"img/gloves.jpg"};
const KIMG={gun:"img/akr.jpg",awm:"img/awm.jpg",usp:"img/usp.jpg",deagle:"img/deagle.jpg",knife:"img/kerambit.jpg",gloves:"img/gloves.jpg"};
const CIMG={s1a:"img/s1a.jpg",s1b:"img/s1b.jpg",s2a:"img/s2a.jpg",s2b:"img/s2b.jpg",s3a:"img/s3a.jpg",s3b:"img/s3b.jpg",free:"img/free.jpg"};
function art(weap,kind,color){const f=WIMG[weap]||KIMG[kind];return f?`<img class="wimg" src="${f}">`:svg(kind,color);}
function artC(id,a){const f=CIMG[id];return f?`<img class="wimg" src="${f}">`:svgCase(a||"#29e0ff");}

function svgCase(accent){const c=accent||"#29e0ff";
  return `<svg viewBox="0 0 60 44"><rect x="6" y="10" width="48" height="28" rx="6" fill="${c}" stroke="#0d1220" stroke-width="1.6"/><rect x="22" y="4" width="16" height="10" rx="3" fill="${c}"/><path d="M26 22h8M30 26h4" stroke="#0d1220" stroke-width="2"/></svg>`;}

function mkItem(id,kind,weap,skin,r){const rr=RAR[r];const p=rr.p[0]+Math.floor(Math.random()*(rr.p[1]-rr.p[0]+1));return {id,kind,weap,skin,r,p,rn:rr.n,ch:rr.ch,c:rr.c};}
function kof(w){return w==="AWM"?"awm":w==="USP"?"usp":w==="Deagle"?"deagle":w==="Керамбит"||w==="Бабочка"||w==="Штык-нож"||w==="Танто"||w==="Кукри"?"knife":w==="Перчатки"?"gloves":"gun";}
function caseItems(prefix,rare,epic,legendary,arcane,gold,kindG){
  const it=[];
  rare.forEach(([w,s])=>it.push(mkItem(prefix+"_"+w.toLowerCase(),kof(w),w,s,"rare")));
  epic.forEach(([w,s])=>it.push(mkItem(prefix+"_"+w.toLowerCase()+"_e",kof(w),w,s,"epic")));
  it.push(mkItem(prefix+"_leg",kof(legendary[0]),legendary[0],legendary[1],"legendary"));
  it.push(mkItem(prefix+"_arc",kof(arcane[0]),arcane[0],arcane[1],"arcane"));
  it.push(mkItem(prefix+"_g",kindG,gold[0],gold[1],"gold"));
  return it;}

const SEASONS=[
{acc:"#ff9a3c",id:"s1",name:"Сезон 1: Пробуждение",pr:[150,300],cases:[
 {id:"s1a",name:"Кейс «Пробуждение I»",price:150,items:caseItems("s1a",
   [["AKR","Пустынный камуфляж"],["M4","Родник"],["USP","Иней"],["MP5","Туман"]],
   [["M16","Рассвет"],["P90","Шторм"],["FabM","Зола"]],["AWM","Пробудись"],["Deagle","Царь горы"],["Керамбит","Заря утра"],"knife")},
 {id:"s1b",name:"Кейс «Пробуждение II»",price:300,items:caseItems("s1b",
   [["AKR","Степь"],["M4","Гроза"],["SM1014","Роса"],["USP","Пепел"]],
   [["M16","Полдень"],["P90","Вихрь"],["Deagle","Закат"]],["AWM","Сокол"],["MP5","Раскат"],["Бабочка","Начало"],"knife")}
]},
{acc:"#e84040",id:"s2",name:"Сезон 2: Хищники",pr:[450,650],cases:[
 {id:"s2a",name:"Кейс «Хищники I»",price:450,items:caseItems("s2a",
   [["AKR","Тигр"],["M4","Пума"],["USP","Клык"],["MP5","Шерсть"]],
   [["M16","Рысь"],["P90","Полосатый"],["FabM","След"]],["AWM","Тигрица"],["Deagle","Стальной клык"],["Перчатки","След в пыли"],"gloves")},
 {id:"s2b",name:"Кейс «Хищники II»",price:650,items:caseItems("s2b",
   [["AKR","Ночь"],["M4","Сабля"],["USP","Жало"],["SM1014","Прыжок"]],
   [["M16","Гепард"],["P90","Коготь"],["Deagle","Зверь"]],["AWM","Королева"],["MP5","Бросок"],["Танто","Лунный коготь"],"knife")}
]},
{acc:"#29e0ff",id:"s3",name:"Сезон 3: Неон",pr:[500,1000],cases:[
 {id:"s3a",name:"Кейс «Неон»",price:500,items:caseItems("s3a",
   [["AKR","Неоновая волна"],["MP5","Глитч"],["USP","Пиксель"],["FabM","Сетка"]],
   [["M4","Кибер-спорт"],["P90","Синтез"],["Deagle","Плазма"]],["AWM","Дракон"],["M16","Император"],["Керамбит","Нео-драйв"],"knife")},
 {id:"s3b",name:"Кейс «Неон II»",price:1000,items:caseItems("s3b",
   [["AKR","Искра"],["M4","Неон-сити"],["USP","Люмино"],["SM1014","Рефлекс"]],
   [["M16","Аргон"],["P90","Квант"],["Deagle","Нитро"]],["AWM","Гидра"],["MP5","Тесла"],["Кукри","Разряд"],"knife")}
]}];

const FREE_CASE={id:"free",name:"Бесплатный кейс",price:0,cooldown:180000,items:[
  mkItem("free_akr","gun","AKR","Базовый","rare"),mkItem("free_m4","gun","M4","Первый","rare"),
  mkItem("free_m16","gun","M16","Серый","rare"),mkItem("free_usp","usp","USP","Малый","rare"),
  mkItem("free_p90","gun","P90","Лёгкий","rare"),mkItem("free_mp5","gun","MP5","Тихий","rare"),
  mkItem("free_fab","gun","FabM","Дым","rare"),mkItem("free_dea","deagle","Deagle","Тёмный","rare"),
  mkItem("free_sm","gun","SM1014","Пыль","rare"),mkItem("free_awm","awm","AWM","Дальний","rare")]};
const allItems=SEASONS.flatMap(s=>s.cases.flatMap(c=>c.items));

/* ============ СОСТОЯНИЕ ============ */
const KEY="so2.v3";
let S=null;
function fresh(){return {gold:50000000000,inv:[],stats:{opened:0,spent:0,earned:0,best:"",rc:{rare:0,epic:0,legendary:0,arcane:0,gold:0},per:{s1:0,s2:0,s3:0},mile:{s1:[0,0,0],s2:[0,0,0],s3:[0,0,0]}},free:0,season:"s1",claimed:{s1:0,s2:0,s3:0}};}
function load(){try{const v=localStorage.getItem(KEY);const pv=v?JSON.parse(v):null;if(!S)S=pv||fresh();else if(pv){S=pv;}}catch(e){if(!S)S=fresh();}if(!S.inv)S.inv=[];if(!S.stats)S.stats=fresh().stats;if(!S.stats.rc)S.stats.rc={rare:0,epic:0,legendary:0,arcane:0,gold:0};if(!S.stats.per)S.stats.per={s1:0,s2:0,s3:0};if(!S.stats.mile)S.stats.mile={s1:[0,0,0],s2:[0,0,0],s3:[0,0,0]};if(S.season==null)S.season="s1";if(!S.claimed)S.claimed={s1:0,s2:0,s3:0};S.free=S.free||0;save();}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function seasonObj(){return SEASONS.find(s=>s.id===S.season)||SEASONS[0];}
function seasonLabel(s){return (s.name+":").split(":")[0].trim()+" · "+(s.name.split(": ")[1]||"");}
function findCase(id){if(id==="free")return FREE_CASE;return SEASONS.flatMap(s=>s.cases).find(c=>c.id===id)||null;}
const rarityRank=r=>({rare:1,epic:2,legendary:3,arcane:4,gold:5}[r]||0);

/* ============ ЗВУК ============ */
let AC=null,muted=false;
function audio(){if(muted)return null;if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){return null;}}if(AC&&AC.state==="suspended"){try{AC.resume();}catch(e){}}return AC;}
function beep(f,d,type,v,w){const a=audio();if(!a)return;const t=a.currentTime+(w||0);const o=a.createOscillator(),g=a.createGain();o.type=type||"sine";o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v||.12,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.02);}
function sTick(){beep(700+Math.random()*500,.04,"sine",.09);}
function sWin(r){const base=r==="gold"?523:r==="arcane"?440:330;[0,2,4,7].forEach((s,i)=>beep(base*1.0625**s,.1,"triangle",r==="gold"?.18:.13,i*.09));}
function sSell(){beep(1200,.06,"sine",.12);beep(1560,.09,"sine",.12,.05);}
function sErr(){beep(140,.14,"sawtooth",.12);}

/* ============ TOAST / MODAL ============ */
let toastTimer=null,lastSell=null;
function toast(msg,undo){const t=document.createElement("div");t.className="toast";
  t.innerHTML=msg+(typeof undo==="function"?"<button class=\"undo\" id=\"tu\">Вернуть</button>":"");
  $("#toasts").appendChild(t);clearTimeout(toastTimer);
  if(typeof undo==="function"){t.querySelector("#tu").onclick=()=>{undo();t.remove();};toastTimer=setTimeout(()=>{t.remove();lastSell=null;},5000);}
  else toastTimer=setTimeout(()=>t.remove(),4000);}
function modal(msg){return new Promise(res=>{const m=$("#modal");m.innerHTML=`<div class="modal"><p>${esc(msg)}</p><div class="row"><button class="btn" id="myes">Да</button><button class="btn alt" id="mno">Нет</button></div></div>`;m.classList.add("on");
  const done=v=>{m.classList.remove("on");m.innerHTML="";res(v);};
  m.querySelector("#myes").onclick=()=>done(true);m.querySelector("#mno").onclick=()=>done(false);
  m.addEventListener("click",e=>{if(e.target===m)done(false);});});}

/* ============ ДРОП ============ */
function wrand(rw){const t=rw.reduce((a,b)=>a+b[1],0);let r=Math.random()*t;for(const[k,w]of rw){if(r<w)return k;r-=w;}return rw[0][0];}
function rollDrop(cs){
  const isFree=cs&&cs.id==="free";
  const rw=isFree?[["rare",10],["epic",3]]:[["rare",60],["epic",25],["legendary",10],["arcane",4],["gold",1]];
  const r=wrand(rw);
  const pool=(cs||FREE_CASE).items.filter(i=>i.r===r);
  const it=pool.length?pool[Math.floor(Math.random()*pool.length)]:cs.items[0];
  const st=Math.random()<.1;const price=Math.round(it.p*(st?1.5:1));
  return {item:it,st,r,price,ts:Date.now()};}

/* ============ MISC ============ */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>Math.round(n).toLocaleString("ru-RU")+" ⛁";

/* ============ ШАПКА / НАВ ============ */
function renderGold(){$("#gold").textContent=money(S.gold).replace(" ⛁","");}
function renderNav(){const nav=$("#nav");if(nav._built)return;nav._built=true;
  [["cases","Кейсы"],["collections","Коллекции"],["inventory","Инвентарь"],["stats","Статистика"]].forEach(([k,lbl])=>{
    const b=document.createElement("button");b.textContent=lbl;b.dataset.pg=k;b.onclick=()=>showPage(k);nav.appendChild(b);});}
function showPage(k){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("on",p.id==="pg-"+k));
  document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("on",b.dataset.pg===k));
  void document.body.offsetWidth;
  if(k==="cases"){renderCases();renderContents();}else if(k==="collections"){renderCollections();}else if(k==="inventory"){renderInventory();}else if(k==="stats"){renderStats();}}
function setAcc(s){document.documentElement.style.setProperty("--accent",s.acc);}

/* ============ СЕЗОНЫ ============ */
function renderSeasons(el){const box=$(el);box.innerHTML="";
  SEASONS.forEach(s=>{const b=document.createElement("button");b.textContent=seasonLabel(s);b.classList.toggle("on",s.id===S.season);
    b.onclick=()=>{S.season=s.id;save();renderSeasons("#seasons");renderSeasons("#cseasons");renderCases();renderContents();renderCollections();setAcc(s);};
    box.appendChild(b);});}

/* ============ КЕЙСЫ ============ */
function renderCases(){const box=$("#cases");box.innerHTML="";
  const s=seasonObj();setAcc(s);
  s.cases.forEach(c=>{const d=document.createElement("div");d.className="case";
    d.innerHTML=`<div class="glow"></div><div class="art">${artC(c.id,s.acc)}</div><h3>${esc(c.name)}</h3><div class="price">${c.price>0?money(c.price):'<span style="color:var(--gold)">Бесплатно</span>'}<small>${c.price>0?"за открытие":"раз в 3 минуты"}</small></div>
      <div class="acts"><button class="btn" data-open="${c.id}">Открыть за ${c.price>0?money(c.price).replace(" ⛁",""):"0"}</button><button class="btn alt" data-quick="${c.id}">Быстро</button></div>`;
    box.appendChild(d);});
  const fb=$("#freeBox");fb.innerHTML=`<div class="case"><div class="glow"></div><div class="art">${artC("free","#ffd700")}</div><h3>Бесплатный кейс · раз в 3 мин</h3><div class="price"><span style="color:var(--gold)">0 ⛁</span><small>простое содержимое · чтобы не застрять на нуле</small></div>
    <div class="acts"><button class="btn" id="btnFree" disabled>Открыть бесплатно</button></div><div class="hint freet" id="freeTimer"></div></div>`;
  $("#btnFree").onclick=()=>{if(freeReady())openCase("free");else sErr();};
  box.onclick=e=>{
    const o=e.target.closest("[data-open]");const q=e.target.closest("[data-quick]");
    if(o){openCase(o.dataset.open);}else if(q){quickOpen(q.dataset.quick);}};
  updateFreeUI();}

function renderContents(){const box=$("#contents");box.innerHTML="";const s=seasonObj();
  s.cases.forEach(c=>{const d=document.createElement("div");d.className="case";
    d.innerHTML=`<h3 style="text-align:left">${esc(c.name)} — содержимое и шансы</h3><ul>${c.items.map(i=>`<li class="${i.r}"><span class="avatar">${art(i.weap,i.kind,i.c)}</span><div class="inv"><b>${esc(i.weap)} «${esc(i.skin)}»</b><small>${i.rn} · шанс ${i.ch}% · база ${money(i.p)}</small></div></li>`).join("")}</ul>`;
    box.appendChild(d);});
  const note=document.createElement("div");note.className="hint";
  note.innerHTML="Шансы честные и одинаковые для всех кейсов: редкое 60% · эпик 25% · легенда 10% · аркан 4% · золото 1%. У каждого выпавшего предмета шанс 10% версии StatTrack (цена ×1,5).";
  box.appendChild(note);}

function freeReady(){return S.free<=Date.now();}
function updateFreeUI(){const t=$("#freeTimer");const b=$("#btnFree");
  if(!t||!b)return;if(freeReady()){t.className="hint freet ready";t.textContent="бесплатный кейс готов";b.disabled=false;}
  else{const left=Math.max(0,Math.ceil((S.free-Date.now())/1000));t.className="hint freet";
    t.textContent="беспл. кейс: "+Math.floor(left/60)+":"+String(left%60).padStart(2,"0");b.disabled=true;}
  $("#freeInfo").textContent=freeReady()?"беспл. кейс: готов":"беспл. кейс: таймер";}

/* ============ ОТКРЫТИЕ ============ */
let busy=false,cur=null,rafId=null,lastIdx=0;
function resetBusy(){busy=false;}
function beginOpen(id){
  if(busy)return false;const cs=findCase(id);if(!cs)return false;
  if(cs.id==="free"&&!freeReady()){sErr();toast("Бесплатный кейс ещё не готов — таймер на кнопке.",false);return false;}
  const price=cs.price||0;
  if(price>0&&S.gold<price){sErr();toast("Не хватает золота для открытия",false);return false;}
  busy=true;cur={cs,price};
  if(price>0){S.gold-=price;S.stats.spent+=price;}
  S.stats.opened++;S.stats.per[S.season]=(S.stats.per[S.season]||0)+1;
  if(cs.id==="free")S.free=Date.now()+FREE_CASE.cooldown;
  cur.drop=rollDrop(cur.cs);
  save();renderGold();updateFreeUI();return true;}

function award(d){S.inv.push({iid:d.item.id,st:d.st,ts:d.ts,price:d.price,kind:d.item.kind,weap:d.item.weap,skin:d.item.skin,r:d.item.r,sn:d.item.sn});
  S.stats.rc[d.item.r]=(S.stats.rc[d.item.r]||0)+1;
  if(!S.stats.best||rarityRank(d.item.r)>rarityRank((S.stats.best.split("|")[1]||"")))S.stats.best=d.item.weap+" «"+d.item.skin+"»|"+d.item.r;
  checkMilestones();checkCollection(d);save();}
function checkMilestones(){const k=S.season;const p=S.stats.per[k]||0;S.stats.mile[k]=S.stats.mile[k]||[];const rw=[300,800,2000];
  [10,25,50].forEach((t,i)=>{if(p>=t&&!S.stats.mile[k][i]){S.stats.mile[k][i]=1;S.gold+=rw[i];toast("Веха «"+seasonLabel(seasonObj())+"» — "+t+" открытий: +"+rw[i]+" золота",false);sWin("arcane");}});
  save();}
function checkCollection(d){const s=seasonObj();const ids=s.cases.flatMap(c=>c.items.map(i=>i.id));
  const owned=new Set(S.inv.map(x=>x.iid));const got=ids.filter(i=>owned.has(i)).length;
  if(got>=ids.length&&!S.claimed[s.id]){S.claimed[s.id]=1;S.gold+=2000;save();toast("Коллекция «"+seasonObj().name.split(": ")[1]+"» собрана! +2000 золота",sSell);sWin("gold");}}

function quickOpen(id){if(!beginOpen(id)){return;}if(!cur){setTimeout(()=>busy=false,0);return;}
  const d=cur.drop;cur=null;setTimeout(()=>busy=false,0);award(d);showResult(d);}

function openCase(id){
  if(!beginOpen(id))return;
  const cs=cur.cs,d=cur.drop;
  const N=60;const WIDX=48+Math.floor(Math.random()*4);
  const rl=$("#rl");rl.classList.add("on");void rl.offsetWidth;
  const vw=$("#tapeViewport");const cw=66;const P=vw.clientWidth/2||260;
  const tape=$("#tape");tape.innerHTML="";const pool=cs.items.slice();
  for(let i=0;i<N;i++){const it=i===WIDX?d.item:pool[Math.floor(Math.random()*pool.length)];
    const cd=document.createElement("div");cd.className="cd"+(i===WIDX?" winner":"");cd.innerHTML=`<div class="v">${art(it.weap,it.kind,it.c)}</div><b>${esc(it.weap)} «${esc(it.skin)}»</b>`;tape.appendChild(cd);}
  const off=(Math.random()*2-1)*.35;
  const winnerCenter=WIDX*cw+cw/2+off*cw;
  const TxF=P-winnerCenter;const scroll=3400+Math.random()*400;const Tx0=TxF+scroll;
  const dur=5500;let start=null;
  function easeAt(x){if(x<=0)return 0;if(x>=1)return 1;let t=.5,lo=0,hi=1;
    for(let k=0;k<14;k++){const bx=3*(1-t)*(1-t)*t*.1+3*(1-t)*t*t*.15+t*t*t;if(bx<x)lo=t;else hi=t;t=(lo+hi)/2;}
    return 3*(1-t)*(1-t)*t*.75+3*(1-t)*t*t*1+t*t*t;}
  $("#rlClose").disabled=false,lastIdx=0;
  $("#rlClose").onclick=()=>{if(rafId){cancelAnimationFrame(rafId);rafId=null;}ilDone();};
  $("#rlHead").textContent="Открываю: "+cs.name+" — результат выбран, лента остановится на нём";
  const gl=$("#rglow");
  function frame(now){if(!start)start=now;const x=(now-start)/dur;const y=easeAt(Math.min(x,1));
    const tx=Tx0+(TxF-Tx0)*y;tape.style.transform=`translateX(${tx.toFixed(1)}px)`;
    const idx=Math.floor((P-tx)/cw);if(idx>lastIdx){lastIdx=idx;if(!muted)sTick();}
    gl.style.opacity=(y**.4).toFixed(2);gl.style.background=d.item.c;
    if(x>=1){frameDone(d);return;}rafId=requestAnimationFrame(frame);}
  rafId=requestAnimationFrame(frame);}
function ilDone(){/* закрытие вручную: результат уже определён и ниже НЕ выдан — выдаём, чтобы дроп не терялся */if(cur){award(cur.drop);cur=null;}busy=false;if(rafId){cancelAnimationFrame(rafId);rafId=null;}$("#rl").classList.remove("on");$("#tape").innerHTML="";showPage("cases");renderInventory();}
function frameDone(d){rafId=null;busy=false;const rl=$("#rl");rl.classList.remove("on");$("#tape").innerHTML="";
  award(d);showResult(d);cur=null;}

/* ============ РЕЗУЛЬТАТ ============ */
let curRes=null;
function showResult(d){$("#resCard").classList.toggle("gold",d.item.r==="gold");
  $("#resArt").innerHTML=`<div class="av">${art(d.item.weap,d.item.kind,d.item.c)}</div>`;
  $("#resName").textContent=d.item.weap+" «"+d.item.skin+"»"+(d.st?" · StatTrack":"");
  $("#resSub").textContent=RAR[d.item.r].n+" · шанс "+RAR[d.item.r].ch+"%"+(d.st?" (×1,5)":"");
  $("#resPrice").textContent=money(d.price);$("#rSellP").textContent=money(d.price);
  $("#rSell").onclick=async()=>{const ok=await modal("Продать «"+d.item.weap+" «"+d.item.skin+"»» за "+money(d.price)+"? Предмет уйдёт из инвентаря.");if(ok&&S.inv.length){const it=S.inv[S.inv.length-1];S.inv.pop();S.gold+=it.price;S.stats.earned+=it.price;save();renderGold();renderInventory();hideResult();lastSell={gold:it.price,inst:[it],kind:"single"};toast("Продано за "+money(it.price),undoSell);sSell();}};
  $("#rKeep").onclick=()=>hideResult();
  $("#rAgain").onclick=()=>{hideResult();showPage("cases");};
  $("#res").classList.add("on");if(d.item.r==="gold"){goldFx();sWin("gold");}else sWin(d.item.r);}
function hideResult(){$("#res").classList.remove("on");}
function goldFx(){$("#goldFx").classList.add("on");const fx=$("#goldFx");fx.innerHTML="";
  for(let i=0;i<46;i++){const sp=document.createElement("span");sp.style.left=Math.random()*100+"vw";sp.style.animationDuration=(1.4+Math.random()*1.2)+"s";sp.style.background=(i%2)?"#ffe8a0":"#ffd700";fx.appendChild(sp);}
  shake();setTimeout(()=>$("#goldFx").classList.remove("on"),3200);}
function shake(){document.body.classList.add("shk");setTimeout(()=>document.body.classList.remove("shk"),400);}

/* ============ ПРОДАЖА ============ */
function undoSell(){if(!lastSell)return;lastSell.inst.forEach(x=>S.inv.push(x));S.gold-=lastSell.gold;S.stats.earned-=lastSell.gold;save();renderGold();renderInventory();lastSell=null;toast("Возврат выполнен",false);}
async function sellRarity(r){const items=S.inv.filter(x=>x.r===r);if(!items.length){sErr();toast("Нет предметов этой редкости",false);return;}
  const sum=items.reduce((a,x)=>a+x.price,0);const cnt=items.length;
  const ok=await modal("Продать все «"+RAR[r].n+"» — "+cnt+" шт. — за "+money(sum)+"?");
  if(!ok)return;const inst=items.slice();
  S.inv=S.inv.filter(x=>x.r!==r);S.gold+=sum;S.stats.earned+=sum;save();renderGold();renderInventory();
  lastSell={gold:sum,inst,kind:"bulk",r};toast("Продано "+cnt+" "+RAR[r].n.toLowerCase()+" за "+money(sum),undoSell);sSell();}

/* ============ ИНВЕНТАРЬ ============ */
function renderInventory(){const g=$("#invGrid");g.innerHTML="";
  const f=$("#fRarity").value;const sort=$("#fSort").value;
  let list=S.inv.slice();if(f!=="all")list=list.filter(x=>x.r===f);
  list.sort((a,b)=>{if(sort==="new")return b.ts-a.ts;if(sort==="expensive")return b.price-a.price;return rarityRank(b.r)-rarityRank(a.r);});
  $("#invCount").textContent=list.length;
  $("#invWorth").textContent=list.reduce((a,x)=>a+x.price,0).toLocaleString("ru-RU");
  g.innerHTML=list.map(x=>`<div class="invCard" data-ts="${x.ts}"><div class="avatar">${art(x.weap,x.kind,x.c||rTint(x.r))}</div><div class="inv"><b class="${x.r}">${esc(x.weap)} «${esc(x.skin)}»${x.st?" <span class=statTrack>StatTrk</span>":""}</b><small>${esc(x.rn?x.rn:RAR[x.r].n)} · ${money(x.price)}</small></div>
    <button class="btn alt sell1" data-st="${x.ts}" style="font-size:11px;padding:5px 9px">Продать</button></div>`).join("");
  g.querySelectorAll(".sell1").forEach(async b=>{b.onclick=async()=>{
    const ts=Number(b.dataset.ts);const it=S.inv.find(x=>x.ts===ts);if(!it)return;
    const ok=await modal("Продать «"+it.weap+" «"+it.skin+"»» за "+money(it.price)+"?");
    if(!ok)return;S.inv=S.inv.filter(x=>x.ts!==ts);S.gold+=it.price;S.stats.earned+=it.price;save();renderGold();renderInventory();
    lastSell={gold:it.price,inst:[it],kind:"single"};toast("Продано за "+money(it.price),undoSell);sSell();};});}

/* ============ КОЛЛЕКЦИИ ============ */
function renderCollections(){renderSeasons("#cseasons");renderCollBody();setAcc(seasonObj());}
function renderCollBody(){const s=seasonObj();const box=$("#collBody");box.innerHTML="";
  const ids=s.cases.flatMap(c=>c.items.map(i=>i.id));
  const owned=new Set(S.inv.map(x=>x.iid));const got=ids.filter(i=>owned.has(i)).length;
  const d=document.createElement("div");d.className="coll";
  d.innerHTML=`<h3>${esc(seasonLabel(s))}<span class="prog">${got}/${ids.length}</span></h3>
    <div class="clg">${s.cases.flatMap(c=>c.items).map(i=>`<div class="it ${owned.has(i.id)?"on":"off"}"><span class="chk">${owned.has(i.id)?"✓":""}</span>${art(i.weap,i.kind,i.c)}<b>${esc(i.weap)} «${esc(i.skin)}»</b></div>`).join("")}</div>
    <button class="btn claim" id="claimCol" ${S.claimed[s.id]||got<ids.length?"disabled":""}>${S.claimed[s.id]?"Награда получена ✓":"Награда: +2000 ⛁ за полную коллекцию"}</button>`;
  box.appendChild(d);
  $("#claimCol").onclick=()=>{if(got<ids.length){sErr();toast("Собрано только "+got+"/"+ids.length,false);return;}
    S.claimed[s.id]=1;S.gold+=2000;save();renderGold();renderCollBody();toast("+2000 золота за полную коллекцию",false);sWin("gold");};}

/* ============ STATS ============ */
function renderStats(){$("#stOpened").textContent=S.stats.opened;
  $("#stSpent").textContent=S.stats.spent.toLocaleString("ru-RU");
  $("#stEarned").textContent=S.stats.earned.toLocaleString("ru-RU");
  $("#stBest").textContent=S.stats.best?(S.stats.best.split("|")[0]):"—";
  ["rare","epic","legendary","arcane","gold"].forEach(k=>{$("#rc"+k[0].toUpperCase()+k.slice(1)).textContent=S.stats.rc[k]||0;});
  const m=$("#stMile");m.innerHTML="";
  SEASONS.forEach(s=>{const p=S.stats.per[s.id]||0;const mile=S.stats.mile[s.id]||[];const rw=[300,800,2000];
    const line=[10,25,50].map((t,i)=>t<=p?(mile[i]?"<b style='color:var(--gold)'>+"+rw[i]+"</b>":"<span>+"+rw[i]+"</span>"):"<span style='opacity:.4'>+"+rw[i]+"</span>").join(" · ");
    m.innerHTML+=`<div class="c"><div class="l">Вехи ${(s.name+"").split(":")[1]||s.id}</div><div class="v">${line}</div></div>`;});}

/* ============ INIT ============ */
function init(){
  load();renderNav();setAcc(seasonObj());renderSeasons("#seasons");renderCases();renderContents();renderGold();renderStats();
  document.addEventListener("pointerdown",()=>audio(),{passive:true});
  document.addEventListener("click",()=>audio(),{passive:true});
  setInterval(updateFreeUI,1000);
  const sb=document.createElement("button");sb.className="btn alt";sb.style.fontSize="12px";sb.style.padding="7px 10px";
  sb.textContent="🔊 звук: вкл";sb.onclick=()=>{muted=!muted;sb.textContent=muted?"🔇 звук: выкл":"🔊 звук: вкл";if(!muted)audio();};
  $("#nav").appendChild(sb);
  $("#bSellRare").onclick=()=>sellRarity("rare");
  $("#bSellEpic").onclick=()=>sellRarity("epic");
  $("#bSortRefresh").onclick=()=>renderInventory();
  $("#fRarity").onchange=()=>renderInventory();$("#fSort").onchange=()=>renderInventory();
  showPage("cases");}
init();
