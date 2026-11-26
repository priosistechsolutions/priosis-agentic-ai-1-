const VG={ceo:"m",mgr:"m",res:"f",wri:"m",hook:"f",rev:"f",art:"f",vid:"m",seo:"f",pari:"f"};
const VP={ceo:[.9,.95],mgr:[.8,1],res:[1.25,1.05],wri:[.95,1.1],hook:[1.4,1],rev:[1.15,.95],art:[1.3,1.1],vid:[.7,.95],seo:[1.5,1.05],pari:[1.6,1.1]};
const SND={on:true,armed:false},FH=/zira|heera|kalpana|swara|neerja|aria|jenny|samantha|susan|female|hazel|veena|priya|lekha|aditi|sapna|google.*(hindi|\u0939\u093f\u0928\u094d\u0926\u0940)/i,MH=/david|mark|hemant|ravi|prabhat|guy|rishi|daniel|james|george|ryan|\bmale\b/i;
function pickVoice(g,n){const vs=window.speechSynthesis?speechSynthesis.getVoices():[];if(!vs.length)return null;const lg=v=>/en-IN/i.test(v.lang)?0:/hi-IN/i.test(v.lang)?1:/^en/i.test(v.lang)?2:9;
 let c=vs.filter(v=>lg(v)<9&&(g==="f"?FH.test(v.name):MH.test(v.name)&&!/female/i.test(v.name)));if(!c.length)c=vs.filter(v=>lg(v)<9&&(g==="f"?!MH.test(v.name)||/female/i.test(v.name):!FH.test(v.name)));
 c.sort((a,b)=>lg(a)-lg(b));return c.length?c[n%c.length]:null}
function speak(id,t,force){return new Promise(res=>{if(!SND.on||!SND.armed||!window.speechSynthesis){res();return}
 if(speechSynthesis.speaking){if(!force){res();return}speechSynthesis.cancel()}
 const u=new SpeechSynthesisUtterance(t),v=pickVoice(VG[id]||"f",Object.keys(VG).indexOf(id)>>1),p=VP[id]||[1,1];if(v){u.voice=v;u.lang=v.lang}else u.lang="en-IN";u.pitch=p[0];u.rate=p[1];
 let d=0;const f=()=>{if(!d){d=1;res()}};u.onend=f;u.onerror=f;setTimeout(f,Math.min(9000,1800+t.length*90));speechSynthesis.speak(u)})}
document.addEventListener("click",()=>{SND.armed=true},{once:true});
