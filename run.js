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
    for(;;){const me=++run;const ok=await openMic();if(me!==run)throw CANCEL;if(ok)break;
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
      await openMic();if(mic.state!=='ok'){mic.state='tap';micStat();break}continue}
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
  app.className='home';showTab('Home');mix();task('home')}
const THEMES=[
  {title:'जादुई दुनिया',eps:['uni','pri',{soon:'परी का बगीचा'}]},
  {title:'घर-आँगन',eps:['kite','kitchen',{soon:'नहाने का समय'}]},
  {title:'जानवरों की दुनिया',eps:['farm',{soon:'जंगल की सैर'},{soon:'चिड़ियाघर'}]}
];
const TROPHY='<svg viewBox="0 0 24 24"><path d="M7 4h10v4a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3.500 3M17 6h3a3 3 0 0 1-3.500 3M12 13v4M8.500 20h7" fill="none" stroke="#C98A2B" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const LOCK='<svg viewBox="0 0 24 24"><rect x="5" y="10.500" width="14" height="10" rx="2.500" fill="#2E2A5A"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500" fill="none" stroke="#2E2A5A" stroke-width="2.400"/></svg>';
const ALLW=(()=>{const seen=new Set(),out=[];[HELLO,...Object.values(CH).flatMap(c=>Object.values(c.words))].forEach(w=>{if(!seen.has(w.word)){seen.add(w.word);out.push(w)}});return out})();
const pic=w=>WIMG[w]?'<img src="img/'+WIMG[w]+'.webp" alt="">':'';
const hiNum=n=>String(n);
function when(t){const d=Math.floor((new Date().setHours(0,0,0,0)-new Date(t).setHours(0,0,0,0))/864e5);return d<=0?'आज':d===1?'कल':d+' दिन पहले'}
function renderHome(){const box=$('#themes');box.innerHTML='';
  THEMES.forEach(th=>{const live=th.eps.filter(e=>typeof e==='string'),done=live.filter(id=>S.done[id]).length;
    const sec=document.createElement('section');sec.className='theme';
    sec.innerHTML='<h2>'+th.title+'</h2><div class="prog"><div class="bar"><b style="width:'+(th.eps.length?done/th.eps.length*100:0)+'%"></b></div>'+TROPHY+'<span>'+done+' / '+th.eps.length+'</span></div><div class="row2"></div>';
    const row=sec.querySelector('.row2');
    th.eps.forEach(e=>{const b=document.createElement('button');
      if(typeof e==='string'){const c=CH[e];b.className='ep'+(S.done[e]?' done':'');b.dataset.ch=e;
        b.innerHTML='<div class="cv">'+c.cover+(S.done[e]?'<span class="tag">'+TROPHY.replace('#C98A2B','#2E2A5A')+'</span>':'')+'</div><b>'+c.title+'</b>';b.onclick=()=>begin(e)}
      else{b.className='ep soon';b.disabled=true;b.innerHTML='<div class="cv"><span>जल्द आ रहा है</span><span class="tag">'+LOCK+'</span></div><b>'+e.soon+'</b>'}
      row.appendChild(b)});
    box.appendChild(sec)});
  badge()}
function badge(){const b=$('#keepBadge');b.textContent=S.fresh||'';b.classList.toggle('on',!!S.fresh)}
function hearWord(w,el){initAudio();ac.resume().catch(()=>{});if(el){el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}
  sfx.pluck();speak(w+'! '+w+'!',{v:'hi'}).catch(()=>{})}
function renderKeeps(){const got=ALLW.filter(w=>S.words[w.word]);
  $('#keepLead').textContent=got.length+' / '+ALLW.length+' स्टिकर मिले। छूकर शब्द सुनो!';
  const box=$('#keeps');box.innerHTML='';
  [...got,...ALLW.filter(w=>!S.words[w.word])].forEach(w=>{const b=document.createElement('button'),has=!!S.words[w.word];
    b.className='kp'+(has?'':' no');b.innerHTML=has?'<i>'+pic(w.word)+'</i>'+w.word:'<i>?</i>·';
    if(has)b.onclick=()=>hearWord(w.word,b);else b.disabled=true;box.appendChild(b)});
  S.fresh=0;save();badge()}
let meTab='chart',meSort='n';
function renderMe(){const box=$('#meBody');$$('#meSeg button').forEach(b=>b.classList.toggle('on',b.dataset.v===meTab));
  if(meTab==='troph'){box.innerHTML='';
    Object.values(CH).forEach(c=>{const n=S.done[c.id]||0,d=document.createElement('div');d.className='tro'+(n?'':' no');
      d.innerHTML='<div class="cv">'+c.cover+'</div><div>'+c.title+'<small>'+(n?n+' बार पूरी की':'अभी बाकी है')+'</small></div>';box.appendChild(d)});return}
  const list=ALLW.filter(w=>S.words[w.word]).map(w=>({w:w.word,...S.words[w.word]}));
  if(!list.length){box.innerHTML='<p class="empty">अभी कोई शब्द नहीं बोला।<br>एक कहानी खेलो, फिर यहाँ आओ!</p>';return}
  const total=list.reduce((a,x)=>a+x.n,0),top=[...list].sort((a,b)=>b.n-a.n||b.t-a.t),max=top[0].n;
  let h='<p class="lead">अब तक '+list.length+' शब्द, कुल '+total+' बार बोले।</p><div class="podium">';
  [[1,'p2'],[0,'p1'],[2,'p3']].forEach(([i,c])=>{const x=top[i];if(x)h+='<div class="pod '+c+'"><i>'+pic(x.w)+'</i>'+x.w+'<div class="blk">'+(i+1)+'<small>'+x.n+' बार</small></div></div>'});
  h+='</div><div class="sorts"><button data-s="n">सबसे ज़्यादा</button><button data-s="t">नए</button><button data-s="a">अ से ज्ञ</button></div><div id="wrows"></div>';
  box.innerHTML=h;
  const rows=()=>{const l=[...list].sort(meSort==='n'?(a,b)=>b.n-a.n||b.t-a.t:meSort==='t'?(a,b)=>b.t-a.t:(a,b)=>a.w.localeCompare(b.w,'hi'));
    $$('.sorts button').forEach(b=>b.classList.toggle('on',b.dataset.s===meSort));
    $('#wrows').innerHTML=l.map(x=>'<div class="wr" data-w="'+x.w+'"><i>'+pic(x.w)+'</i><div class="m"><div class="t">'+x.w+'<small>'+when(x.t)+'</small></div><div class="bar"><b style="width:'+Math.max(8,x.n/max*100)+'%"></b></div></div><em>×'+x.n+'</em></div>').join('');
    $$('.wr').forEach(r=>r.onclick=()=>hearWord(r.dataset.w,r.querySelector('i')))};
  $$('.sorts button').forEach(b=>b.onclick=()=>{meSort=b.dataset.s;rows()});rows()}
function showTab(t){$$('.pg').forEach(p=>p.classList.toggle('on',p.id==='pg'+t));$$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
  if(t==='Home')renderHome();else if(t==='Keep')renderKeeps();else renderMe();task('home:'+t)}
$$('#tabs button').forEach(b=>b.onclick=()=>showTab(b.dataset.t));
$$('#meSeg button').forEach(b=>b.onclick=()=>{meTab=b.dataset.v;renderMe()});
$('#replay').onclick=()=>begin();$('#more').onclick=goHome;$('#homeBtn').onclick=goHome;

/* ================= grown-ups sheet ================= */
let sheetOn=false;
const SEGS=[['#segSens','sens'],['#segMusic','music'],['#segJudge','judge'],['#segDbg','dbg']];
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
