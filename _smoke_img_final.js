// -*- coding: utf-8 -*-
const vm=require("vm");const fs=require("fs");
const dir="C:/p/so2/";
let html=fs.readFileSync(dir+"index.html","utf-8");
// вытаскиваем определения art/artC/WIMG/KIMG/CIMG/svg/svgCase из html (function/const до первого function init)
const ctx={document:{querySelector:()=>null,querySelectorAll:()=>[],createElement:()=>({style:{},setAttribute(){},click(){},appendChild(){},removeChild(){}}),body:{appendChild(){}},head:{appendChild(){}},addEventListener(){},title:""},window:{location:{href:"file:///C:/p/so2/index.html",search:""},localStorage:{getItem:()=>null,setItem(){}},scrollTo(){}},localStorage:{getItem:()=>null,setItem(){}},console,Math,Date,String,Number,Array,Object,JSON,RegExp,Map,Set,parseInt,parseFloat,decodeURIComponent,encodeURIComponent,Image:class{setAttribute(){}onload(){}},DOMParser:class{parseFromString(){return{querySelector:()=>null,querySelectorAll:()=>[]}}},fetch:async()=>({ok:true,text:async()=>"[]"})};
ctx.self=ctx;ctx.globalThis=ctx;
vm.createContext(ctx);
// exec до "function init" — только константы и helper'ы (берём тело <script>)
const sm=html.match(/<script>([\s\S]*?)<\/script>/); if(!sm){console.error("script tag not found");process.exit(2);}
let head=sm[1].slice(0,sm[1].indexOf("function init"));
vm.runInContext(head,ctx,{filename:"head"});
const checks=[];
// 1) art с существующим файлом (akr есть) → <img src="img/akr.jpg">
let r1=ctx.art("AKR","gun","#fff");
checks.push(["art AKR→файл img/akr.jpg", r1.includes('src="img/akr.jpg"')&&r1.includes("<img")]);
// 2) art с weap c файлом (M4 теперь в WIMG → img/m4.jpg существует) → файл (не data:, не svg)
let r2=ctx.art("M4","gun","#fff");
checks.push(["art M4→файл img/m4.jpg", r2.includes('src="img/m4.jpg"')&&r2.includes("<img")&&!r2.includes("data:")]);
// 3) art c weap c файлом (AWM теперь в WIMG → img/awm.jpg существует) → файл (не svg)
let r3=ctx.art("AWM","awm","#fff");
checks.push(["art AWM→файл img/awm.jpg", r3.includes('src="img/awm.jpg"')&&r3.includes("<img")&&!r3.includes("<svg")]);
// 4) art zzz → svg fallback
let r4=ctx.art("zzz","zz","#fff");
checks.push(["art zzz/zz→svg fallback", r4.includes("<svg")&&!r4.includes("<img")]);
// 5) artC s1a → файл
let r5=ctx.artC("s1a","#ff9a3c");
checks.push(["artC s1a→файл img/s1a.jpg", r5.includes('src="img/s1a.jpg"')&&r5.includes("<img")]);
// 6) artC free → файл
let r6=ctx.artC("free","#ffd700");
checks.push(["artC free→файл img/free.jpg", r6.includes('src="img/free.jpg"')&&r6.includes("<img")]);
// 7) artC нет → svgCase
let r7=ctx.artC("nope","#29e0ff");
checks.push(["artC nope→svgCase", r7.includes("<svg")&&r7.includes("#29e0ff")]);
// 8) IMG2 отсутствует
checks.push(["const IMG2={ отсутствует в html", !html.includes("const IMG2={")]);
// 9) карты на месте
for(const t of ["const WIMG={","const KIMG={","const CIMG={","function art(","function artC("]){
  checks.push(["в html: "+t, html.includes(t)]);}
// 10) img/ файлы: все значения карт WIMG/KIMG/CIMG из html существуют на диске (нет → svg-откат/битая)
const fs2=require("fs");const jpg=new Set(fs2.readdirSync(dir+"img").filter(f=>f.endsWith(".jpg")));
const mapVals=[...html.matchAll(/"(img\/[a-z0-9]+\.jpg)"/gi)].map(m=>m[1]);
const missingVals=mapVals.filter(v=>!jpg.has(v.replace(/^img\//,"")));
checks.push(["все карты WIMG/KIMG/CIMG имеют файл на диске (нет → откат)", missingVals.length===0]);
if(missingVals.length)console.log("  НЕТ файлов карт:",missingVals);
console.log("img-файлов на диске:",jpg.size,"| карт в html:",(new Set(mapVals)).size);
for(const [n,p] of checks){ console.log((p?"PASS":"FAIL")+" | "+n); if(!p)process.exitCode=1; }
console.log("img-файлов на диске:",jpg.size,"| карт:",allInMap.size,"| недостающие:",missing.length);