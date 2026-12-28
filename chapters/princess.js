'use strict';
/* ---------- 2 · राजकुमारी की दावत ---------- */
CH.pri=(()=>{
  const W={open:{word:'खोलो',tr:'kholo',en:'open',alts:['खोलो','खोल','kholo']},crown:{word:'ताज',tr:'taaj',en:'crown',alts:['ताज','taj']},flower:{word:'फूल',tr:'phool',en:'flower',alts:['फूल','phool','ful']},
    balloon:{word:'गुब्बारा',tr:'gubbara',en:'balloon',alts:['गुब्बारा','गुब्बारे','gubbara']},dance:{word:'नाचो',tr:'naacho',en:'dance',alts:['नाचो','नाच','nacho']},pretty:{word:'सुंदर',tr:'sundar',en:'beautiful',alts:['सुंदर','सुन्दर','sundar']}};
  const BF=['#F5B5C8','#F7D97E','#C9B6F0','#A8DCCB','#FFF3C4'];
  const bfly=i=>({c:BF[i],html:'<g class="flut"><image href="img/butterfly.webp" x="-27" y="-26" width="54" height="51"/></g>'});
  let Q,B,Wd,el,out,fest;
  return {words:W,id:'pri',title:'राजकुमारी की दावत',sub:'महल · ताज · तितली',beat:.28,
    mel:['G5','E5','C5','E5','G5','A5','G5',0,'A5','G5','E5','G5','D5','E5','D5',0,'C5','D5','E5','G5','A5','C6','A5',0,'G5','E5','D5','E5','C5',0,0,0],
    cover:'<svg viewBox="0 0 118 92"><image href="img/pri-bg.jpg" x="-10" y="-60" width="138" height="245" preserveAspectRatio="none"/><image href="img/meethi.webp" x="38" y="16" width="44" height="76"/></svg>',
    svg:`<image href="img/pri-bg.jpg" x="0" y="-111" width="400" height="711" preserveAspectRatio="none"/>
<g fill="#FFF3C4">
  <path data-poke="spin:pluck" d="M40 96l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
  <path data-poke="spin:pluck" d="M362 118l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
  <path data-poke="spin:pluck" d="M112 62l2.500 6 6 2.500-6 2.500-2.500 6-2.500-6-6-2.500 6-2.500z"/>
</g>

<!-- Princess Meethi: starts small inside the doorway, walks out when the doors open -->
<ellipse id="qsh" cx="0" cy="0" rx="40" ry="7" fill="#3B2A4A" opacity="0"/>
<g id="pri" data-poke="hero" style="transform-box:view-box;transform-origin:0 0">
  <image id="priA" href="img/meethi.webp" x="-44" y="-96" width="88" height="151"/>
  <image id="priB" href="img/meethi-twirl.webp" x="-66" y="-100" width="126" height="157" style="opacity:0"/>
  <image id="crown" href="img/crown.webp" x="-21" y="-121" width="42" height="34"/>
  <ellipse cx="0" cy="-20" rx="56" ry="92" fill="transparent"/>
</g>

<g id="gate">
  <g class="leaf l"><image href="img/door-l.webp" x="147" y="279" width="53" height="121"/></g>
  <g class="leaf r"><image href="img/door-r.webp" x="200" y="279" width="53" height="121"/></g>
  <rect x="140" y="270" width="120" height="136" fill="transparent"/>
</g>

<g id="buds">
  <g class="bud" transform="translate(48 440)"><g class="fb budA"><image href="img/bud.webp" x="-17" y="-34" width="34" height="49"/></g><g class="pet fb"><image href="img/flower.webp" x="-24" y="-40" width="48" height="61"/></g><circle r="28" fill="transparent"/></g>
  <g class="bud" transform="translate(112 480)"><g class="fb budA"><image href="img/bud.webp" x="-17" y="-34" width="34" height="49"/></g><g class="pet fb"><image href="img/flower.webp" x="-24" y="-40" width="48" height="61"/></g><circle r="28" fill="transparent"/></g>
  <g class="bud" transform="translate(290 480)"><g class="fb budA"><image href="img/bud.webp" x="-17" y="-34" width="34" height="49"/></g><g class="pet fb"><image href="img/flower.webp" x="-24" y="-40" width="48" height="61"/></g><circle r="28" fill="transparent"/></g>
  <g class="bud" transform="translate(354 440)"><g class="fb budA"><image href="img/bud.webp" x="-17" y="-34" width="34" height="49"/></g><g class="pet fb"><image href="img/flower.webp" x="-24" y="-40" width="48" height="61"/></g><circle r="28" fill="transparent"/></g>
  <g class="bud" transform="translate(336 556)"><g class="fb budA"><image href="img/bud.webp" x="-17" y="-34" width="34" height="49"/></g><g class="pet fb"><image href="img/flower.webp" x="-24" y="-40" width="48" height="61"/></g><circle r="28" fill="transparent"/></g>
</g>

<!-- Pusi the kitten -->
<ellipse cx="72" cy="560" rx="32" ry="6" fill="#3B2A4A" opacity=".16"/>
<g transform="translate(72 563)"><g id="pusi" data-poke="friend" style="transform-origin:50% 100%"><image href="img/pusi.webp" x="-36" y="-87" width="72" height="87"/></g></g>

<g id="bal"><image href="img/balloon.webp" x="-27" y="-30" width="54" height="99"/></g>
<g id="wand" pointer-events="none"><image href="img/wand.webp" x="-44" y="-28" width="72" height="127"/></g>`,
    hero:{who:'पूसी',v:'hi',intro:[['यह राजकुमारी मीठी का महल है।',()=>sfx.magic()],['और यह पूसी है।',()=>{CH.pri.friendHop(true);sfx.meow()}]],greet:'पूसी को नमस्ते बोलो! बोलो — नमस्ते!',reply:'म्याऊँ! नमस्ते!',goal:'आज महल में दावत है!'},
    friend:{who:'पूसी',v:'hi'},
    endSub:'जादू की छड़ी अब तुम्हारी है — उँगली से घुमाओ!<br>ऊपर के शब्द छूकर फिर सुनो।',
    init(){Q={x:200,y:377,s:.36,tx:200,ty:377,ts:.36,j:0,v:0,spin:0};B={x:250,y:446,s:.16,ts:.16,free:false};Wd={x:200,y:230,tx:200,ty:230,on:false};out=false;fest=false;
      el={pri:$('#pri'),a:$('#priA'),b:$('#priB'),crown:$('#crown'),sh:$('#qsh'),bal:$('#bal'),wand:$('#wand')}},
    heroHop(){if(out){if(Q.j===0)Q.v=-5.5}else anim($('#pusi'),'a-hop')},
    heroSound(){out?sfx.twirl():sfx.meow()},
    friendHop(q){anim($('#pusi'),'a-hop');q||sfx.meow()},
    steer(p){if(Wd.on){Wd.tx=clamp(p.x,26,374);Wd.ty=clamp(p.y-34,skyTop+24,420)}},
    mover(){return{x:Wd.x,y:Wd.y}},
    after(){Wd.on=true;world.classList.add('s-wand')},
    party(){fest=true;let n=0;const iv=setInterval(()=>{const x=50+Math.random()*300,y=skyTop+20+Math.random()*120;sfx.boom();burst(x,y,[BF[n%5],'#fff',BF[(n+2)%5]],18,80);if(++n>8)clearInterval(iv)},420)},
    tick(t,dt,f){
      if(Q.v||Q.j){Q.v+=.5*f;Q.j+=Q.v*f;if(Q.j>=0){Q.j=0;Q.v=0}}
      Q.x+=(Q.tx-Q.x)*.035*f;Q.y+=(Q.ty-Q.y)*.035*f;Q.s+=(Q.ts-Q.s)*.035*f;
      let sx=Q.s;if(Q.spin>0){Q.spin=Math.max(0,Q.spin-dt/800);sx=Q.s*Math.cos(Q.spin*Math.PI*2)}
      const dance=Q.spin>0||(fest&&Q.j<0);
      el.pri.setAttribute('transform','translate('+Q.x.toFixed(1)+' '+(Q.y+Q.j).toFixed(1)+') scale('+sx.toFixed(3)+' '+(Q.s*(1+Math.sin(t/700)*.01)).toFixed(3)+')');
      el.a.style.opacity=dance?0:1;el.b.style.opacity=dance?1:0;el.crown.setAttribute('x',dance?-31:-21);el.crown.setAttribute('y',dance?-124:-121);
      el.sh.setAttribute('transform','translate('+Q.x.toFixed(1)+' '+(Q.y+56*Q.s).toFixed(1)+') scale('+Q.s.toFixed(2)+')');el.sh.style.opacity=out?.16:0;
      B.s+=(B.ts-B.s)*.12*f;if(B.free){B.x+=(58-B.x)*.012*f;B.y+=((skyTop+150)-B.y)*.012*f}
      el.bal.setAttribute('transform','translate('+(B.x+(B.free?Math.sin(t/900)*5:0)).toFixed(1)+' '+(B.y+(B.free?Math.cos(t/700)*4:0)).toFixed(1)+') scale('+B.s.toFixed(3)+')');
      Wd.x+=(Wd.tx-Wd.x)*.12*f;Wd.y+=(Wd.ty-Wd.y)*.12*f;
      el.wand.setAttribute('transform','translate('+Wd.x.toFixed(1)+' '+Wd.y.toFixed(1)+') rotate('+(Math.sin(t/300)*10).toFixed(1)+')');
    },
    async play(){
      const w=world.classList;let r;
      await taps('#gate',$('#gate'),()=>({x:200,y:340}),3,'दरवाज़ा खटखटाओ!','पर दरवाज़ा तो बंद है। दरवाज़ा खटखटाओ!',
        async i=>{sfx.knock();anim($('#gate'),'a-shake');await say(['ठक, ठक!','ठक, ठक, ठक!','ठक, ठक, ठक, ठक!'][i])},'दरवाज़े को छुओ!');
      r=await sayWord(W.open,'कोई नहीं आया? ज़ोर से बोलो — खोलो!');
      w.add('s-open');sfx.creak();await wait(900);out=true;Q.tx=200;Q.ty=470;Q.ts=1.05;await reward(1,W.open,r);
      hop();sfx.twirl();await say('यह रही राजकुमारी मीठी!');await wait(800);
      r=await sayWord(W.crown,'अरे! मीठी का ताज कहाँ गया? ताज को बुलाओ। बोलो — ताज!');
      w.add('s-crown');sfx.magic();await reward(2,W.crown,r);
      await taps('#pri',$('#pri'),()=>({x:Q.x,y:Q.y-104}),3,'ताज को चमकाओ!','ताज आ गया! ताज को छुओ, और उसे चमकाओ।',
        async i=>{sfx.count(i);sfx.magic();burst(Q.x+(i-1)*14,Q.y-108,['#FFE98A','#fff','#F5B5C8'],12,44);await say(COUNT[i])},'ताज को छुओ!');
      hop();await say('कितना चमकीला ताज!');await wait(800);
      r=await sayWord(W.flower,'दावत के लिए फूल चाहिए। पर बाग़ में फूल नहीं खिले। बोलो — फूल!');
      w.add('s-buds');sfx.magic();await reward(3,W.flower,r);
      await tapSet('.bud:not(.on)',$$('.bud'),'कलियों को छुओ!','कलियाँ आ गईं! हर कली को छुओ, और फूल खिलाओ।',
        async(e,i,p)=>{e.classList.add('on');sfx.pluck(PENTA[i]);burst(p.x,p.y,['#F47CA8','#FFD66B','#fff'],8,34);await say(COUNT[i])},'कली को छुओ!');
      await say('पाँच फूल खिल गए!');await wait(800);
      r=await sayWord(W.balloon,'दावत में गुब्बारा भी चाहिए! बोलो — गुब्बारा!');
      w.add('s-bal');sfx.boing();await reward(4,W.balloon,r);
      await blow('गुब्बारा तो बहुत छोटा है! इसमें हवा भरो। ज़ोर से फूँक मारो — फूऊऊ!',f=>{B.ts=.16+.84*f});
      B.free=true;sfx.boing();await wait(400);await say('गुब्बारा फूल गया! वो देखो, उड़ चला!');await wait(800);
      await sayN(W.dance,3,'अब दावत शुरू! मीठी को नचाओ। बोलो — नाचो!',['और नाचो! फिर से बोलो — नाचो!','वाह! एक बार और — नाचो!'],()=>{Q.spin=1;Q.v=-4;sfx.twirl()});
      await say('मीठी नाच रही है!');await wait(700);
      await collect({make:bfly,hi:400,label:'तितलियाँ पकड़ो!',line:'फूलों पर तितलियाँ आ गईं! जादू की छड़ी को उँगली से घुमाओ, और तितलियाँ पकड़ो!',start(){Wd.on=true;w.add('s-wand')},doneLine:'पाँचों तितलियाँ मिल गईं!'});
      r=await sayWord(W.pretty,'महल, फूल, गुब्बारा, तितलियाँ! कितना सुंदर! बोलो — सुंदर!');
      await finale(W.pretty,r,'शाबाश! मीठी की दावत बहुत सुंदर हुई!');
    }};
})();
