const K=[["#f2cdaa","#d9a57e"],["#e4b38d","#c68a64"],["#c98f66","#a96f4a"],["#f5d5b8","#e0b08c"]];
const mk=(id,n,r,g,row,x,y,k,hr,hl,st,sh,w)=>({id,n,r,g,row,x,y,sk:K[k][0],sd:K[k][1],hr,hl,st,sh,w});
const T=[mk("ceo","Priosis","CEO","m","back",83.5,13.5,1,"#16110d","#3a2f28","short","#2f3b52",18),
mk("res","Anshika","Researcher","f","back",16,40,3,"#3a2418","#6b4430","long","#6b8f71"),mk("wri","Sagar","Script Writer","m","back",37,40,1,"#16120f","#3a2f28","short","#a14d4d"),
mk("hook","Tavisha","Hook Analyst","f","back",58,40,0,"#4a2a1c","#7a4a30","bun","#7d5ba6"),mk("rev","Ishika","Reviewer","f","back",79,40,2,"#1b1410","#43332a","long","#5b7c99"),
mk("mgr","Himanshu","Manager","m","front",16,68,1,"#1a1512","#3d322b","short","#3d5a80"),mk("art","Arora","Artist","f","front",37,68,2,"#2a1a12","#53382a","long","#d0707a"),
mk("vid","Kartik","Video + Voice","m","front",58,68,0,"#15110e","#3a302a","short","#4a8f8c"),mk("seo","Ananya","SEO Manager","f","front",79,68,3,"#2a1c16","#5a4032","bun","#c58a3b")];
const PAR={id:"pari",n:"Pari",r:"Helper",g:"f",sk:K[1][0],sd:K[1][1],hr:"#2a1812",hl:"#52382a",st:"bun",sh:"#2f9e8f"},HOME=[78,92];let pp=HOME.slice();
const PAIR={res:"mgr",mgr:"res",wri:"art",art:"wri",hook:"vid",vid:"hook",rev:"seo",seo:"rev"};
const g=id=>T.find(a=>a.id===id)||PAR,P={};T.forEach(a=>P[a.id]={mode:a.id==="vid"?"sleep":"sit",away:0,lock:0,recall:0,chat:0,flag:""});P.pari={mode:"sit",away:1,lock:0,recall:0,chat:0,flag:""};
const plant=(x,y,s)=>`<svg class="pt" style="left:${x}%;top:${y}%;width:${s}%" viewBox="0 0 40 60"><path d="M20 60L13 40h14z" fill="#efe9df"/><path d="M20 42Q5 30 9 8Q21 22 20 42ZM20 42Q35 28 31 6Q19 20 20 42ZM20 42Q17 20 20 2Q25 22 20 42Z" fill="#6f9a73"/></svg>`;
$("off").innerHTML=`<div class="wall"></div><div class="wb"><b>PRIOSIS AGENTIC AI</b>Aaj ka plan: reels, shorts, long videos</div><div class="cab"></div>`+[18,50,82].map(x=>`<div class="pl" style="left:${x-8}%"></div>`).join("")+
 plant(36,17,4)+plant(63,17,4)+plant(3,45,4.5)+plant(97,52,4.5)+`<div class="sofa"></div><div class="cof">Coffee</div>`+
 T.map(a=>`<div class="ag ${a.row} ${P[a.id].mode}" id="a_${a.id}" style="left:${a.x}%;top:${a.y}%;width:${a.w||21}%"><div class="bb"></div>${a.row==="back"?stF(a):stB(a)}<div class="nm"><b>${a.n}</b> · ${a.r}</div></div>`).join("")+
 [...T,PAR].map(a=>`<div class="wk" id="w_${a.id}" style="left:${a.id==="pari"?HOME[0]:a.x}%;top:${a.id==="pari"?HOME[1]:a.y}%;${a.id==="pari"?"opacity:1":""}"><div class="bb"></div>${walker(a)}<div class="wn">${a.n}</div></div>`).join("");
T.forEach(a=>$("a_"+a.id).onclick=()=>showDetail(a.id));
function showDetail(id){const a=g(id);$("dt").style.display="block";$("dt").innerHTML=`<b>${a.n} · ${a.r}</b><pre>${esc(S.d[id]||"Abhi isne koi kaam nahi kiya.")}</pre>`;$("dt").scrollIntoView({block:"nearest"})}
function render(id){const p=P[id];$("a_"+id).className=`ag ${g(id).row} ${p.mode}${p.away?" away":""}${p.flag?" "+p.flag:""}`;
 const n=T.filter(a=>P[a.id].mode==="work").length;$("tick").textContent=n?`${n} log kaam par`:"Sab free hain"}
function bubble(id,t,ms=2500){const e=P[id].away?$("w_"+id):$("a_"+id),b=e.querySelector(".bb");b.textContent=t;b.style.opacity=1;setTimeout(()=>{if(b.textContent===t)b.style.opacity=0},ms)}
function say(id,t,ms){bubble(id,t,ms);return speak(id,t)}
const DEST={cooler:[94,23,"paani pee raha hai"],board:[22,23,"plan dekh raha hai"],window:[52,23,"bahar dekh raha hai"],sofa:[12,91,"chai break"],coffee:[88,91,"coffee le raha hai"]};
function route(a,dx,dy){const A=g(a),side=A.x<50?3:97,pts=[];
 if(A.row==="back"){pts.push([A.x,24]);if(dy===23)pts.push([dx,23]);else pts.push([side,24],[side,90],[dx,90])}
 else{pts.push([A.x,90]);if(dy===90)pts.push([dx,90]);else pts.push([side,90],[side,23],[dx,23])}return pts}
async function walk(a,pts){const w=$("w_"+a);w.classList.add("walk");for(const[x,y]of pts){const c=[parseFloat(w.style.left),parseFloat(w.style.top)],d=Math.hypot(x-c[0],(y-c[1])*.75),ms=Math.max(150,d*42);
 w.style.transition=`left ${ms}ms linear,top ${ms}ms linear`;w.style.left=x+"%";w.style.top=y+"%";await sleep(ms+20)}w.classList.remove("walk")}
async function standUp(a){const A=g(a),w=$("w_"+a);w.style.transition="none";w.style.left=A.x+"%";w.style.top=A.y+"%";w.style.opacity=1;P[a].away=1;P[a].mode="sit";render(a);await sleep(60)}
async function sitBack(a,pts){const A=g(a);await walk(a,pts.slice(0,-1).reverse().concat([[A.x,A.y]]));$("w_"+a).style.opacity=0;P[a].away=0;render(a)}
async function trip(a,d,stay){const D=DEST[d],pts=route(a,D[0],D[1]);P[a].lock=1;await standUp(a);await walk(a,pts);say(a,D[2],stay);
 for(let t=0;t<stay&&!P[a].recall;t+=250)await sleep(250);await sitBack(a,pts);P[a].lock=0}
async function ready(a){P[a].recall=1;while(P[a].away||P[a].chat)await sleep(200);P[a].recall=0;if(P[a].mode==="sleep"){P[a].mode="sit";render(a)}}
const AP=a=>{const A=g(a);return a==="ceo"?[A.x,26]:A.row==="back"?[A.x,23]:[A.x,90]};
async function pariTo(pt){const side=pp[0]<50?3:97,top=y=>y<50,pts=top(pp[1])===top(pt[1])?[pt]:[[side,pp[1]],[side,pt[1]],pt];await walk("pari",pts);pp=pt.slice()}
async function carry(a,b,line,reply){PAR.busy=1;await ready(a);if(line)await say(a,line,2600);
 await pariTo(AP(a));say("pari","Kaam de dijiye, main pahuncha deti hoon",2000);await sleep(900);
 await pariTo(AP(b));if(P[b].mode==="sleep"){P[b].mode="sit";render(b)}
 await say("pari",`${g(b).n}, ${g(a).n} ne ye bheja hai`,2400);if(reply)await say(b,reply,2200);PAR.busy=0}
const LINES=["Aaj chai pi?","Weekend ka plan?","Ye reel viral hogi!","Deadline kab hai?","Lunch mein kya hai?","WiFi slow lag raha hai","Kal ka match dekha?","Boss aa rahe hain, seedhe baitho","Coffee chalega?","Naya trend dekha kya?"];
async function chat(a,b){P[a].chat=P[b].chat=1;for(const x of[a,b])if(P[x].mode==="sleep"){P[x].mode="sit";render(x)}
 for(let i=0;i<4&&!P[a].recall&&!P[b].recall;i++){await say(i%2?b:a,LINES[Math.floor(Math.random()*LINES.length)],2200);await sleep(400)}P[a].chat=P[b].chat=0}
async function coffeeRun(){PAR.busy=1;const o=T[1+Math.floor(Math.random()*(T.length-1))].id;await pariTo(AP(o));await say("pari","Chai lo!",1800);await sleep(500);await pariTo(HOME);PAR.busy=0}
function idle(){const ok=a=>P[a].mode!=="work"&&!P[a].lock&&!P[a].away&&!P[a].chat,fr=T.filter(a=>ok(a.id));if(!fr.length)return;const a=fr[Math.floor(Math.random()*fr.length)].id,r=Math.random();
 if(!PAR.busy&&Math.random()<.08){coffeeRun();return}
 if(r<.2){P[a].mode=P[a].mode==="sleep"?"sit":(Math.random()<.3?"sleep":"sit");render(a)}
 else if(r<.55&&PAIR[a]&&ok(PAIR[a]))chat(a,PAIR[a]);
 else if(r<.68&&a!=="ceo"&&T.filter(x=>P[x.id].away).length<2){const k=Object.keys(DEST);trip(a,k[Math.floor(Math.random()*k.length)],4000+Math.random()*4000)}}
setInterval(()=>{if(!document.hidden)idle()},2600);
function state(id,s,m){const p=P[id];p.flag=s==="done"?"done":s==="err"?"err":"";p.mode=s==="work"?"work":(s==="idle"?"sit":(p.mode==="work"?"sit":p.mode));render(id);if(s==="work"||s==="err")bubble(id,m||"kaam chal raha hai",4000);if(typeof liveUpd==="function")liveUpd(id,s,m)}
const log=t=>$("log").insertAdjacentHTML("afterbegin",`<div>${new Date().toLocaleTimeString()} ${esc(t)}</div>`);
T.forEach(a=>render(a.id));
