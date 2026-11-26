const $=id=>document.getElementById(id),sleep=ms=>new Promise(r=>setTimeout(r,ms)),esc=t=>String(t).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const srt=a=>[...a].sort((x,y)=>y.localeCompare(x,undefined,{numeric:true})),BAD=/whisper|guard|tts|orpheus|playai|compound|safeguard|embed|moderation|vision|image|audio|ocr|transcribe/i;
const PRI={ls(k,v){try{if(v===undefined)return localStorage.getItem(k)||"";localStorage.setItem(k,v)}catch(e){return""}}};
const gp=(pref)=>ids=>{const ok=ids.filter(i=>!BAD.test(i));return [...pref.filter(m=>ids.includes(m)),...srt(ok.filter(i=>!pref.includes(i)))]};
PRI.P=[
{id:"gem",n:"Gemini",c:"#5b8def",base:"https://generativelanguage.googleapis.com/v1beta/openai",key:1,w:3,iv:3500,cc:2,json:1,link:"https://aistudio.google.com/apikey",dm:["gemini-flash-latest"],
 pick:ids=>{const g=ids.filter(i=>/^gemini-/.test(i)&&!/tts|image|live|embed|audio|robot|aqa|imagen|veo|computer/i.test(i));return [...g.filter(i=>i==="gemini-flash-latest"),...srt(g.filter(i=>/flash/.test(i)&&!/lite/.test(i))),...srt(g.filter(i=>/flash-lite/.test(i)))]}},
{id:"groq",n:"Groq",c:"#e8743b",base:"https://api.groq.com/openai/v1",key:1,w:3,iv:2500,cc:2,json:1,link:"https://console.groq.com/keys",dm:["openai/gpt-oss-120b","openai/gpt-oss-20b"],pick:gp(["openai/gpt-oss-120b","openai/gpt-oss-20b"])},
{id:"cer",n:"Cerebras",c:"#d4527a",base:"https://api.cerebras.ai/v1",key:1,w:2,iv:12000,cc:1,json:1,link:"https://cloud.cerebras.ai",dm:["gpt-oss-120b"],pick:gp(["gpt-oss-120b"])},
{id:"or",n:"OpenRouter",c:"#8b6fd6",base:"https://openrouter.ai/api/v1",key:1,w:1,iv:3500,cc:1,link:"https://openrouter.ai/keys",dm:["openrouter/free"],pick:ids=>["openrouter/free",...srt(ids.filter(i=>/:free$/.test(i)&&!BAD.test(i)))]},
{id:"mis",n:"Mistral",c:"#d9a21f",base:"https://api.mistral.ai/v1",key:1,w:1.5,iv:3000,cc:1,json:1,link:"https://console.mistral.ai/api-keys",dm:["mistral-small-latest"],pick:gp(["mistral-small-latest"])},
{id:"oai",n:"ChatGPT",c:"#3aa17e",base:"https://api.openai.com/v1",key:1,w:2,iv:1000,cc:3,json:1,link:"https://platform.openai.com/api-keys",dm:["gpt-4o-mini"],pick:gp(["gpt-4o-mini"])},
{id:"poll",n:"Pollinations",c:"#a8872a",url:"https://text.pollinations.ai/openai",key:0,w:.3,iv:16000,cc:1,dm:["openai"],pick:()=>[]}];
PRI.M=[{id:"img",n:"Images",c:"#d86a8f"},{id:"tts",n:"Narration voice",c:"#2aa5b5"}];
PRI.C=JSON.parse(PRI.ls("priosis_api")||"{}");PRI.S={};PRI.ev=[];PRI.warns=[];PRI.T={ok:0,fail:0};
PRI.cfg=p=>PRI.C[p.id]||(PRI.C[p.id]={on:p.id==="poll",key:""});
PRI.save=()=>PRI.ls("priosis_api",JSON.stringify(PRI.C));
PRI.st=id=>PRI.S[id]||(PRI.S[id]={calls:0,ok:0,fail:0,retry:0,ms:0,err:"",note:"",cool:0,next:0,iv:0,inflight:0,mi:0,models:null,bad:0});
PRI.url=p=>p.url||p.base+"/chat/completions";
PRI.usable=p=>{const c=PRI.cfg(p);return !!c.on&&(!p.key||!!c.key)};
PRI.rec=(id,who,kind,ms,err)=>{const s=PRI.st(id);s.calls++;if(kind==="ok"){s.ok++;s.ms+=ms;s.err="";s.note=""}else if(kind==="fail"){s.fail++;s.err=err||""}else{s.retry++;s.note=err||""}
 PRI.ev.push({ts:Date.now(),id,kind});if(PRI.ev.length>800)PRI.ev.splice(0,300);PRI.upd&&PRI.upd()};
PRI.warn=m=>{if(PRI.warns.includes(m))return;PRI.warns.push(m);if(PRI.warns.length>4)PRI.warns.shift();PRI.onwarn&&PRI.onwarn(m);PRI.upd&&PRI.upd()};
PRI.mods=async p=>{const s=PRI.st(p.id);if(s.models)return s.models;let ids=[];
 try{if(p.base){const c=PRI.cfg(p),r=await fetch(p.base+"/models",{headers:c.key?{Authorization:"Bearer "+c.key}:{}});if(r.ok){const j=await r.json();ids=(j.data||j.models||[]).map(x=>String(x.id||x.name).replace(/^models\//,""))}}}catch(e){}
 s.models=[...new Set([...(ids.length?p.pick(ids):[]).slice(0,4),...p.dm])];return s.models};
PRI.callP=async(p,who,sys,user,o={})=>{const s=PRI.st(p.id),c=PRI.cfg(p),t0=Date.now(),ms=await PRI.mods(p),m=ms[s.mi%ms.length];s.iv=s.iv||p.iv;
 const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),o.timeout||90000);
 try{const h={"Content-Type":"application/json"};if(c.key)h.Authorization="Bearer "+c.key;
  const body={model:m,messages:[{role:"system",content:sys},{role:"user",content:user}]};if(o.json&&p.json)body.response_format={type:"json_object"};
  const go=()=>fetch(PRI.url(p),{method:"POST",headers:h,body:JSON.stringify(body),signal:ctl.signal});let r=await go();
  if((r.status===400||r.status===422)&&body.response_format){delete body.response_format;r=await go()}
  if(!r.ok){const e=new Error("HTTP "+r.status+" "+(await r.text()).slice(0,100));e.code=r.status;e.ra=+r.headers.get("retry-after")||0;throw e}
  const j=await r.json(),t=j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content;if(!t)throw Object.assign(new Error("Khaali jawab"),{code:204});
  PRI.rec(p.id,who,"ok",Date.now()-t0);s.iv=Math.max(p.iv,s.iv*.85);return t}
 catch(e){const k=e.code,now=Date.now();
  if(e.name==="AbortError"){s.iv=Math.min(30000,s.iv*1.5);s.cool=now+8000;PRI.rec(p.id,who,"retry",0,"slow tha, dobara try");throw e}
  if(k===401||k===403){s.bad=1;s.cool=now+600000;PRI.rec(p.id,who,"fail",0,"key galat/permission ("+k+")");PRI.warn(p.n+": key galat ya permission nahi ("+k+"). Nayi key lo.");throw e}
  if(k===404||(k===400&&/model/i.test(e.message))){s.mi++;if(s.mi>=ms.length){s.mi=0;s.cool=now+300000;PRI.rec(p.id,who,"fail",0,e.message.slice(0,70));PRI.warn(p.n+": koi model nahi chala. "+e.message.slice(0,60))}else PRI.rec(p.id,who,"retry",0,"model badal raha hai");throw e}
  if(k===402||k===429){const w=Math.max((e.ra||0)*1000,s.iv*2,20000);s.cool=now+w;s.iv=Math.min(60000,s.iv*1.7);PRI.rec(p.id,who,"retry",0,"limit, "+Math.round(w/1000)+"s wait");throw e}
  s.cool=now+10000;PRI.rec(p.id,who,"retry",0,String(e.message).slice(0,60));throw e}
 finally{clearTimeout(to)}};
PRI.load=p=>{const s=PRI.st(p.id),now=Date.now(),rc=PRI.ev.filter(e=>e.id===p.id&&e.ts>now-60000&&e.kind==="ok").length,fr=s.fail&&s.ok?s.fail/(s.ok+s.fail):0;return (rc+s.inflight*2+1)/p.w*(1+fr)};
PRI.pick=async()=>{for(;;){const all=PRI.P.filter(PRI.usable);if(!all.length)throw new Error("Koi API ON nahi hai. Right panel mein key daalo.");
 if(all.every(p=>PRI.st(p.id).bad))throw new Error("Saari keys galat/permission-less hain. Nayi key daalo.");
 const now=Date.now(),av=all.filter(p=>{const s=PRI.st(p.id);return s.cool<=now&&s.next<=now&&s.inflight<p.cc});
 if(av.length){av.sort((a,b)=>PRI.load(a)-PRI.load(b));const q=PRI.st(av[0].id);q.inflight++;q.next=now+(q.iv||av[0].iv);return av[0]}
 const wake=Math.min(...all.map(p=>{const s=PRI.st(p.id);return Math.max(s.cool,s.inflight>=p.cc?now+500:s.next)}));await sleep(Math.min(Math.max(wake-now,300),4000))}};
PRI.chat=async(who,sys,user,o={})=>{const t0=Date.now();let last="";
 for(let att=0;att<16;att++){if(Date.now()-t0>25*60000)break;const p=await PRI.pick(),s=PRI.st(p.id);
  try{const r=await PRI.callP(p,who,sys,user,o);s.inflight--;PRI.T.ok++;return r}catch(e){s.inflight--;last=e.message||""}}
 PRI.T.fail++;throw new Error("Saari APIs abhi busy/limit par hain. Thodi der baad Start dabao, kaam wahin se chalega. ("+String(last).slice(0,60)+")")};
PRI.parse=t=>{t=String(t).replace(/```json|```/g,"");const a=t.indexOf("{"),b=t.lastIndexOf("}");if(a<0)throw new Error("no json");const s=t.slice(a,b+1),f=s.replace(/[\u201c\u201d]/g,"'").replace(/,\s*([}\]])/g,"$1");
 for(const x of[s,f,f.replace(/\n/g," ")]){try{return JSON.parse(x)}catch(e){}}throw new Error("JSON galat")};
PRI.json=async(who,sys,user)=>{let note="";for(let i=0;i<3;i++){const t=await PRI.chat(who,sys+" Reply with ONLY one valid JSON object. Never use double quotes inside text values, use single quotes. No markdown."+note,user,{json:1});
 try{return PRI.parse(t)}catch(e){PRI.rec("gem",who,"retry",0,"JSON galat, dobara");note=" IMPORTANT: your previous reply was invalid JSON. Return strictly valid JSON."}}throw new Error("AI se sahi JSON nahi mila (3 try)")};
PRI.ping=async p=>{const s=PRI.st(p.id);s.models=null;s.mi=0;s.cool=0;s.bad=0;
 for(let i=0;i<3;i++){try{const ms=await PRI.mods(p),t0=Date.now();await PRI.callP(p,"Check","Reply with the single word OK","ping",{timeout:30000});return{ok:true,ms:Date.now()-t0,model:ms[s.mi%ms.length]}}
  catch(e){if(e.code===429||e.code===402)return{ok:true,limit:true,err:"limit lagi hai, key sahi hai"};if(e.code===401||e.code===403)return{ok:false,err:"key galat ya permission nahi"};if(i===2)return{ok:false,err:e.name==="AbortError"?"bahut slow":/fetch/i.test(e.message)?"browser ne roka (CORS) ya internet nahi":String(e.message).slice(0,80)}}}return{ok:false,err:"fail"}};
PRI.gk=()=>{const p=PRI.P[0];return PRI.usable(p)&&!PRI.st("gem").bad?PRI.cfg(p).key:""};
PRI.ttsModel=async()=>{const S=PRI.st("tts");if(S.model)return S.model;let m="gemini-2.5-flash-preview-tts";
 try{const r=await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200",{headers:{"x-goog-api-key":PRI.gk()}});if(r.ok){const j=await r.json(),l=(j.models||[]).filter(x=>/tts/i.test(x.name)&&(x.supportedGenerationMethods||[]).includes("generateContent")).map(x=>x.name.replace(/^models\//,""));m=l.find(x=>/flash/.test(x)&&!/lite/.test(x))||l[0]||m}}catch(e){}S.model=m;return m};
PRI.gtts=async(text,voice)=>{const k=PRI.gk(),S=PRI.st("tts");if(!k||S.cool>Date.now())return null;const t0=Date.now();
 try{const m=await PRI.ttsModel(),r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":k},body:JSON.stringify({contents:[{parts:[{text}]}],generationConfig:{responseModalities:["AUDIO"],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:voice}}}}})});
  if(!r.ok){if(r.status===429)S.cool=Date.now()+60000;throw new Error("HTTP "+r.status)}
  const j=await r.json(),d=j.candidates[0].content.parts.find(x=>x.inlineData).inlineData.data,bin=atob(d),n=bin.length>>1,f=new Float32Array(n);
  for(let i=0;i<n;i++){let v=bin.charCodeAt(2*i)|(bin.charCodeAt(2*i+1)<<8);if(v>32767)v-=65536;f[i]=v/32768}PRI.rec("tts","Narrator","ok",Date.now()-t0);return f}
 catch(e){PRI.rec("tts","Narrator","retry",0,e.message);return null}};
PRI.gsearch=async q=>{const k=PRI.gk();if(!k)return"";try{const ms=await PRI.mods(PRI.P[0]),r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${ms[0]}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":k},body:JSON.stringify({contents:[{parts:[{text:q}]}],tools:[{google_search:{}}]})});
 if(!r.ok)return"";const j=await r.json();return(j.candidates[0].content.parts.map(x=>x.text||"").join(" ")).slice(0,1500)}catch(e){return""}};
PRI.mount=el=>{
 el.innerHTML=`<h3>API Dashboard</h3><div id="warn"></div><div class="chips"><div>Calls<b id="c1">0</b></div><div>Task success<b id="c2">-</b></div><div>Retries<b id="c4">0</b></div><div>ON<b id="c3">0</b></div></div><canvas id="gr"></canvas>`+
 PRI.P.map(p=>`<div class="ar"><span class="dt" style="background:${p.c}"></span><span class="nn">${p.n}</span>${p.key?`<input type="password" id="k_${p.id}" autocomplete="off" placeholder="API key" value="${PRI.cfg(p).key}">`:`<span class="inf sm mut">key nahi chahiye</span>`}<input type="checkbox" id="on_${p.id}" ${PRI.cfg(p).on?"checked":""}></div><div class="as" id="s_${p.id}"></div>`).join("")+
 PRI.M.map(m=>`<div class="ar"><span class="dt" style="background:${m.c}"></span><span class="nn">${m.n}</span><span class="as" id="s_${m.id}" style="padding:0"></span></div>`).join("")+
 `<div class="sm mut" style="margin-top:6px">Free key: `+PRI.P.filter(p=>p.link).map(p=>`<a target="_blank" rel="noopener" href="${p.link}">${p.n}</a>`).join(" · ")+` · <a href="#" id="kdel">saari keys delete</a></div>`;
 PRI.P.forEach(p=>{const c=PRI.cfg(p),k=$("k_"+p.id);if(k)k.oninput=()=>{c.key=k.value.trim();const s=PRI.st(p.id);s.bad=0;s.cool=0;s.models=null;if(c.key&&!c.on){c.on=1;$("on_"+p.id).checked=1}PRI.save();PRI.upd()};$("on_"+p.id).onchange=e=>{c.on=e.target.checked;PRI.save();PRI.upd()}});
 $("kdel").onclick=e=>{e.preventDefault();if(confirm("Saari API keys is browser se delete karni hain?")){PRI.C={};PRI.save();location.reload()}};PRI.upd();setInterval(PRI.upd,1000)};
PRI.upd=()=>{if(!$("c1"))return;let n=0,rt=0;const now=Date.now();
 [...PRI.P,...PRI.M].forEach(p=>{const s=PRI.st(p.id);n+=s.calls;rt+=s.retry;const e=$("s_"+p.id);if(!e)return;const avg=s.ok?Math.round(s.ms/s.ok)+"ms":"-",ln=`${s.ok} ok · ${s.retry} retry · ${s.fail} fail · ${avg}`;
  if(p.key===undefined){e.textContent=ln;return}
  const cool=s.cool>now?Math.ceil((s.cool-now)/1000):0,us=PRI.usable(p),cf=PRI.cfg(p),d=e.previousSibling.querySelector(".dt");
  d.style.opacity=us?1:.3;e.innerHTML=(!cf.on?"OFF":!us?"key daalo":s.bad?`<span class="x">key galat</span>`:cool?`<span class="am">wait ${cool}s</span>`:"ready")+" · "+ln+(s.models?` · <i>${esc(s.models[s.mi%s.models.length]||"")}</i>`:"")+(s.err?` <span class="x">${esc(s.err.slice(0,50))}</span>`:s.note?` <span class="am">${esc(s.note.slice(0,40))}</span>`:"")});
 const tt=PRI.T.ok+PRI.T.fail;$("c1").textContent=n;$("c2").textContent=tt?Math.round(PRI.T.ok/tt*100)+"%":"-";$("c3").textContent=PRI.P.filter(PRI.usable).length;$("c4").textContent=rt;
 $("warn").innerHTML=PRI.warns.map(w=>`<div class="wn2">&#9888; ${esc(w)}</div>`).join("");PRI.draw()};
PRI.draw=()=>{const c=$("gr");if(!c)return;const d=devicePixelRatio||1,w=c.clientWidth,h=c.clientHeight;if(!w)return;if(c.width!==w*d){c.width=w*d;c.height=h*d}
 const x=c.getContext("2d");x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);const N=30,B=10000,t0=Date.now()-N*B,L=[...PRI.P,...PRI.M],D={};let mx=3;
 L.forEach(p=>{const a=Array(N).fill(0);PRI.ev.forEach(e=>{if(e.id===p.id&&e.ts>=t0&&e.kind==="ok")a[Math.min(N-1,Math.floor((e.ts-t0)/B))]++});D[p.id]=a;mx=Math.max(mx,...a)});
 x.strokeStyle="rgba(120,100,80,.15)";[.33,.66].forEach(f=>{x.beginPath();x.moveTo(0,h*f);x.lineTo(w,h*f);x.stroke()});
 const X=i=>6+i*(w-12)/(N-1),Y=v=>h-6-(h-16)*v/mx;
 L.forEach(p=>{const a=D[p.id];if(!a.some(v=>v))return;x.strokeStyle=p.c;x.lineWidth=2;x.beginPath();a.forEach((v,i)=>i?x.lineTo(X(i),Y(v)):x.moveTo(X(i),Y(v)));x.stroke()});
 PRI.ev.forEach(e=>{if(e.kind!=="ok"&&e.ts>=t0){x.fillStyle=e.kind==="fail"?"#cf5d54":"#e0a030";x.beginPath();x.arc(X(Math.min(N-1,Math.floor((e.ts-t0)/B))),e.kind==="fail"?6:11,2.5,0,7);x.fill()}})};
