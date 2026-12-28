'use strict';
/* ================= running a chapter ================= */
let run=0;
async function story(id){
  abortAll();ch=null;clearItems();bag.innerHTML='';$('#confetti').innerHTML='';$('#fx').innerHTML='';dots(0,0);hideHint();lastWord='';
  listeningUI=false;det.on=false;det.frame=null;det.relax=1;lineEl.textContent='';wordEl.textContent='';glossEl.textContent='';playV.classList.remove('say');
  const c=CH[id];world.innerHTML=c.svg;world.setAttribute('class','');c.init();ch=c;MEL=c.mel;BEAT=c.beat;mStep=0;
  app.className='playing';measure();mix();task('mic');
  /* microphone, done properly: say why it failed, let them retry, or play by tap */
  if(mic.state!=='ok'&&mic.state!=='tap'){
    for(;;){const me=++run;const ok=await openMic();if(me!==run)throw CANCEL;if(ok){if(useSR())closeMic();break}
      const k=await help(mic.state);if(k==='taps'){mic.state='tap';micStat();break}}
  }
  await wait(500);
  for(const [text,fn] of c.hero.intro){await say(text);fn&&fn();await wait(900)}
  /* hello: teaches the game and proves the mic actually hears her */
  for(;;){
    task('say');showWord(HELLO);await say(c.hero.greet);
    const r=await listenWord(HELLO);
    if(r==='none'&&lastSilent&&mic.state==='ok'){const k=await help('silent');
      if(k==='taps'){mic.state='tap';micStat();break}
      await openMic();if(mic.state!=='ok'){mic.state='tap';micStat();break}if(useSR())closeMic();continue}
    break;
  }
  sfx.jingle(0);hop();c.heroSound();await say(c.hero.reply,{v:c.hero.v,who:c.hero.who});
  await wait(600);await say(c.hero.goal);await wait(500);
  await c.play();
}
let curId='uni';
function begin(id){
  curId=id||curId;initAudio();ac.resume().catch(()=>{});musicStart();if(!started)voWarm();started=true;
  if('speechSynthesis' in window&&!FAST){try{speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(' '))}catch(e){}}
  if(navigator.wakeLock)navigator.wakeLock.request('screen').catch(()=>{});
  story(curId).catch(e=>{if(e!==CANCEL)throw e});
}
function goHome(){abortAll();run++;clearItems();listeningUI=false;det.on=false;det.frame=null;try{speechSynthesis.cancel()}catch(e){}
  app.className='home';renderHome();mix();task('home')}
function renderHome(){const box=$('#cards');box.innerHTML='';
  ['uni','pri','kite'].forEach(id=>{const c=CH[id],b=document.createElement('button');b.className='card'+(S.done[id]?' done':'');b.dataset.ch=id;
    b.innerHTML=c.cover+'<div><b>'+c.title+'</b><span>'+c.sub+'</span></div><em>★</em>';b.onclick=()=>begin(id);box.appendChild(b)})}
$('#replay').onclick=()=>begin();$('#more').onclick=goHome;$('#homeBtn').onclick=goHome;

/* ================= grown-ups sheet ================= */
let sheetOn=false;
const SEGS=[['#segSens','sens'],['#segMusic','music'],['#segJudge','judge']];
function segs(){SEGS.forEach(([id,k])=>$$(id+' button').forEach(b=>b.classList.toggle('on',String(b.dataset.v)===String(S[k]))));
  $$('#segJudge button')[0].style.display=SR?'':'none';if(!SR&&S.judge==='word')$$('#segJudge button')[1].classList.add('on')}
SEGS.forEach(([id,k])=>$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;S[k]=k==='judge'?b.dataset.v:+b.dataset.v;save();segs();mix()});
$('#gear').onclick=()=>{sheetOn=true;$('#sheet').classList.add('on');micStat()};
$('#sheetClose').onclick=()=>{sheetOn=false;$('#sheet').classList.remove('on')};
$('#sheet').onclick=e=>{if(e.target.id==='sheet')$('#sheetClose').onclick()};
$('#micRetest').onclick=async()=>{initAudio();ac.resume().catch(()=>{});const ok=await openMic();toast(ok?'Microphone is on.':HELP[mic.state]?HELP[mic.state][0]:'Microphone did not start',4000);if(!ok&&started)mic.state='tap';micStat()};
segs();micStat();renderHome();task('home');voLoad();

document.addEventListener('visibilitychange',()=>{
  if(document.hidden){try{speechSynthesis.cancel()}catch(e){}}
  else if(started){ac&&ac.resume().catch(()=>{});if(navigator.wakeLock)navigator.wakeLock.request('screen').catch(()=>{});
    if(mic.state==='ok'&&mic.track&&mic.track.readyState==='ended')micLost()}
});
measure();requestAnimationFrame(tick);
$('#sheet h2').insertAdjacentHTML('beforeend',' <small style="opacity:.4;font-weight:500;font-size:12px">build '+BUILD+'</small>');
