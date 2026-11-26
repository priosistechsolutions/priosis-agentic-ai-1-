async function systemCheck(){
 const ov=$("ck"),L=$("ckl"),S2=$("cks");ov.style.display="flex";L.innerHTML="";S2.textContent="";$("ckx").style.display="none";
 const row=t=>{const d=document.createElement("div");d.className="ck";d.innerHTML=`<span class="sp">&#9203;</span><b>${esc(t)}</b><small></small>`;L.appendChild(d);
  const set=(i,m)=>{d.querySelector(".sp").textContent=i;d.querySelector("small").textContent=m||""};return{ok:m=>set("\u2705",m),warn:m=>set("\u26a0\ufe0f",m),bad:m=>set("\u274c",m)}};
 const say=t=>speak("mgr",t,true),tmo=(u,ms)=>{const c=new AbortController();setTimeout(()=>c.abort(),ms);return fetch(u,{signal:c.signal,cache:"no-store"})};
 await say("System check shuru kar raha hoon");
 let r=row("Internet");try{await fetch("https://generativelanguage.googleapis.com/",{mode:"no-cors",cache:"no-store"});r.ok("connected")}catch(e){r.bad("internet nahi chal raha");S2.textContent="Internet check karo, phir dobara Start dabao.";$("ckx").style.display="";return false}
 const act=PRI.P.filter(PRI.usable);let llm=0;
 if(!act.length){r=row("API");r.bad("koi API ON nahi hai");PRI.warn("Koi API ON nahi hai. Right panel mein key daalo.");await say("Koi API chalu nahi hai. Pehle key daalo.")}
 for(let i=0;i<act.length;i++){const p=act[i];r=row(`API ${i+1}: ${p.n}`);const x=await PRI.ping(p);
  if(x.ok){llm++;r.ok(x.limit?x.err:`${x.model} · ${x.ms}ms`);await say(`API ${i+1}, ${p.n}, success`)}else{r.bad(x.err);PRI.warn(`${p.n}: ${x.err}`);await say(`API ${i+1}, ${p.n}, fail`)}}
 r=row("Image service");try{const x=await tmo("https://image.pollinations.ai/prompt/test?width=64&height=64&nologo=true",25000);x.ok?r.ok("chal rahi hai"):r.warn("HTTP "+x.status+" (placeholder image lagegi)")}catch(e){r.warn("slow/band hai, placeholder image lagegi")}
 r=row("Voice");const nv=window.speechSynthesis?speechSynthesis.getVoices().length:0;
 if(PRI.gk()){try{r.ok("narration: Gemini voice ("+await PRI.ttsModel()+"), characters: browser voice "+nv)}catch(e){r.warn("Gemini voice nahi mili")}}else r.warn("narration: Pollinations voice ya captions (Gemini key se best voice milti hai). Browser voices: "+nv);
 r=row("Video recorder");window.MediaRecorder&&HTMLCanvasElement.prototype.captureStream?r.ok("supported"):r.bad("is browser mein video record nahi hoga, Chrome use karo");
 if(!llm){S2.textContent="Koi bhi API sahi nahi chali, isliye kaam aage nahi badhega. Right panel mein key daalo ya theek karo.";await say("Koi API kaam nahi kar rahi. Kaam rok diya hai.");$("ckx").style.display="";return false}
 S2.textContent=`${llm} API ready. Kaam shuru!`;await say(`${llm} API ready hain. Kaam shuru karte hain`);await sleep(600);ov.style.display="none";return true}
$("ckx").onclick=()=>{$("ck").style.display="none"};
