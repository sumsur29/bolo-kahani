'use strict';
const BUILD='10';
const FAST=/[?&]fast/.test(location.search);            // test hook: skips narration time
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], app=$('#app'), svg=$('#stage'), world=$('#world'), itemsG=$('#items'), NS='http://www.w3.org/2000/svg';
const bag=$('#bag'), micBtn=$('#mic'), okBtn=$('#ok'), ring=$('#ring'), lineEl=$('#line'), wordEl=$('#word'), glossEl=$('#gloss'), dotsEl=$('#dots'), turnEl=$('#turn'), playV=$('.v-play'), hintEl=$('#hint');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const task=x=>{window.__task=x};

/* ================= settings + progress ================= */
const S={music:1,sens:1,judge:'word',dbg:0,done:{},words:{},fresh:0};
try{Object.assign(S,JSON.parse(localStorage.getItem('bolo.v4')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('bolo.v4',JSON.stringify(S))}catch(e){}};

/* ================= cancellable waits ================= */
const CANCEL=Symbol('cancel'), aborts=new Set();
function P(setup){return new Promise((res,rej)=>{let clean=null;
  const ab=()=>{clean&&clean();rej(CANCEL)};aborts.add(ab);
  const done=v=>{if(!aborts.delete(ab))return;clean&&clean();res(v)};clean=setup(done)||null})}
const wait=ms=>P(done=>{const t=setTimeout(done,FAST?ms/10:ms);return()=>clearTimeout(t)});
const awake=()=>document.hidden?P(done=>{const h=()=>{if(!document.hidden)done()};document.addEventListener('visibilitychange',h);return()=>document.removeEventListener('visibilitychange',h)}):Promise.resolve();
function abortAll(){for(const a of [...aborts])a();aborts.clear()}

/* ================= sound ================= */
let ac=null, musicG=null, sfxG=null, noiseBuf=null, coolUntil=0;
const quiet=ms=>{coolUntil=Math.max(coolUntil,performance.now()+ms)};   // keep the mic from hearing our own sounds
function initAudio(){
  if(ac)return;ac=new (window.AudioContext||window.webkitAudioContext)();
  const comp=ac.createDynamicsCompressor();comp.connect(ac.destination);
  musicG=ac.createGain();musicG.gain.value=0;musicG.connect(comp);
  sfxG=ac.createGain();sfxG.gain.value=.9;sfxG.connect(comp);
  voGain=ac.createGain();voGain.gain.value=1.5;voGain.connect(comp);
  noiseBuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
}
function tone(o){if(!ac)return;const t=(o.t||ac.currentTime)+(o.at||0),os=ac.createOscillator(),g=ac.createGain();
  os.type=o.type||'sine';os.frequency.setValueAtTime(o.f,t);if(o.f2)os.frequency.exponentialRampToValueAtTime(o.f2,t+o.d);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(o.v||.2,t+(o.a||.012));g.gain.exponentialRampToValueAtTime(.0001,t+o.d);
  os.connect(g).connect(o.dest||sfxG);os.start(t);os.stop(t+o.d+.05)}
function hiss(o){if(!ac)return;const t=(o.t||ac.currentTime)+(o.at||0),s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
  s.buffer=noiseBuf;s.loop=true;f.type=o.ft||'bandpass';f.Q.value=o.q||1;f.frequency.setValueAtTime(o.ff,t);if(o.ff2)f.frequency.exponentialRampToValueAtTime(o.ff2,t+o.d);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(o.v||.2,t+(o.a||.01));g.gain.exponentialRampToValueAtTime(.0001,t+o.d);
  s.connect(f).connect(g).connect(o.dest||sfxG);s.start(t);s.stop(t+o.d+.05)}
const N={G2:98,C3:130.81,C4:261.63,D4:293.66,E4:329.63,G4:392,A4:440,C5:523.25,D5:587.33,E5:659.25,G5:783.99,A5:880,C6:1046.5,D6:1174.7,E6:1318.5,G6:1568};
const PENTA=[N.C5,N.D5,N.E5,N.G5,N.A5];
const bell=(f,at=0,v=.16,dest)=>{tone({f,at,d:.7,v,dest});tone({f:f*2.76,at,d:.35,v:v*.25,dest})};
const sfx={
  pop(){quiet(350);hiss({ft:'highpass',ff:1400,d:.1,v:.5});tone({f:560,f2:130,d:.17,v:.3})},
  splat(){quiet(400);hiss({ft:'lowpass',ff:1800,ff2:300,d:.22,v:.55});tone({f:220,f2:90,d:.2,v:.25})},
  boing(){quiet(450);tone({f:190,f2:640,d:.14,v:.25});tone({f:640,f2:420,at:.14,d:.2,v:.2})},
  toot(){quiet(650);[0,.012].forEach(x=>{tone({type:'sawtooth',f:233*(1+x),f2:349*(1+x),d:.22,v:.11});tone({type:'sawtooth',f:349*(1+x),f2:330*(1+x),at:.22,d:.3,v:.11})})},
  neigh(){quiet(750);[1250,1050,1180,900,760].forEach((f,i)=>tone({type:'triangle',f,f2:f*.82,at:i*.09,d:.11,v:.15}))},
  moo(){quiet(900);[0,.02].forEach(x=>{tone({type:'sawtooth',f:150*(1+x),f2:118*(1+x),d:.75,v:.1,a:.08});tone({type:'triangle',f:300,f2:236,d:.75,v:.07,a:.08})})},
  bleat(){quiet(700);for(let i=0;i<5;i++)tone({type:'sawtooth',f:520+(i%2?28:-28),at:i*.085,d:.1,v:.09})},
  cluck(){quiet(500);[0,.1,.19,.36].forEach((at,i)=>tone({type:'square',f:i===3?1150:820,f2:i===3?700:600,at,d:.06,v:.09}))},
  munch(){quiet(500);hiss({ft:'lowpass',ff:1600,d:.09,v:.4});hiss({ft:'lowpass',ff:1300,at:.16,d:.09,v:.4})},
  ding(){quiet(500);bell(N.A5,0,.2);bell(N.E6,.02,.1)},
  gallop(){quiet(700);for(let i=0;i<6;i++)tone({f:i%3===2?170:120,f2:70,at:i*.1,d:.07,v:.3})},
  meow(){quiet(650);tone({type:'triangle',f:620,f2:980,d:.18,v:.16});tone({type:'triangle',f:980,f2:540,at:.18,d:.34,v:.16})},
  chirp(){quiet(450);tone({f:2100,f2:3300,d:.09,v:.14});tone({f:2500,f2:3600,at:.13,d:.09,v:.14})},
  swish(){quiet(450);hiss({ff:700,ff2:2600,d:.3,v:.25,q:.8})},
  rustle(){quiet(400);hiss({ft:'highpass',ff:3000,d:.25,v:.16})},
  whoosh(){quiet(1300);hiss({ff:300,ff2:1800,d:.7,v:.4,q:.7});hiss({ff:1800,ff2:400,at:.5,d:.7,v:.3,q:.7})},
  twang(){quiet(600);tone({type:'sawtooth',f:520,f2:260,d:.5,v:.14});tone({f:1040,f2:520,d:.3,v:.1})},
  roll(){quiet(800);for(let i=0;i<7;i++)tone({type:'square',f:150+i*8,at:i*.09,d:.05,v:.07})},
  tick(){quiet(200);tone({f:1300,d:.05,v:.12})},
  drip(){quiet(350);tone({f:1500,f2:620,d:.12,v:.2});tone({f:900,f2:1400,at:.1,d:.08,v:.1})},
  knock(){quiet(350);tone({f:150,f2:90,d:.1,v:.5});hiss({ft:'lowpass',ff:900,d:.05,v:.4})},
  creak(){quiet(1200);tone({type:'sawtooth',f:90,f2:170,d:1,v:.07});tone({type:'sawtooth',f:136,f2:250,d:1,v:.05})},
  magic(){quiet(1100);for(let i=0;i<9;i++)bell(N.C5*Math.pow(2,[0,2,4,7,9,12,14,16,19][i]/12),i*.07,.11)},
  twirl(){quiet(900);[N.C5,N.E5,N.G5,N.C6,N.E6,N.C6,N.G5].forEach((f,i)=>bell(f,i*.075,.14))},
  boom(){quiet(600);tone({f:120,f2:50,d:.35,v:.35});hiss({ft:'highpass',ff:2500,at:.05,d:.5,v:.18})},
  bell(){quiet(700);bell(N.E5);bell(N.A5,.12)},
  pluck(f){quiet(450);f=f||PENTA[Math.random()*5|0];tone({type:'triangle',f,d:.5,v:.2});tone({f:f*2,d:.25,v:.06})},
  step(i){quiet(500);bell([N.C5,N.E5,N.G5,N.C6][i]||N.C6,0,.2)},
  count(i){quiet(300);bell(PENTA[i]||N.C6,0,.18)},
  soft(){quiet(600);bell(N.G4,0,.12);bell(N.C5,.14,.12)},
  jingle(i){quiet(1150);const k=Math.pow(2,[0,2,4,5,7,9,12][i%7]/12);
    [N.C5,N.E5,N.G5,N.C6].forEach((f,j)=>bell(f*k,j*.11,.19));bell(N.E6*k,.5,.12);bell(N.G5*k,.5,.14);
    for(let j=0;j<6;j++)tone({f:2400+Math.random()*2400,at:.5+j*.07,d:.12,v:.04})},
  win(){quiet(4200);const m=[['C5',1],['D5',1],['E5',1],['G5',2],['G5',1],['A5',1],['G5',1],['E5',2],['D5',1],['E5',1],['G5',1],['A5',1],['C6',4]];
    let t=0;m.forEach(([n,b])=>{bell(N[n],t,.2);tone({type:'triangle',f:N[n]/2,at:t,d:.3,v:.1});t+=b*.17});
    [N.C4,N.E4,N.G4,N.C5].forEach(f=>tone({type:'triangle',f,at:t-.68,d:1.6,v:.09}))}
};
/* background tune: each chapter brings its own melody and tempo */
let MEL=[],BEAT=.31,mStep=0,mNext=0,mTimer=0;
function musicStart(){if(mTimer||!ac)return;mNext=ac.currentTime+.1;
  mTimer=setInterval(()=>{if(!ac||ac.state!=='running'||!MEL.length)return;if(mNext<ac.currentTime-.05)mNext=ac.currentTime+.05;
    while(mNext<ac.currentTime+.3){const n=MEL[mStep%MEL.length],t=mNext;
      if(n){tone({type:'triangle',f:N[n],t,d:.55,v:.16,dest:musicG});tone({f:N[n]*2,t,d:.2,v:.03,dest:musicG})}
      if(mStep%8===0)tone({f:mStep%32===8?N.G2:N.C3,t,d:1.8,v:.2,a:.05,dest:musicG});
      if(mStep%4===2)hiss({ft:'highpass',ff:5000,t,d:.05,v:.03,dest:musicG});
      mNext+=BEAT;mStep=(mStep+1)%32}},90)}
let speakN=0, listeningUI=false, inTurn=false;
function mix(){if(!ac)return;const v=!S.music?0:(listeningUI||inTurn)?0:app.classList.contains('home')?.3:speakN?.22:.6;
  musicG.gain.cancelScheduledValues(ac.currentTime);musicG.gain.setTargetAtTime(v,ac.currentTime,listeningUI?.04:.2)}

/* ================= narrator =================
   Every line is pre-rendered with a Hindi neural voice (audio/*.mp3, indexed by audio/manifest.json), so she
   hears the same natural voice on every phone. A line that is missing falls back to the device voice. */
let voMap={}, voRaw=new Map(), voGain=null, voice=null;
function pickVoice(){if(!('speechSynthesis' in window))return;const v=speechSynthesis.getVoices();
  voice=v.find(x=>/^hi[-_]IN/i.test(x.lang)&&/female|lekha|swara|kiyara|google/i.test(x.name))||v.find(x=>/^hi/i.test(x.lang))||null}
if('speechSynthesis' in window){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
async function voLoad(){try{const r=await fetch('audio/manifest.json');if(r.ok)voMap=await r.json()}catch(e){voMap={}}
  const n=Object.keys(voMap).length;$('#voiceStat').textContent=n?'Recorded Hindi voice, '+n+' lines.':'Recorded voice not loaded — using the device voice.'}
const voFetch=key=>{const f=voMap[key];if(!f)return Promise.resolve(null);
  if(!voRaw.has(key))voRaw.set(key,fetch('audio/'+f).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null));return voRaw.get(key)};
function voWarm(){const keys=Object.keys(voMap);let i=0;const next=()=>{if(i<keys.length)voFetch(keys[i++]).then(next)};for(let k=0;k<4;k++)next()}   // pull the small files in early; decode only when spoken
async function voBuffer(key){const raw=await voFetch(key);if(!raw||!ac)return null;
  try{return await new Promise((res,rej)=>ac.decodeAudioData(raw.slice(0),res,rej))}catch(e){return null}}
function playBuf(buf){return P(done=>{const s=ac.createBufferSource();s.buffer=buf;s.connect(voGain);let live=true;s.onended=()=>{if(live)done()};s.start();
  return()=>{live=false;try{s.stop()}catch(e){}}})}
function deviceVoice(text,v){
  return P(done=>{
    if(!('speechSynthesis' in window)){const t=setTimeout(done,500+text.length*70);return()=>clearTimeout(t)}
    const ss=speechSynthesis;let tm=0,t0=0,live=true,ended=false,born=performance.now();
    const u=new SpeechSynthesisUtterance(text.replace(/[—…]/g,', '));u.lang='hi-IN';if(voice)u.voice=voice;u.rate=.9;u.pitch={n:1.05,hi:1.7,lo:.8,mid:1.35}[v]||1.05;
    const fin=()=>{if(live){ended=true;done()}};
    const end=()=>{const el=performance.now()-born;if(el<250){clearTimeout(tm);tm=setTimeout(fin,350+text.length*60)}else fin()};
    u.onend=end;u.onerror=end;
    const go=()=>{if(!live)return;born=performance.now();ss.speak(u);tm=setTimeout(fin,text.length*190+2600)};
    if(ss.speaking||ss.pending){ss.cancel();t0=setTimeout(go,100)}else go();
    return()=>{live=false;clearTimeout(tm);clearTimeout(t0);if(!ended)try{ss.cancel()}catch(e){}}
  });
}
async function speak(text,o={}){
  await awake();const v=o.v||'n',key=v+'|'+text;window.__lines&&window.__lines.add(key);
  speakN++;mix();
  try{
    if(FAST){await wait(400);return}
    const buf=await voBuffer(key);
    if(buf)await playBuf(buf);else await deviceVoice(text,v);
  }finally{speakN=Math.max(0,speakN-1);quiet(450);mix()}
}
async function say(text,o){lineEl.textContent=(o&&o.who?o.who+': ':'')+text;await speak(text,o)}

/* ================= microphone ================= */
const mic={state:'none',stream:null,track:null,err:''};
let analyser=null,buf=null,floor=.012,lvl=0,thNow=.03,zeroMs=0,zeroTold=false;
const det={on:false,frame:null,relax:1};
function closeMic(){try{mic.stream&&mic.stream.getTracks().forEach(t=>t.stop())}catch(e){}mic.stream=mic.track=null;analyser=null}
async function openMic(){
  closeMic();
  if(!window.isSecureContext||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){mic.state='insecure';micStat();return false}
  try{
    const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
    mic.stream=s;mic.track=s.getAudioTracks()[0];
    analyser=ac.createAnalyser();analyser.fftSize=1024;analyser.smoothingTimeConstant=0;buf=new Float32Array(analyser.fftSize);
    ac.createMediaStreamSource(s).connect(analyser);
    mic.track.onended=()=>{if(mic.state==='ok')micLost()};
    mic.state='ok';zeroMs=0;micStat();return true;
  }catch(e){
    mic.err=e&&e.name||'Error';
    mic.state={NotAllowedError:'blocked',SecurityError:'blocked',PermissionDeniedError:'blocked',NotFoundError:'nomic',DevicesNotFoundError:'nomic',OverconstrainedError:'nomic',NotReadableError:'busy',TrackStartError:'busy',AbortError:'busy'}[mic.err]||'error';
    micStat();return false;
  }
}
let lostBusy=false;
async function micLost(){if(lostBusy)return;lostBusy=true;mic.state='lost';micStat();toast('The microphone dropped out — reconnecting…');
  const ok=await openMic();lostBusy=false;
  if(!ok){mic.state='tap';toast('Microphone unavailable. She says the word, then taps the yellow button.',7000)}else toast('Microphone is back.');
  micStat()}
function micStat(){
  $('#micStat').textContent={none:'Not started yet',ok:'Listening normally',tap:'Off — playing with taps',lost:'Reconnecting…',insecure:'Needs an https address',blocked:'Blocked in the browser',nomic:'No microphone found',busy:'In use by another app',error:'Did not start ('+mic.err+')'}[mic.state];
  turnEl.textContent=mic.state==='ok'?'अब तुम बोलो!':'बोलो, फिर बटन दबाओ!';
  const rn=$('#recNote');if(rn&&S.judge==='word'&&(typeof SR==='undefined'||!SR||recBroken))rn.textContent=IOS_APP?'iPhone does not allow word checking inside a home-screen app, so any spoken try counts here. Open the link in Safari for real word checking, or use “You ✓”.':'Word check is not available in this browser, so any spoken try counts. Try Safari or Chrome, or use “You ✓”.'}
const threshold=()=>Math.min(.3,Math.max(.012,Math.max(.03,floor*3.2)*det.relax*S.sens));
const HELP={
  insecure:['Microphone needs https','This page is not on a secure address, so the browser will not offer the mic. Open the deployed https link instead. You can still play by tapping.'],
  blocked:['Microphone is blocked','Allow it for this site: tap the lock or “aA” icon in the address bar → Microphone → Allow. On iPhone also check Settings › Apps › Safari › Microphone. Then try again.'],
  nomic:['No microphone found','Check that a mic or headset is connected, then try again.'],
  busy:['Microphone is busy','Another app or a call is using it. Close that, then try again.'],
  error:['Microphone did not start','The browser reported an error. Try again, or play with taps.'],
  silent:['I can’t hear anything','The mic is on but no voice came through. Move closer, check it isn’t covered or taken over by a call or headset, or raise sensitivity in the settings (top right). Then try again.']
};
function help(kind){const h=HELP[kind]||HELP.error;$('#helpT').textContent=h[0];$('#helpB').textContent=h[1]+(kind==='error'&&mic.err?' ('+mic.err+')':'');
  app.classList.add('help');
  return P(done=>{$('#helpRetry').onclick=()=>done('retry');$('#helpTaps').onclick=()=>done('taps');
    return()=>{app.classList.remove('help');$('#helpRetry').onclick=$('#helpTaps').onclick=null}})}
let toastT=0;
function toast(msg,ms=4500){const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),ms)}

/* ---- did she say the word? ----
   'word' (default): the phone's Hindi recogniser has to hear the word itself; what it heard is shown on screen.
   'any': any spoken try, but long enough for the word.  'parent': only the grown-up's tick.  The tick always works. */
const IOS_APP=navigator.standalone===true;                 // launched from an iPhone/iPad home-screen icon
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null,recBroken=IOS_APP;
const dbg={path:'',ev:[],last:'',err:IOS_APP?'home-screen app':''};
const useSR=()=>S.judge==='word'&&!!SR&&!recBroken&&mic.state==='ok';
const norm=s=>s.toLowerCase().normalize('NFC').replace(/[\s.,!?।\u200c\u200d\u093c]/g,'');
function lev(a,b){const m=a.length,n=b.length;let p=[...Array(n+1).keys()];for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
function wordHit(tr,s){const whole=norm(tr),ws=tr.split(/\s+/).map(norm).filter(Boolean);
  return (s.alts||[s.word]).some(a=>{a=norm(a);if(whole.includes(a))return true;
    return ws.some(w=>a.length>=4?(w.length>=a.length-1&&lev(w,a)<=1):(w.length===a.length&&lev(w,a)<=1))})}
const heardEl=$('#heard'), showHeard=t=>{heardEl.textContent=t?'सुना: “'+t+'”':''};
function hearSR(s,ms){
  return P(done=>{let live=true,heard='',r=null,aborts=0,t0=0;const fin=x=>{if(live)done({r:x,heard})},stopT=setTimeout(()=>fin('timeout'),FAST?ms/4:ms);
    function start(){if(!live)return;
      try{r=rec=new SR();r.lang='hi-IN';r.interimResults=true;r.maxAlternatives=5;r.continuous=false;
        r.onspeechstart=()=>{dbg.ev.push('speech');okBtn.classList.add('heard')};
        r.onresult=e=>{const res=e.results[e.results.length-1];heard=(res[0].transcript||'').trim();showHeard(heard);dbg.ev.push((res.isFinal?'final:':'part:')+heard);
          for(let j=0;j<res.length;j++)if(wordHit(res[j].transcript,s))return fin('match');
          if(res.isFinal&&heard)fin('wrong')};
        r.onerror=e=>{if(!live)return;dbg.ev.push('err:'+e.error);dbg.err=e.error;
          if(e.error==='aborted'&&++aborts>=2){recBroken=true;micStat();return fin('error')}
          if(['not-allowed','service-not-allowed','audio-capture','language-not-supported','network'].includes(e.error)){
          recBroken=true;toast('This browser could not check the words ('+e.error+'). For now any spoken try counts — or use your ✓.',8000);fin('error')}};
        r.onend=()=>{dbg.ev.push('end');if(live&&!heard&&performance.now()-t0<350&&++aborts>=3){recBroken=true;micStat();return fin('error')}if(live)setTimeout(start,120)};
        r.start();t0=performance.now();dbg.ev.push('start')}catch(e){dbg.ev.push('throw:'+(e&&e.name));recBroken=true;fin('error')}}
    okBtn.onclick=()=>fin('ok');micBtn.onclick=()=>fin('poke');det.on=true;det.frame=null;start();
    return()=>{live=false;clearTimeout(stopT);det.on=false;okBtn.onclick=micBtn.onclick=null;okBtn.classList.remove('heard');if(r){try{r.onend=null;r.abort()}catch(e){}}rec=null}})}
/* no recogniser: listen for a voice that lasts about as long as the word */
const voiceNeed=s=>clamp(130+50*((s.tr.match(/[aeiou]+/g)||[1]).length),180,300);
function hear({ms,s,allowSoft}){
  return P(done=>{let heat=0,top=0,soft=0,gap=0,left=ms;const need=voiceNeed(s);
    det.on=true;det.frame=(dt,loud,rms,th)=>{left-=dt;
      if(loud){heat+=dt;gap=0}else{gap+=dt;heat=Math.max(0,heat-dt*.5);if(rms>floor*1.9+.006)soft+=dt}
      if(heat>top)top=heat;
      if(heat>=need){
        if(S.judge==='parent'&&mic.state==='ok'){heat=top=0;left=Math.max(left,6000);okBtn.classList.add('heard');return}   // she spoke: nudge the grown-up to confirm
        return done('voice')}
      if(allowSoft&&soft>1100&&top<60)return done('soft');
      if(left<=0)done('timeout')};
    okBtn.onclick=()=>done('ok');
    micBtn.onclick=()=>done(mic.state==='ok'?'poke':'tap');
    return()=>{det.on=false;det.frame=null;micBtn.onclick=okBtn.onclick=null;okBtn.classList.remove('heard')}})}
const needMic=async()=>{if(mic.state==='ok'&&!analyser)await openMic()};
function setListen(on){listeningUI=on;app.classList.toggle('listening',on);mix()}
/* a full "say this word" turn: checks it, models it again, and never dead-ends */
let lastSilent=false;
async function listenWord(s){
  window.__words&&window.__words.add(s.word);
  setListen(true);det.relax=1;let res=null,misses=0,quietMisses=0,softUsed=false;showHeard('');
  try{
    while(!res){
      let r;dbg.path=useSR()?'recogniser':(mic.state==='ok'?'level':'tap');dbg.ev=[];
      if(useSR()){closeMic();r=(await hearSR(s,9000)).r}                       // hand the mic to the recogniser
      else{await needMic();r=await hear({ms:misses?8500:7500,s,allowSoft:!softUsed&&mic.state==='ok'})}
      dbg.last=r;
      if(r==='ok'||r==='match')res='match';
      else if(r==='voice'||r==='tap')res=r;
      else if(r==='error')continue;
      else if(r==='poke')await say('बोलो — '+s.word+'!');
      else if(r==='soft'){softUsed=true;det.relax*=.7;await say('थोड़ा ज़ोर से! बोलो — '+s.word+'!')}
      else{misses++;det.relax*=.85;if(r==='timeout')quietMisses++;
        if(misses>=3)break;
        if(r==='wrong'||r==='short')await say('लगभग! पूरा शब्द बोलो — '+s.word+'!');
        else if(misses===1)await say('मेरे साथ बोलो… — '+s.word+'!');
        else await say('एक बार और, ज़ोर से — '+s.word+'!')}
    }
  }finally{setListen(false);det.relax=1;showHeard('')}
  lastSilent=!res&&quietMisses>=3;
  if(res)record(s.word);
  return res||'none';
}

/* ================= scene toolkit (shared by every chapter) ================= */
let ch=null, skyTop=64, started=false, resumeAt=0, hintFn=null, lastWord='', down=false;
function pt(x,y){const p=svg.createSVGPoint();p.x=x;p.y=y;return p.matrixTransform(svg.getScreenCTM().inverse())}
function measure(){const r=svg.getBoundingClientRect();if(!r.width)return;skyTop=Math.max(20,pt(r.left,r.top+62).y)}
addEventListener('resize',measure);
function anim(el,cls){if(!el)return;el.classList.remove(cls);void el.getBoundingClientRect();el.classList.add(cls);
  el.addEventListener('animationend',()=>el.classList.remove(cls),{once:true})}
function mk(tag,cls){const e=document.createElementNS(NS,tag);if(cls)e.setAttribute('class',cls);return e}
function burst(x,y,cols,n=10,spread=46){const fx=$('#fx');for(let i=0;i<n;i++){const c=mk('circle');
  c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',3+Math.random()*4);c.setAttribute('fill',cols[i%cols.length]);fx.appendChild(c);
  const a=Math.PI*2*i/n+Math.random()*.5,d=spread*(.6+Math.random()*.6);
  const an=c.animate([{transform:'translate(0,0)',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+Math.sin(a)*d+'px)',opacity:0}],{duration:650,easing:'cubic-bezier(.2,.7,.3,1)'});
  an.onfinish=()=>c.remove()}}
const star=()=>anim($('#bigstar'),'go'), hop=()=>ch&&ch.heroHop();

/* things to catch: balloons, stars, butterflies */
let items=[], itemsLive=false, lastGot=0, onGot=null;
function clearItems(){items.forEach(b=>b.el.remove());items=[];itemsLive=false;onGot=null;itemsG.innerHTML=''}
function got(b){if(!b.alive)return;b.alive=false;b.el.remove();burst(b.x,b.y,[b.c,'#fff'],12,54);sfx.pop();lastGot=performance.now();onGot&&onGot(b)}
function spawn(n,make,hi){clearItems();const xs=[52,122,196,318,356],fr=[.3,.78,.12,.86,.4],lo=skyTop+34;hi=Math.max(hi||318,lo+60);
  items=xs.slice(0,n).map((x,i)=>{const m=make(i),el=mk('g',m.html.includes('<image')?'item':'item cut');el.innerHTML=m.html+'<circle r="32" fill="transparent"/>';itemsG.appendChild(el);
    const b={x,y:lo+(hi-lo)*fr[i],c:m.c,el,ph:i*1.3,alive:true,s:0};el.addEventListener('pointerdown',e=>{e.stopPropagation();got(b)});return b});lastGot=performance.now()}

let last=0,dbgT=0;
function tick(t){
  const dt=Math.min(50,t-last||16);last=t;const f=dt/16.7;
  let rms=0,peak=0;
  if(analyser&&mic.state==='ok'){analyser.getFloatTimeDomainData(buf);let s=0;for(let i=0;i<buf.length;i++){const v=buf[i];s+=v*v;const a=v<0?-v:v;if(a>peak)peak=a}rms=Math.sqrt(s/buf.length)}
  const can=!speakN&&t>coolUntil&&!document.hidden;thNow=threshold();
  if(mic.state==='ok'){
    if(can)floor+=(rms-floor)*(rms<thNow?.03:.003);
    if(mic.track&&mic.track.readyState==='ended')micLost();
    if(det.on&&can&&analyser){zeroMs=peak===0?zeroMs+dt:0;
      if(zeroMs>6000&&!zeroTold){zeroTold=true;toast('No sound is reaching the mic. If a call or headset has it, tap the yellow button instead.',7000)}}
  }
  if(det.on&&det.frame&&can)det.frame(dt,mic.state==='ok'&&rms>thNow,rms,thNow);
  lvl+=((det.on&&can?rms:0)-lvl)*.3;
  ring.style.transform=det.on?'scale('+(1+Math.min(lvl*7,.75))+')':'';
  if(!S.dbg)$('#dbg').textContent='';else if(det.on||dbgT<t){dbgT=t+250;const d=typeof dbg==='undefined'?null:dbg;if(d&&d.path)$('#dbg').textContent='b'+BUILD+' · '+S.judge+(SR?'':' (no SR)')+(recBroken?' (SR broken'+(d.err?': '+d.err:'')+')':'')+' · '+d.path+(d.path==='level'?' '+rms.toFixed(3)+'/'+thNow.toFixed(3)+(analyser?'':' NO-STREAM'):'')+(d.ev.length?' · '+d.ev.slice(-4).join(' '):'')+(d.last?' → '+d.last:'')+(ac?' · ac:'+ac.state:'')}
  if(sheetOn){$('#meter b').style.transform='scaleX('+Math.min(1,rms/.3)+')';$('#meter u').style.left=Math.min(100,thNow/.3*100)+'%'}
  if(ch){
    ch.tick(t,dt,f,det.on&&can?10+Math.min(26,lvl*220):0);
    const m=itemsLive?ch.mover():null, helpNow=itemsLive&&t-lastGot>14000;
    for(const b of items){if(!b.alive)continue;b.s+=(1-b.s)*.06*f;
      if(helpNow){const dx=m.x-b.x,dy=m.y-b.y,d=Math.hypot(dx,dy)||1;b.x+=dx/d*16*dt/1000;b.y+=dy/d*16*dt/1000}
      const by=b.y+Math.sin(t/800+b.ph)*5;b.el.setAttribute('transform','translate('+b.x.toFixed(1)+' '+by.toFixed(1)+') scale('+b.s.toFixed(2)+')');
      if(m&&Math.hypot(m.x-b.x,m.y-by)<40)got(b)}
  }
  if(hintFn){const p=hintFn();hintEl.setAttribute('transform','translate('+p.x.toFixed(1)+' '+(p.y+Math.sin(t/260)*6).toFixed(1)+')')}
  if(ac&&ac.state!=='running'&&!document.hidden&&started&&t-resumeAt>1000){resumeAt=t;ac.resume().catch(()=>{})}
  requestAnimationFrame(tick);
}
/* everything in a scene answers a poke: data-poke="anim:sound", or hero / friend / lit / a chapter's own */
function poke(el){const k=el.dataset.poke;
  if(k==='hero'){hop();ch.heroSound()}
  else if(k==='friend'){ch.friendHop();if(!speakN&&!det.on&&lastWord)setTimeout(()=>speak(lastWord+'! '+lastWord+'!',{v:ch.friend.v}).catch(()=>{}),350)}
  else if(k==='lit'){el.classList.toggle('lit');sfx.pluck(el.classList.contains('lit')?N.G5:N.E5)}
  else if(ch.pokes&&ch.pokes[k])ch.pokes[k](el);
  else{const [a,s]=k.split(':');anim(el,'a-'+a);sfx[s]&&sfx[s]()}}
svg.addEventListener('pointerdown',e=>{down=true;if(!ch||!started)return;ch.steer&&ch.steer(pt(e.clientX,e.clientY));const el=e.target.closest('[data-poke]');if(el)poke(el)});
svg.addEventListener('pointermove',e=>{if(ch&&ch.steer&&(down||e.pointerType==='mouse'&&e.buttons))ch.steer(pt(e.clientX,e.clientY))});
addEventListener('pointerup',()=>down=false);addEventListener('pointercancel',()=>down=false);
const showHint=fn=>{hintFn=fn;hintEl.classList.add('on')}, hideHint=()=>{hintFn=null;hintEl.classList.remove('on')};

/* --- panel --- */
function showWord(s){playV.classList.add('say');wordEl.className='';wordEl.textContent=s.word;glossEl.textContent=s.tr+' · '+s.en;anim(wordEl,'bump')}
function showDo(text){playV.classList.remove('say');wordEl.className='do';wordEl.textContent=text;glossEl.textContent='';anim(wordEl,'bump')}
function dots(n,k){dotsEl.innerHTML='';for(let i=0;i<n;i++){const d=document.createElement('i');if(i<k)d.className='on';dotsEl.appendChild(d)}}
function chip(s,softly){lastWord=s.word;const b=document.createElement('button');b.className='chip'+(softly?' soft':'');b.innerHTML=(WIMG[s.word]?'<img src="img/'+WIMG[s.word]+'.webp" alt="">':'')+s.word;
  b.onclick=()=>{if(!speakN&&!det.on)speak('बोलो — '+s.word+'!').catch(()=>{})};bag.appendChild(b)}
function confetti(){const box=$('#confetti'),cols=['#E2483D','#F5B544','#5E9C6B','#8795C6','#F47CA8','#A99BEA','#fff'];box.innerHTML='';
  for(let i=0;i<60;i++){const e=document.createElement('i');e.style.left=Math.random()*100+'%';e.style.background=cols[i%cols.length];
    e.style.animationDuration=(2.4+Math.random()*2.6)+'s';e.style.animationDelay=Math.random()*1.6+'s';box.appendChild(e)}}
const NUM=['एक','दो','तीन','चार','पाँच'], COUNT=['गिनो, एक!','एक, दो!','एक, दो, तीन!','एक, दो, तीन, चार!','एक, दो, तीन, चार, पाँच!'], PRAISE=['शाबाश!','बहुत बढ़िया!','अरे वाह!','क्या बात है!','कमाल कर दिया!'];

/* --- the building blocks a chapter is written with --- */
/* say a word → returns how it went */
async function sayWord(s,line){task('say');showWord(s);await say(line);return listenWord(s)}
/* the reward beat: jingle, star, chip, and the friend repeats the word back */
async function reward(i,s,r){
  const helped=r==='none';
  if(helped){sfx.soft();await say('कोई बात नहीं! '+ch.friend.who+' बोलेगा।')}
  else{sfx.jingle(i);star();hop();burst(200,300,['#F5B544','#fff','#F47CA8'],14,90)}
  chip(s,helped);await wait(helped?200:900);
  ch.friendHop();await wait(350);
  await say(s.word+'! '+s.word+'!',{v:ch.friend.v,who:ch.friend.who});
  if(!helped)await say(r==='match'?'बिल्कुल सही!':PRAISE[i%PRAISE.length]);
  await wait(500);
}
/* wait for a touch on one of some elements; finger hint, a reminder, then a friend helps so nobody gets stuck */
function touch(els,where,remind){els=[].concat(els);if(remind&&window.__lines)window.__lines.add('n|'+remind);
  return P(done=>{const hs=els.map(el=>{const h=e=>{e.stopPropagation();done(el)};el.addEventListener('pointerdown',h);return h});
    const t1=setTimeout(()=>showHint(where),FAST?50:2400),t2=setTimeout(()=>{if(remind)speak(remind).catch(()=>{})},9000),t3=setTimeout(()=>done(null),FAST?99999:22000);
    return()=>{els.forEach((el,i)=>el.removeEventListener('pointerdown',hs[i]));clearTimeout(t1);clearTimeout(t2);clearTimeout(t3);hideHint()}})}
/* tap one thing n times */
async function taps(sel,el,where,n,label,line,each,remind){task('touch:'+sel);showDo(label);dots(n,0);await say(line);
  for(let i=0;i<n;i++){await touch(el,where,remind);dots(n,i+1);await each(i)}dots(0,0)}
/* tap each of a set, any order */
async function tapSet(sel,els,label,line,each,remind){task('touch:'+sel);showDo(label);dots(els.length,0);await say(line);
  let left=els.slice(),i=0;const box=e=>{const r=e.getBoundingClientRect(),p=pt(r.left+r.width/2,r.top+r.height/2);return p};
  while(left.length){const el=await touch(left,()=>box(left[0]),remind)||left[0];left=left.filter(x=>x!==el);dots(els.length,++i);await each(el,i-1,box(el))}dots(0,0)}
/* blow into the mic to fill a meter */
async function blow(line,on){task('blow');showWord({word:'फूऊऊ!',tr:'phoooo',en:'blow'});dots(4,0);
  await needMic();turnEl.textContent=mic.state==='ok'?'फूँक मारो!':'बटन दबाओ!';await say(line);setListen(true);
  try{await P(done=>{let acc=0,idle=0,nags=0;const need=1500,bump=v=>{acc=Math.min(need,acc+v);on(acc/need);dots(4,Math.floor(acc/need*4+.01));if(acc>=need)done()};
    det.on=true;det.frame=(dt,loud,rms,th)=>{if(loud||rms>th*.7){bump(dt);idle=0}else idle+=dt;
      if(idle>7500){idle=0;if(++nags>2){on(1);return done()}speak(nags===1?'ज़ोर से फूँक मारो — फूऊऊ!':'एक बार और — फूऊऊ!').catch(()=>{})}};
    micBtn.onclick=()=>{sfx.swish();if(mic.state!=='ok')bump(need/3)};okBtn.onclick=()=>bump(need);
    return()=>{det.on=false;det.frame=null;micBtn.onclick=okBtn.onclick=null}})}finally{setListen(false);micStat()}
  dots(0,0)}
/* say the same word n times; each one does a bit more */
async function sayN(s,n,first,nexts,each){task('say');showWord(s);dots(n,0);await say(first);
  for(let k=1;k<=n;k++){await listenWord(s);each(k);sfx.step(k);dots(n,k);anim(wordEl,'bump');if(k<n)await say(nexts[k-1])}
  dots(0,0);await wait(700);sfx.jingle(5);star();hop();chip(s)}
/* which one is it? three choices, the wrong ones gently say what they are */
async function pick(opts,ci,label,line,y0){task('pick');showDo(label);
  const slots=[100,200,310].sort(()=>Math.random()-.5),y=y0||clamp(skyTop+70,250,300);
  const els=opts.map((o,i)=>{const el=mk('g',o.html.includes('<image')?'item':'item cut');el.innerHTML='<g class="fb">'+o.html+'</g><circle r="38" fill="transparent"/>';el.setAttribute('transform','translate('+slots[i]+' '+y+')');itemsG.appendChild(el);
    el.firstChild.animate([{transform:'scale(0)'},{transform:'scale(1)'}],{duration:450,easing:'cubic-bezier(.3,1.6,.5,1)'});return el});
  window.__pick=els[ci];sfx.boing();
  try{await say(line);
    for(;;){const el=await touch(els,()=>({x:slots[ci],y}),line)||els[ci];const i=els.indexOf(el);
      if(i===ci){sfx.bell();burst(slots[ci],y,[opts[ci].c,'#fff'],14,70);break}
      anim(el.firstChild,'a-wig');sfx.boing();await say('यह तो '+opts[i].name+' है। '+opts[ci].name+' ढूँढो!')}
  }finally{els.forEach(e=>e.remove());window.__pick=null}}
/* steer and catch n things, counting in Hindi */
async function collect({n=5,make,hi,label,line,start,doneLine}){task('collect');spawn(n,make,hi);showDo(label);dots(n,0);await say(line);
  start&&start();itemsLive=true;lastGot=performance.now();
  try{await P(done=>{let k=0,q=Promise.resolve();const t1=setTimeout(()=>showHint(()=>{const b=items.find(b=>b.alive)||{x:200,y:200};return{x:b.x,y:b.y}}),FAST?50:3500);
    onGot=()=>{hideHint();sfx.count(k);const w=COUNT[k];k++;dots(n,k);q=q.then(()=>say(w)).catch(()=>{});if(k>=n)q.then(()=>done())};
    return()=>{clearTimeout(t1);onGot=null;hideHint()}})}finally{clearItems()}
  dots(0,0);await say(doneLine);await wait(700)}
/* the ending */
async function finale(s,r,line){confetti();sfx.win();chip(s,r==='none');star();ch.party&&ch.party();
  const h=setInterval(()=>{hop();ch.friendHop(true)},520);
  try{await wait(2600);await say(line)}finally{clearInterval(h)}
  await wait(600);task('end');S.done[ch.id]=(S.done[ch.id]||0)+1;save();ch.after&&ch.after();$('#endSub').innerHTML=ch.endSub;
  app.classList.remove('playing');app.classList.add('ended')}

/* ================= her word book ================= */
const WIMG={'नमस्ते':'chunmun','बादल':'cloud','लाल':'drop-red','पीला':'drop-yellow','नीला':'drop-blue','जादू':'wand','उड़ो':'tara-fly','टाटा':'tara',
  'खोलो':'door-l','ताज':'crown','फूल':'flower','गुब्बारा':'balloon','नाचो':'meethi-twirl','सुंदर':'butterfly','पतंग':'kite-red','धागा':'spool','हवा':'kite-white','ऊपर':'bl-blue','वाह':'star',
  'गाय':'cow','दूध':'milk','बकरी':'goat','मुर्गी':'hen','अंडा':'egg','घोड़ा':'horse','चलो':'gappu','आम':'mango','केला':'banana','सेब':'apple','रोटी':'roti','खाओ':'basket'};
function record(word){const w=S.words[word]||{n:0,f:Date.now()};if(!w.n)S.fresh=(S.fresh||0)+1;w.n++;w.t=Date.now();S.words[word]=w;save()}

/* ================= chapters ================= */
const CH={}, HELLO={word:'नमस्ते',tr:'namaste',en:'hello',alts:['नमस्ते','नमस्कार','namaste']};
const STAR='<image href="img/star.webp" x="-29" y="-28" width="58" height="56"/>';
const DROP=n=>'<image href="img/drop-'+n+'.webp" x="-33" y="-48" width="66" height="86"/>';
