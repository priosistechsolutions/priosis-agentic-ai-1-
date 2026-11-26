const S={scenes:[],imgs:[],d:{},ok:{},parts:{},idea:"",fresh:0},SECS=8,BLK=12,PART=20,GS=4,GOLD="";
["idea","lang","plat","mins","style","fmt","tts","nar"].forEach(id=>{const e=$(id),v=PRI.ls(id);if(v)e.value=v;e.oninput=e.onchange=()=>PRI.ls(id,e.value)});
const LV=[...T,PAR];$("live").innerHTML=LV.map(a=>`<div class="lv" id="lv_${a.id}"><div class="lh"><b>${a.n}</b><span class="mut sm">${a.r}</span><span class="stt" id="ls_${a.id}">aaram</span></div><div class="lt" id="lt_${a.id}">&mdash;</div></div>`).join("");
LV.forEach(a=>$("lv_"+a.id).onclick=()=>showDetail(a.id));
function liveUpd(id,s,m){const e=$("lv_"+id);if(!e)return;e.className="lv "+(s==="work"?"work":s||"");$("ls_"+id).textContent=s==="work"?"kaam par":s==="done"?"done":s==="err"?"error":"aaram";if(m&&s==="work")$("lt_"+id).textContent=m}
function out(id,t){S.d[id]=t;const e=$("lt_"+id);if(e)e.textContent=String(t).replace(/\s+/g," ").slice(0,200)}
PRI.onwarn=m=>{log("WARNING: "+m)};
async function task(id,busy,fn){await ready(id);state(id,"work",busy);log(g(id).n+": "+busy);
 try{const o=await fn();state(id,"done");return o}catch(e){state(id,"err",String(e.message||e).slice(0,40));out(id,"ERROR: "+(e.message||e));log("ERROR "+g(id).n+": "+(e.message||e));throw e}}
const J=(id,sys,u)=>PRI.json(g(id).n,sys,u),L=()=>$("lang").value,N=()=>Math.ceil(+$("mins").value*60/SECS);
const scTxt=(a=0,b=S.scenes.length)=>S.scenes.slice(a,b).map((s,i)=>`${a+i+1}. ${s.narration}`).join("\n"),scl=()=>S.scenes.map((s,i)=>`${i+1}. ${s.narration}\n   [visual] ${s.image_prompt||""}`).join("\n");
const dims=()=>$("fmt").value==="v"?[720,1280]:[1280,720];
function ph(){const[W,H]=dims(),c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d"),k=x.createLinearGradient(0,0,0,H);k.addColorStop(0,"#d9c7b5");k.addColorStop(1,"#b9785a");x.fillStyle=k;x.fillRect(0,0,W,H);return c}
async function getImg(sc,seed){const[W,H]=dims(),w=W>H?1024:576,h=W>H?576:1024,p=encodeURIComponent(`${$("style").value}. Scene: ${sc.image_prompt||sc.narration}`.slice(0,800));
 for(let a=0;a<4;a++){const t0=Date.now();try{const c=new AbortController(),to=setTimeout(()=>c.abort(),120000),r=await fetch(`https://image.pollinations.ai/prompt/${p}?width=${w}&height=${h}&seed=${seed}&nologo=true&model=flux`,{signal:c.signal});clearTimeout(to);if(!r.ok)throw new Error("HTTP "+r.status);
  const u=URL.createObjectURL(await r.blob()),i=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=u});PRI.rec("img","Arora","ok",Date.now()-t0);return i}catch(e){PRI.rec("img","Arora",a===3?"fail":"retry",0,String(e.message||e).slice(0,50));await sleep(4000*(a+1))}}return ph()}
async function narrate(ac,text){if($("tts").value==="off")return null;const f=await PRI.gtts(text,$("nar").value==="f"?"Kore":"Charon");
 if(f){const b=ac.createBuffer(1,f.length,24000);b.copyToChannel(f,0);return b}
 const t0=Date.now();try{const r=await fetch(`https://text.pollinations.ai/${encodeURIComponent(text.slice(0,600))}?model=openai-audio&voice=${$("nar").value==="f"?"nova":"onyx"}`);if(!r.ok)throw new Error("HTTP "+r.status);const b=await ac.decodeAudioData(await r.arrayBuffer());PRI.rec("tts","Narrator","ok",Date.now()-t0);return b}catch(e){PRI.rec("tts","Narrator","retry",0,String(e.message).slice(0,40));return null}}
function addThumb(im,i){const t=document.createElement("img");t.src=im.src||im.toDataURL();t.title="Scene "+(i+1);t.onclick=()=>window.open(t.src);$("gal").appendChild(t)}
async function makeVideo(a,b,pi){const[W,H]=dims(),cv=document.createElement("canvas");cv.width=W;cv.height=H;const x=cv.getContext("2d"),ac=new AudioContext(),dest=ac.createMediaStreamDestination(),it=[];let nv=0;
 for(let i=a;i<b;i+=GS){const j=Math.min(i+GS,b),sl=S.scenes.slice(i,j);state("vid","work",`voice ${i+1}-${j}`);const au=await narrate(ac,sl.map(s=>s.narration).join(" ")),wd=sl.map(s=>Math.max(1,s.narration.split(/\s+/).length)),tw=wd.reduce((p,q)=>p+q,0);if(!au)nv++;
  const tot=(au?au.duration:Math.max(2.5,tw*.4))+.3*sl.length;sl.forEach((s,k)=>it.push({t:s.narration,im:S.imgs[i+k],d:tot*wd[k]/tw,au:k===0?au:null}))}
 const st=cv.captureStream(30);dest.stream.getAudioTracks().forEach(k=>st.addTrack(k));
 const mt=["video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"].find(m=>MediaRecorder.isTypeSupported(m)),rec=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:4e6}),ch=[];
 rec.ondataavailable=e=>ch.push(e.data);const done=new Promise(r=>rec.onstop=r);rec.start();
 for(let i=0;i<it.length;i++){const o=it[i],img=o.im;state("vid","work",`record ${a+i+1}/${S.scenes.length}`);
  if(o.au){const s=ac.createBufferSource();s.buffer=o.au;s.connect(dest);s.start()}
  const w=o.t.split(" "),cs=[];for(let k=0;k<w.length;k+=5)cs.push(w.slice(k,k+5).join(" "));const t0=performance.now();
  await new Promise(res=>{(function f(){const p=Math.min((performance.now()-t0)/1000/o.d,1),z=i%2?1.15-.15*p:1+.15*p,iw=img.width||W,ih=img.height||H,sc=Math.max(W/iw,H/ih)*z;
   x.fillStyle="#000";x.fillRect(0,0,W,H);x.drawImage(img,(W-iw*sc)/2,(H-ih*sc)/2,iw*sc,ih*sc);
   const ci=Math.min(cs.length-1,Math.floor(p*cs.length*.999));x.font=`bold ${Math.round(W*.055)}px system-ui,sans-serif`;x.textAlign="center";x.lineWidth=8;x.strokeStyle="#000";x.fillStyle="#fff";const y=H*(W>H?.9:.78);x.strokeText(cs[ci],W/2,y);x.fillText(cs[ci],W/2,y);
   p<1?requestAnimationFrame(f):res()})()})}
 rec.stop();await done;ac.close();const u=URL.createObjectURL(new Blob(ch,{type:"video/webm"}));
 const bt=document.createElement("button");bt.className="g";bt.textContent="Part "+(pi+1);bt.onclick=()=>{$("pv").src=u;$("pv").play()};$("vparts").appendChild(bt);
 const dl=document.createElement("a");dl.href=u;dl.download=`priosis-part-${pi+1}.webm`;dl.textContent=" ⬇ ";$("vparts").appendChild(dl);if(!$("pv").getAttribute("src"))$("pv").src=u;
 if(nv)log(`Part ${pi+1}: ${nv} voice block mein awaaz nahi bani (sirf captions)`)}
const fold=f=>{$("full").style.display=f?"none":"";$("bar").style.display=f?"flex":"none";$("sum").textContent=($("idea").value.trim().slice(0,70)||"script")+" · "+$("mins").value+" min · "+$("lang").value};
$("edit").onclick=()=>fold(false);
async function produce(){const idea=$("idea").value.trim();if(!idea){$("gs").textContent="Pehle script likho";return}
 if(S.idea!==idea||S.fresh){Object.assign(S,{scenes:[],imgs:[],d:{},ok:{},parts:{},idea,brief:null,seo:null,fresh:0,wb:0,rv:0,beats:null});$("gal").innerHTML="";$("vparts").innerHTML="";$("pv").removeAttribute("src");T.forEach(a=>{state(a.id,"idle");$("lt_"+a.id).textContent="—"})}
 $("gs").textContent="";$("go").disabled=true;fold(true);
 try{
  if(!await systemCheck()){$("go").disabled=false;fold(false);return}
  const n=N(),mn=$("mins").value;state("ceo","done");out("ceo",idea);log(`CEO order: ${mn} min video (${n} scenes)${Object.keys(S.ok).length?" - pichla kaam jaari rakha":""}`);
  if(!S.ok.mgr){await carry("ceo","mgr",`Himanshu, ye script lo, ${mn} minute ki video banani hai`,"Ji sir, kaam baant deta hoon");
   await task("mgr","plan bana raha hai",async()=>{await sleep(1000);out("mgr",`Plan: ${n} scenes, ${Math.ceil(n/PART)} video parts.\nAnshika > Sagar > Tavisha > Ishika > Arora + Ananya > Kartik. Pari sab ka kaam ek desk se dusre tak pahunchati hai.\n\nOrder:\n`+idea)});S.ok.mgr=1}
  if(!S.ok.res){await carry("mgr","res","Anshika, is story pe research karo","Ji, abhi dekhti hoon");
   await task("res","research (internet se)",async()=>{const web=await PRI.gsearch(`Short video trends, audience and hook ideas for: ${idea.slice(0,300)}. Platform: ${$("plat").value}. Be brief.`);
    S.brief=await J("res",`You are a research assistant for video creators. Language: ${L()}. Return {"audience":"who watches","trends":["5 angles that work in this niche"],"hook_styles":["3 hook styles"],"keywords":["10 keywords"]}. Never invent statistics.`,`Platform: ${$("plat").value}\nStory:\n${idea.slice(0,3000)}\n${web?"Web notes:\n"+web:""}`);out("res",(web?"[internet search use hua]\n":"")+JSON.stringify(S.brief,null,1))});S.ok.res=1}
  if(!S.ok.wri){await carry("res","wri","Sagar, research ready hai","Mil gaya, likhna shuru karta hoon");
   await task("wri","script likh raha hai",async()=>{const nb=Math.ceil(n/BLK);if(nb>1&&!S.beats){state("wri","work","outline");S.beats=(await J("wri",`Split a story into consecutive beats. Language: ${L()}. Return {"beats":["one short beat per block"]}`,`Exactly ${nb} beats for this story:\n${idea.slice(0,4000)}`)).beats}
    for(let k=S.wb||0;k<nb;k++){const c=Math.min(BLK,n-k*BLK);state("wri","work",`block ${k+1}/${nb}`);
     const o=await J("wri",`You are a viral video story writer. Language: ${L()}. Platform: ${$("plat").value}. Stay faithful to the CEO story. Return {"scenes":[{"narration":"1-2 short spoken sentences","image_prompt":"English visual, max 25 words"}]}`,
      `Write exactly ${c} scenes (scene ${k*BLK+1}-${k*BLK+c} of ${n}).${S.beats?" This block covers: "+S.beats[k]:""}\nCEO script:\n${idea.slice(0,5000)}\nResearch:${JSON.stringify(S.brief)}\nPrevious scene: ${S.scenes.length?S.scenes[S.scenes.length-1].narration:"(start)"}\nCharacters/style: ${$("style").value}`);
     if(!Array.isArray(o.scenes)||!o.scenes.length)throw new Error("Scenes nahi mile");S.scenes.push(...o.scenes);S.wb=k+1;out("wri",scl())}});S.ok.wri=1}
  if(!S.ok.hook){await carry("wri","hook","Tavisha, script ready hai, hook dekho","Ji, dekh leti hoon");
   await task("hook","hook check",async()=>{const o=await J("hook",`You are a video growth analyst. Language: ${L()}. Return {"demand":"audience demand in 2 lines","score":0,"hook_problem":"what is weak","scene1_rewrite":"scene 1 narration rewritten with a strong hook, story kept"}`,`Platform: ${$("plat").value}\nStart of script:\n${scTxt(0,4)}`);if(o.scene1_rewrite)S.scenes[0].narration=o.scene1_rewrite;out("hook",`Demand: ${o.demand}\nHook score: ${o.score}/10\nProblem: ${o.hook_problem}\nNew scene 1: ${o.scene1_rewrite}`)});S.ok.hook=1}
  if(!S.ok.rev){await carry("hook","rev","Ishika, hook theek kar diya, ab review karo","Theek hai, check karti hoon");
   await task("rev","script review",async()=>{S.iss=S.iss||[];for(let a=S.rv||0;a<S.scenes.length;a+=20){state("rev","work",`check ${a+1}-${Math.min(a+20,S.scenes.length)}`);const ch=S.scenes.slice(a,a+20);
    const o=await J("rev",`You are a strict script editor. Check plot holes, repetition, pacing, consistency. Language: ${L()}. Return {"issues":["..."],"scenes":[{"narration":"...","image_prompt":"English, max 25 words"}]} with exactly the same number of scenes.`,ch.map((s,i)=>`${i+1}. ${s.narration} [visual: ${s.image_prompt}]`).join("\n"));
    S.iss.push(...(o.issues||[]));if(Array.isArray(o.scenes)&&o.scenes.length===ch.length)S.scenes.splice(a,ch.length,...o.scenes);S.rv=a+20}out("rev","Issues:\n- "+S.iss.join("\n- ")+"\n\nFinal script:\n"+scl())});S.ok.rev=1}
  let seoP=Promise.resolve();
  if(!S.ok.seo){await carry("rev","mgr","Himanshu, final script ready hai","Shabaash, aage bhejta hoon");await carry("mgr","seo","Ananya, title aur caption banao","Ji, abhi banati hoon");
   seoP=task("seo","title/caption",async()=>{const o=await J("seo",`You are a YouTube/Instagram SEO manager. Language: ${L()}. Return {"titles":["3 titles"],"description":"3-4 lines","hashtags":["15 hashtags"],"caption":"caption with CTA","thumbnail_text":"max 4 words"}`,`Platform: ${$("plat").value}\nStory:\n${scTxt(0,40)}`);S.seo=o;S.ok.seo=1;out("seo",`Titles:\n${o.titles.join("\n")}\n\n${o.description}\n\n${o.hashtags.join(" ")}\n\nCaption:\n${o.caption}\n\nThumbnail: ${o.thumbnail_text}`)});seoP.catch(()=>{})}
  const parts=Math.ceil(S.scenes.length/PART);
  for(let p=0;p<parts;p++){if(S.parts[p])continue;const a=p*PART,b=Math.min(a+PART,S.scenes.length);
   await carry("mgr","art",p?`Arora, part ${p+1} ki images banao`:"Arora, images banao","Ji, abhi banati hoon");
   await task("art",`part ${p+1}/${parts} images`,async()=>{for(let i=a;i<b;i++){if(S.imgs[i])continue;state("art","work",`image ${i+1}/${S.scenes.length}`);S.imgs[i]=await getImg(S.scenes[i],1000+i);addThumb(S.imgs[i],i)}out("art",`${S.imgs.filter(Boolean).length} images bani.\n\n`+scl())});
   await carry("art","vid",`Kartik, part ${p+1} ki images ready hain`,"Mil gayi, video banata hoon");
   await task("vid",`part ${p+1}/${parts} video`,async()=>{await makeVideo(a,b,p);S.parts[p]=1;out("vid",`${Object.keys(S.parts).length}/${parts} parts ready. Output section mein dekho.`)})}
  await seoP;await carry("vid","ceo","Sir, video aur SEO pack ready hai","Shabaash team, bahut badhiya!");state("ceo","done");
  const o=S.seo;$("fin").style.display="block";$("seo").innerHTML=[["Titles",o.titles.join("\n")],["Description",o.description],["Hashtags",o.hashtags.join(" ")],["Caption",o.caption],["Thumbnail text",o.thumbnail_text]].map(([k,v])=>`<label>${k}</label><pre>${esc(v)}</pre>`).join("");
  const h=JSON.parse(PRI.ls("priosis_hist")||"[]");h.unshift({t:new Date().toLocaleString(),idea,scenes:S.scenes,seo:o});PRI.ls("priosis_hist",JSON.stringify(h.slice(0,20)));log("Production complete!");$("gs").textContent="Ho gaya!";
 }catch(e){$("gs").textContent="Ruk gaya: "+(e.message||e)+" — Start dabao, kaam wahin se chalega.";fold(false)}
 $("go").disabled=false}
$("go").onclick=produce;$("rs").onclick=()=>{S.fresh=1;S.idea="";$("log").innerHTML="";$("fin").style.display="none";$("dt").style.display="none";$("gs").textContent="Reset ho gaya";fold(false)};
$("snd").onclick=()=>{SND.on=!SND.on;$("snd").textContent=SND.on?"Sound ON":"Sound OFF";if(!SND.on&&window.speechSynthesis)speechSynthesis.cancel()};
$("chk").onclick=()=>{systemCheck()};
PRI.mount($("apiPanel"));
