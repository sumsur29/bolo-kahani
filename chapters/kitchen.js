'use strict';
/* ---------- 5 · रसोई में ---------- */
CH.kitchen=(()=>{
  const W={mango:{word:'आम',tr:'aam',en:'mango',alts:['आम','aam','am']},banana:{word:'केला',tr:'kela',en:'banana',alts:['केला','केले','kela']},apple:{word:'सेब',tr:'seb',en:'apple',alts:['सेब','seb','सेव']},
    roti:{word:'रोटी',tr:'roti',en:'roti',alts:['रोटी','roti']},milk:{word:'दूध',tr:'doodh',en:'milk',alts:['दूध','dudh','doodh']},eat:{word:'खाओ',tr:'khao',en:'eat',alts:['खाओ','खा','khao']},wow:{word:'वाह',tr:'waah',en:'wow',alts:['वाह','वा','wah']}};
  const im=(n,w,h)=>'<image href="img/'+n+'.webp" x="'+(-w/2)+'" y="'+(-h/2)+'" width="'+w+'" height="'+h+'"/>';
  const OPTS=[{c:'#F6B04A',name:'आम',html:im('mango',66,68)},{c:'#F4CF5A',name:'केला',html:im('banana',72,76)},{c:'#E0564F',name:'सेब',html:im('apple',62,72)}];
  let Q,el,fest,steam;
  return {words:W,id:'kitchen',title:'रसोई में',sub:'आम · केला · रोटी',beat:.3,
    mel:['E5','G5','E5','C5','D5','E5','D5',0,'C5','E5','G5','A5','G5','E5','G5',0,'A5','G5','E5','G5','C6','A5','G5',0,'E5','D5','C5','D5','C5',0,0,0],
    cover:'<svg viewBox="0 0 118 92"><image href="img/kitchen-bg.jpg" x="-6" y="-62" width="130" height="231" preserveAspectRatio="none"/><image href="img/mango.webp" x="18" y="34" width="36" height="37"/><image href="img/banana.webp" x="46" y="38" width="38" height="40"/><image href="img/apple.webp" x="74" y="34" width="32" height="37"/></svg>',
    svg:`<image href="img/kitchen-bg.jpg" x="0" y="-111" width="400" height="711" preserveAspectRatio="none"/>
<g id="basket" transform="translate(300 282)"><image href="img/basket.webp" x="-46.0" y="-66.5" width="92" height="66.5"/></g>
<g class="food" id="fMango" data-n="mango" transform="translate(84 276)"><g class="drop fb"><image href="img/mango.webp" x="-26.0" y="-53.6" width="52" height="53.6"/></g><circle r="30" cy="-22" fill="transparent"/></g><g class="food" id="fBanana" data-n="banana" transform="translate(150 278)"><g class="drop fb"><image href="img/banana.webp" x="-30.0" y="-63.5" width="60" height="63.5"/></g><circle r="30" cy="-22" fill="transparent"/></g><g class="food" id="fApple" data-n="apple" transform="translate(214 276)"><g class="drop fb"><image href="img/apple.webp" x="-23.0" y="-53.1" width="46" height="53.1"/></g><circle r="30" cy="-22" fill="transparent"/></g>
<g id="roti" transform="translate(112 286)"><g class="drop fb"><image href="img/roti.webp" x="-48.0" y="-61.7" width="96" height="61.7"/></g>
  <g id="steam" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"><path d="M-18-62q8-10 0-20t0-20"/><path d="M2-66q8-10 0-20t0-20"/><path d="M22-62q8-10 0-20t0-20"/></g></g>
<g id="milk" transform="translate(206 284)"><g class="drop fb"><image href="img/milk.webp" x="-20.0" y="-54.6" width="40" height="54.6"/></g></g>

<ellipse id="msh" cx="0" cy="0" rx="40" ry="7" fill="#3B2A4A" opacity=".16"/>
<g id="mee" data-poke="hero" style="transform-box:view-box;transform-origin:0 0">
  <image id="meeA" href="img/meethi.webp" x="-44" y="-96" width="88" height="151"/>
  <image id="meeB" href="img/meethi-twirl.webp" x="-66" y="-100" width="126" height="157" style="opacity:0"/>
  <ellipse cx="0" cy="-20" rx="50" ry="88" fill="transparent"/>
</g>
<ellipse cx="318" cy="566" rx="32" ry="6" fill="#3B2A4A" opacity=".16"/>
<g transform="translate(318 569)"><g id="pusi" data-poke="friend" style="transform-origin:50% 100%"><image href="img/pusi.webp" x="-36" y="-87" width="72" height="87"/></g></g>`,
    hero:{who:'मीठी',v:'mid',intro:[['यह मीठी की रसोई है।',()=>{hop();sfx.twirl()}],['और यह पूसी।',()=>{CH.kitchen.friendHop(true);sfx.meow()}]],greet:'मीठी को नमस्ते बोलो! बोलो — नमस्ते!',reply:'नमस्ते! नमस्ते!',goal:'मीठी को बहुत भूख लगी है!'},
    friend:{who:'पूसी',v:'hi'},
    endSub:'रसोई की चीज़ें छूकर देखो!<br>ऊपर के शब्द छूकर फिर सुनो।',
    init(){Q={x:88,y:470,j:0,v:0};fest=false;steam=1;el={pri:$('#mee'),a:$('#meeA'),b:$('#meeB'),sh:$('#msh'),steam:$('#steam')};
      $$('.food').forEach((f,i)=>{const m=/translate\(([\d.]+) ([\d.]+)\)/.exec(f.getAttribute('transform'));f.style.setProperty('--dx',(300-m[1]+(i-1)*17)+'px');f.style.setProperty('--dy',(-4-(i===1?8:0))+'px')})},
    heroHop(){if(Q.j===0)Q.v=-5.5},heroSound(){sfx.twirl()},
    friendHop(q){anim($('#pusi'),'a-hop');q||sfx.meow()},
    mover(){return{x:0,y:0}},
    party(){fest=true;let n=0;const iv=setInterval(()=>{burst(40+Math.random()*320,skyTop+30+Math.random()*140,['#F6B04A','#E0564F','#F4CF5A','#fff'],12,60);if(++n>7)clearInterval(iv)},380)},
    tick(t,dt,f){
      if(Q.v||Q.j){Q.v+=.5*f;Q.j+=Q.v*f;if(Q.j>=0){Q.j=0;Q.v=0}}
      const dance=fest&&Q.j<0;
      el.pri.setAttribute('transform','translate('+Q.x+' '+(Q.y+Q.j).toFixed(1)+') scale(1.12 '+(1.12*(1+Math.sin(t/700)*.01)).toFixed(3)+')');
      el.a.style.opacity=dance?0:1;el.b.style.opacity=dance?1:0;
      el.sh.setAttribute('transform','translate('+Q.x+' '+(Q.y+62)+')');
    },
    async play(){
      const w=world.classList;let r;
      r=await sayWord(W.mango,'मेज़ तो खाली है! चलो, फल बुलाते हैं। फलों का राजा कौन? बोलो — आम!');
      w.add('s-mango');sfx.boing();await reward(1,W.mango,r);
      r=await sayWord(W.banana,'अब एक पीला, लंबा फल। बोलो — केला!');
      w.add('s-banana');sfx.boing();await reward(2,W.banana,r);
      r=await sayWord(W.apple,'और एक लाल, गोल फल। बोलो — सेब!');
      w.add('s-apple');sfx.boing();await reward(3,W.apple,r);
      await pick(OPTS,1,'केले को छुओ!','इनमें से केला कौन सा है? उसे छुओ!',Math.max(skyTop+60,160));
      hop();await say('हाँ, यह रहा केला!');await wait(600);
      await tapSet('.food:not(.in)',$$('.food'),'फल टोकरी में डालो!','अब सारे फल टोकरी में रखो। हर फल को छुओ!',
        async(e,i,p)=>{e.classList.add('in');sfx.pluck(PENTA[i]);await wait(350);burst(300,262,['#F4CF5A','#fff'],6,24);await say(COUNT[i])},'फल को छुओ!');
      await say('टोकरी भर गई!');await wait(700);
      r=await sayWord(W.roti,'अब खाना! गरम-गरम, गोल-गोल। बोलो — रोटी!');
      w.add('s-roti');sfx.boing();await reward(4,W.roti,r);
      await blow('रोटी बहुत गरम है! इसे ठंडा करो। ज़ोर से फूँक मारो — फूऊऊ!',f=>{el.steam.style.opacity=.9*(1-f)});
      el.steam.style.opacity=0;await say('अब रोटी ठंडी हो गई!');await wait(700);
      r=await sayWord(W.milk,'रोटी के साथ कुछ पीने को भी चाहिए। सफ़ेद-सफ़ेद, मीठा-मीठा। बोलो — दूध!');
      w.add('s-milkg');sfx.drip();await reward(5,W.milk,r);
      await sayN(W.eat,3,'खाना तैयार है! मीठी को खिलाओ। बोलो — खाओ!',['और खाओ! फिर से बोलो — खाओ!','वाह! एक बार और — खाओ!'],n=>{w.add('s-eat'+n);sfx.munch();hop()});
      await say('मीठी ने सब खा लिया!');await wait(700);
      r=await sayWord(W.wow,'पेट भर गया! कितना स्वाद था! बोलो — वाह!');
      await finale(W.wow,r,'शाबाश! तुमने मीठी को खाना खिलाया!');
    }};
})();
