'use strict';
/* ---------- 2 · राजकुमारी की दावत ---------- */
CH.pri=(()=>{
  const W={open:{word:'खोलो',tr:'kholo',en:'open',alts:['खोलो','खोल','kholo']},crown:{word:'ताज',tr:'taaj',en:'crown',alts:['ताज','taj']},flower:{word:'फूल',tr:'phool',en:'flower',alts:['फूल','phool','ful']},
    balloon:{word:'गुब्बारा',tr:'gubbara',en:'balloon',alts:['गुब्बारा','गुब्बारे','gubbara']},dance:{word:'नाचो',tr:'naacho',en:'dance',alts:['नाचो','नाच','nacho']},pretty:{word:'सुंदर',tr:'sundar',en:'beautiful',alts:['सुंदर','सुन्दर','sundar']}};
  const BF=['#F47CA8','#FFD66B','#A99BEA','#6FB7F0','#FFF3C4'];
  const bfly=i=>({c:BF[i],html:'<g class="flut"><ellipse cx="-10" cy="-5" rx="11" ry="14" fill="'+BF[i]+'"/><ellipse cx="10" cy="-5" rx="11" ry="14" fill="'+BF[i]+'"/><ellipse cx="-7" cy="10" rx="7" ry="8" fill="'+BF[i]+'" opacity=".85"/><ellipse cx="7" cy="10" rx="7" ry="8" fill="'+BF[i]+'" opacity=".85"/></g><rect x="-2" y="-12" width="4" height="24" rx="2" fill="#3A2A4A"/>'});
  let Q,B,Wd,el,out;
  return {id:'pri',title:'राजकुमारी की दावत',sub:'महल · ताज · तितली',beat:.28,
    mel:['G5','E5','C5','E5','G5','A5','G5',0,'A5','G5','E5','G5','D5','E5','D5',0,'C5','D5','E5','G5','A5','C6','A5',0,'G5','E5','D5','E5','C5',0,0,0],
    cover:'<svg viewBox="0 0 118 92"><rect width="118" height="92" fill="#7766C2"/><rect y="40" width="118" height="52" fill="#E59CC4"/><rect y="78" width="118" height="14" fill="#8FD0A4"/><rect x="18" y="40" width="18" height="40" fill="#F3CFE0"/><path d="M14 40L27 16 40 40z" fill="#A99BEA"/><rect x="82" y="40" width="18" height="40" fill="#F3CFE0"/><path d="M78 40L91 16 104 40z" fill="#A99BEA"/><rect x="34" y="50" width="50" height="30" fill="#FBE4EE"/><rect x="49" y="28" width="20" height="24" fill="#F3CFE0"/><path d="M45 28L59 4 73 28z" fill="#F47CA8"/><path d="M51 80V68a8 8 0 0 1 16 0v12z" fill="#8A5A6E"/><path d="M96 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFF3C4"/><path d="M16 8l1.500 4 4 1.500-4 1.500-1.500 4-1.500-4-4-1.500 4-1.500z" fill="#FFF3C4"/></svg>',
    svg:`<defs><linearGradient id="skyB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7766C2"/><stop offset=".5" stop-color="#E59CC4"/><stop offset=".8" stop-color="#FCD9BE"/></linearGradient></defs>
<rect y="-400" width="400" height="1000" fill="url(#skyB)"/>
<g class="cut"><path data-poke="squish:bell" d="M64 84a28 28 0 1 0 24 42a23 23 0 1 1-24-42z" fill="#FFF3C4"/></g>
<g fill="#FFF3C4">
  <path data-poke="spin:pluck" d="M140 90l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
  <path data-poke="spin:pluck" d="M330 80l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
  <path data-poke="spin:pluck" d="M262 136l2.500 6 6 2.500-6 2.500-2.500 6-2.500-6-6-2.500 6-2.500z"/>
  <path data-poke="spin:pluck" d="M30 196l2.500 6 6 2.500-6 2.500-2.500 6-2.500-6-6-2.500 6-2.500z"/>
  <path data-poke="spin:pluck" d="M372 200l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
</g>
<path d="M-10 446Q90 384 200 424T410 404V600H-10z" fill="#B49AD8" opacity=".7"/>
<path d="M-10 446Q200 426 410 446V600H-10z" fill="#8FD0A4"/>
<path d="M170 440L230 440 286 600 114 600z" fill="#F8E6CC"/>

<!-- the palace -->
<g class="cut">
  <rect x="62" y="232" width="56" height="212" fill="#F3CFE0"/><path d="M50 232L90 148 130 232z" fill="#A99BEA"/><path d="M90 148v-24l19 8.500-19 8.500z" fill="#FFD66B"/>
  <rect class="win" data-poke="lit" x="80" y="264" width="20" height="30" rx="10" fill="#C79BB3"/><rect class="win" data-poke="lit" x="80" y="330" width="20" height="30" rx="10" fill="#C79BB3"/>
  <rect x="282" y="232" width="56" height="212" fill="#F3CFE0"/><path d="M270 232L310 148 350 232z" fill="#A99BEA"/><path d="M310 148v-24l19 8.500-19 8.500z" fill="#FFD66B"/>
  <rect class="win" data-poke="lit" x="300" y="264" width="20" height="30" rx="10" fill="#C79BB3"/><rect class="win" data-poke="lit" x="300" y="330" width="20" height="30" rx="10" fill="#C79BB3"/>
</g>
<g class="cut">
  <rect x="168" y="188" width="64" height="110" fill="#F3CFE0"/><path d="M154 188L200 100 246 188z" fill="#F47CA8"/><path d="M200 100v-28l23 10-23 10z" fill="#FFD66B"/>
  <rect class="win" data-poke="lit" x="189" y="212" width="22" height="34" rx="11" fill="#C79BB3"/>
</g>
<g class="cut">
  <g fill="#FBE4EE"><rect x="110" y="292" width="180" height="152"/><rect x="110" y="278" width="20" height="16"/><rect x="142" y="278" width="20" height="16"/><rect x="174" y="278" width="20" height="16"/><rect x="206" y="278" width="20" height="16"/><rect x="238" y="278" width="20" height="16"/><rect x="270" y="278" width="20" height="16"/></g>
  <rect class="win" data-poke="lit" x="126" y="318" width="22" height="32" rx="11" fill="#C79BB3"/><rect class="win" data-poke="lit" x="252" y="318" width="22" height="32" rx="11" fill="#C79BB3"/>
  <path d="M154 444v-64a46 46 0 0 1 92 0v64z" fill="#C79BB3"/>
  <path d="M164 444v-62a36 36 0 0 1 72 0v62z" fill="#5A3B58"/>
  <ellipse cx="200" cy="430" rx="30" ry="46" fill="#FFD66B" opacity=".35"/>
</g>

<!-- Princess Meethi -->
<g id="pri" data-poke="hero" style="transform-box:view-box;transform-origin:0 0"><g class="cut">
  <ellipse cx="0" cy="-58" rx="26" ry="27" fill="#3A2A4A"/>
  <path d="M-20-48Q-36-20-27 8" stroke="#3A2A4A" stroke-width="11" stroke-linecap="round" fill="none"/><circle cx="-28" cy="4" r="6" fill="#F47CA8"/>
  <path d="M-15-8Q-44 38-47 62Q0 78 47 62Q44 38 15-8z" fill="#F47CA8"/>
  <path d="M-47 62Q0 78 47 62L45.500 52Q0 67-45.500 52z" fill="#FFD66B"/>
  <g fill="#FFD66B"><circle cx="-22" cy="34" r="2.600"/><circle cx="0" cy="40" r="2.600"/><circle cx="22" cy="34" r="2.600"/><circle cx="-10" cy="16" r="2.200"/><circle cx="10" cy="16" r="2.200"/></g>
  <path d="M-14-22Q-31-8-28 8" stroke="#D9A074" stroke-width="8" stroke-linecap="round" fill="none"/>
  <path d="M14-22Q32-14 36-32" stroke="#D9A074" stroke-width="8" stroke-linecap="round" fill="none"/>
  <rect x="-15" y="-31" width="30" height="29" rx="9" fill="#A99BEA"/>
  <path d="M-15-27Q6-14 15 3L15-9Q5-22-8-31z" fill="#FFD66B"/>
  <rect x="-5" y="-40" width="10" height="12" fill="#D9A074"/>
  <circle cx="0" cy="-56" r="21" fill="#D9A074"/>
  <path d="M-21-58Q-12-82 0-75Q12-82 21-58Q10-69 0-66Q-10-69-21-58z" fill="#3A2A4A"/>
  <g class="lid"><circle cx="-8" cy="-53" r="3.300" fill="#2E2A5A"/><circle cx="8" cy="-53" r="3.300" fill="#2E2A5A"/></g>
  <circle cx="-13" cy="-46" r="4.500" fill="#F08FA8" opacity=".7"/><circle cx="13" cy="-46" r="4.500" fill="#F08FA8" opacity=".7"/>
  <path d="M-6-44q6 5 12 0" stroke="#7A3B3B" stroke-width="2" fill="none" stroke-linecap="round"/>
  <circle cx="0" cy="-64" r="2" fill="#E2483D"/>
  <g id="crown"><path d="M-17-74l3-19 7 11 7-16 7 16 7-11 3 19z" fill="#FFD66B" stroke="#E9A93A" stroke-width="1.500" stroke-linejoin="round"/>
    <circle class="gem g0" cx="-8" cy="-79" r="3.400" fill="#E2483D"/><circle class="gem g1" cx="0" cy="-82" r="3.800" fill="#6FB7F0"/><circle class="gem g2" cx="8" cy="-79" r="3.400" fill="#5E9C6B"/></g>
  <ellipse cx="0" cy="-10" rx="56" ry="92" fill="transparent"/>
</g></g>

<g id="gate"><path class="leaf l" d="M164 444v-62a36 36 0 0 1 36-36v98z" fill="#8A5A6E"/><path class="leaf r" d="M236 444v-62a36 36 0 0 0-36-36v98z" fill="#8A5A6E"/>
  <g class="knobs" fill="#FFD66B"><circle cx="192" cy="402" r="3.500"/><circle cx="208" cy="402" r="3.500"/></g>
  <path d="M150 448v-68a50 50 0 0 1 100 0v68z" fill="transparent"/></g>

<g class="cut"><g fill="#6FBF8B"><circle cx="38" cy="478" r="34"/><circle cx="80" cy="492" r="26"/><circle cx="362" cy="478" r="34"/><circle cx="320" cy="492" r="26"/></g>
  <g fill="#5FAE7C"><circle cx="14" cy="498" r="24"/><circle cx="388" cy="498" r="24"/></g></g>
<g id="buds">
  <g class="bud" transform="translate(36 452)" style="color:#F47CA8"><g class="pet fb"><g fill="currentColor"><circle cy="-9" r="7"/><circle cx="-9" cy="-2" r="7"/><circle cx="9" cy="-2" r="7"/><circle cx="-5" cy="8" r="7"/><circle cx="5" cy="8" r="7"/></g><circle r="5" fill="#FFD66B"/></g><ellipse class="closed" rx="5" ry="8" fill="currentColor"/><circle r="26" fill="transparent"/></g>
  <g class="bud" transform="translate(82 470)" style="color:#FFF3C4"><g class="pet fb"><g fill="currentColor"><circle cy="-9" r="7"/><circle cx="-9" cy="-2" r="7"/><circle cx="9" cy="-2" r="7"/><circle cx="-5" cy="8" r="7"/><circle cx="5" cy="8" r="7"/></g><circle r="5" fill="#F47CA8"/></g><ellipse class="closed" rx="5" ry="8" fill="currentColor"/><circle r="26" fill="transparent"/></g>
  <g class="bud" transform="translate(318 470)" style="color:#C9B6F0"><g class="pet fb"><g fill="currentColor"><circle cy="-9" r="7"/><circle cx="-9" cy="-2" r="7"/><circle cx="9" cy="-2" r="7"/><circle cx="-5" cy="8" r="7"/><circle cx="5" cy="8" r="7"/></g><circle r="5" fill="#FFD66B"/></g><ellipse class="closed" rx="5" ry="8" fill="currentColor"/><circle r="26" fill="transparent"/></g>
  <g class="bud" transform="translate(364 452)" style="color:#F47CA8"><g class="pet fb"><g fill="currentColor"><circle cy="-9" r="7"/><circle cx="-9" cy="-2" r="7"/><circle cx="9" cy="-2" r="7"/><circle cx="-5" cy="8" r="7"/><circle cx="5" cy="8" r="7"/></g><circle r="5" fill="#FFD66B"/></g><ellipse class="closed" rx="5" ry="8" fill="currentColor"/><circle r="26" fill="transparent"/></g>
  <g class="bud" transform="translate(322 540)" style="color:#FFD66B"><path d="M0 30V4" stroke="#5FAE7C" stroke-width="4" stroke-linecap="round"/><g class="pet fb"><g fill="currentColor"><circle cy="-9" r="7"/><circle cx="-9" cy="-2" r="7"/><circle cx="9" cy="-2" r="7"/><circle cx="-5" cy="8" r="7"/><circle cx="5" cy="8" r="7"/></g><circle r="5" fill="#F47CA8"/></g><ellipse class="closed" rx="5" ry="8" fill="currentColor"/><circle r="26" fill="transparent"/></g>
</g>

<!-- Pusi the cat -->
<g class="cut" transform="translate(80 556)"><g id="pusi" data-poke="friend" style="transform-origin:50% 100%">
  <path d="M18 16q28 0 21-28" stroke="#FFF7EE" stroke-width="8" stroke-linecap="round" fill="none"/>
  <ellipse cx="0" cy="6" rx="22" ry="24" fill="#FFF7EE"/>
  <path d="M-17-34l1-21 15 11z" fill="#FFF7EE"/><path d="M17-34l-1-21-15 11z" fill="#FFF7EE"/><path d="M-13-38l1-10 7 5z" fill="#F9B8C9"/><path d="M13-38l-1-10-7 5z" fill="#F9B8C9"/>
  <circle cx="0" cy="-26" r="19" fill="#FFF7EE"/>
  <circle cx="-7" cy="-28" r="3" fill="#2E2A5A"/><circle cx="7" cy="-28" r="3" fill="#2E2A5A"/><path d="M-2.500-21h5l-2.500 3z" fill="#F47CA8"/>
  <path d="M-12-20h-12M-12-17l-11 3M12-20h12M12-17l11 3" stroke="#C9B9AE" stroke-width="1.200" stroke-linecap="round"/>
  <path d="M-9-9l9 5 9-5v9l-9-4-9 4z" fill="#F47CA8"/>
</g></g>

<g id="bal"><g class="cut"><path d="M0 28q6 16-2 34" stroke="#fff" stroke-width="1.600" fill="none"/><ellipse rx="24" ry="29" fill="#F47CA8"/><path d="M-5 28h10l-5-6z" fill="#F47CA8"/><ellipse cx="-9" cy="-11" rx="5" ry="9" fill="#fff" opacity=".45"/></g></g>
<g id="wand" pointer-events="none"><g class="cut"><path d="M0-26L7-8 26-7 11 5 16 24 0 13-16 24-11 5-26-7-7-8z" fill="#FFD66B" stroke="#fff" stroke-width="3.500" stroke-linejoin="round"/></g></g>`,
    hero:{who:'पूसी',pitch:1.9,intro:[['यह राजकुमारी मीठी का महल है।',()=>sfx.magic()],['और यह पूसी है।',()=>{CH.pri.friendHop(true);sfx.meow()}]],greet:'पूसी को नमस्ते बोलो! बोलो — नमस्ते!',reply:'म्याऊँ! नमस्ते!',goal:'आज महल में दावत है!'},
    friend:{who:'पूसी',pitch:1.9},
    endSub:'जादू की छड़ी अब तुम्हारी है — उँगली से घुमाओ!<br>ऊपर के शब्द छूकर फिर सुनो।',
    init(){Q={x:200,y:416,s:.42,tx:200,ty:416,ts:.42,j:0,v:0,spin:0};B={x:252,y:452,s:.16,ts:.16,free:false};Wd={x:200,y:230,tx:200,ty:230,on:false};out=false;
      el={pri:$('#pri'),bal:$('#bal'),wand:$('#wand')}},
    heroHop(){if(out){if(Q.j===0)Q.v=-5.5}else anim($('#pusi'),'a-hop')},
    heroSound(){out?sfx.twirl():sfx.meow()},
    friendHop(q){anim($('#pusi'),'a-hop');q||sfx.meow()},
    steer(p){if(Wd.on){Wd.tx=clamp(p.x,26,374);Wd.ty=clamp(p.y-34,skyTop+24,420)}},
    mover(){return{x:Wd.x,y:Wd.y}},
    after(){Wd.on=true;world.classList.add('s-wand')},
    party(){let n=0;const iv=setInterval(()=>{const x=50+Math.random()*300,y=skyTop+20+Math.random()*120;sfx.boom();burst(x,y,[BF[n%5],'#fff',BF[(n+2)%5]],18,80);if(++n>8)clearInterval(iv)},420)},
    tick(t,dt,f){
      if(Q.v||Q.j){Q.v+=.5*f;Q.j+=Q.v*f;if(Q.j>=0){Q.j=0;Q.v=0}}
      Q.x+=(Q.tx-Q.x)*.035*f;Q.y+=(Q.ty-Q.y)*.035*f;Q.s+=(Q.ts-Q.s)*.035*f;
      let sx=Q.s;if(Q.spin>0){Q.spin=Math.max(0,Q.spin-dt/800);sx=Q.s*Math.cos(Q.spin*Math.PI*2)}
      el.pri.setAttribute('transform','translate('+Q.x.toFixed(1)+' '+(Q.y+Q.j).toFixed(1)+') scale('+sx.toFixed(3)+' '+Q.s.toFixed(3)+')');
      B.s+=(B.ts-B.s)*.12*f;if(B.free){B.x+=(58-B.x)*.012*f;B.y+=((skyTop+150)-B.y)*.012*f}
      el.bal.setAttribute('transform','translate('+(B.x+(B.free?Math.sin(t/900)*5:0)).toFixed(1)+' '+(B.y+(B.free?Math.cos(t/700)*4:0)).toFixed(1)+') scale('+B.s.toFixed(3)+')');
      Wd.x+=(Wd.tx-Wd.x)*.12*f;Wd.y+=(Wd.ty-Wd.y)*.12*f;
      el.wand.setAttribute('transform','translate('+Wd.x.toFixed(1)+' '+Wd.y.toFixed(1)+') rotate('+(Math.sin(t/300)*10).toFixed(1)+')');
    },
    async play(){
      const w=world.classList;let r;
      await taps('#gate',$('#gate'),()=>({x:200,y:396}),3,'दरवाज़ा खटखटाओ!','पर दरवाज़ा तो बंद है। दरवाज़ा खटखटाओ!',
        async i=>{sfx.knock();anim($('#gate'),'a-shake');await say(['ठक!','ठक, ठक!','ठक, ठक, ठक!'][i])},'दरवाज़े को छुओ!');
      r=await sayWord(W.open,'कोई नहीं आया? ज़ोर से बोलो — खोलो!');
      w.add('s-open');sfx.creak();await wait(900);out=true;Q.tx=200;Q.ty=478;Q.ts=1;await reward(1,W.open,r);
      hop();sfx.twirl();await say('यह रही राजकुमारी मीठी!');await wait(800);
      r=await sayWord(W.crown,'अरे! मीठी का ताज कहाँ गया? ताज को बुलाओ। बोलो — ताज!');
      w.add('s-crown');sfx.magic();await reward(2,W.crown,r);
      await taps('#pri',$('#pri'),()=>({x:Q.x,y:Q.y-84}),3,'ताज पर मोती लगाओ!','ताज आ गया! पर इसमें मोती नहीं हैं। ताज को छुओ, और मोती लगाओ।',
        async i=>{w.add('s-gem'+i);sfx.count(i);burst(Q.x+(i-1)*8,Q.y-80,[['#E2483D','#6FB7F0','#5E9C6B'][i],'#fff'],8,36);await say(NUM[i]+'!')},'ताज को छुओ!');
      hop();await say('कितना चमकीला ताज!');await wait(800);
      r=await sayWord(W.flower,'दावत के लिए फूल चाहिए। पर बाग़ में फूल नहीं खिले। बोलो — फूल!');
      w.add('s-buds');sfx.magic();await reward(3,W.flower,r);
      await tapSet('.bud:not(.on)',$$('.bud'),'कलियों को छुओ!','कलियाँ आ गईं! हर कली को छुओ, और फूल खिलाओ।',
        async(e,i,p)=>{e.classList.add('on');sfx.pluck(PENTA[i]);burst(p.x,p.y,['#F47CA8','#FFD66B','#fff'],8,34);await say(NUM[i]+'!')},'कली को छुओ!');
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
