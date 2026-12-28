'use strict';
/* ---------- 1 · तारा का इंद्रधनुष ---------- */
CH.uni=(()=>{
  const W={cloud:{word:'बादल',tr:'baadal',en:'cloud',alts:['बादल','badal']},red:{word:'लाल',tr:'laal',en:'red',alts:['लाल','lal']},yellow:{word:'पीला',tr:'peela',en:'yellow',alts:['पीला','पीली','pila']},
    blue:{word:'नीला',tr:'neela',en:'blue',alts:['नीला','नीली','nila']},magic:{word:'जादू',tr:'jaadoo',en:'magic',alts:['जादू','jadu']},fly:{word:'उड़ो',tr:'udo',en:'fly',alts:['उड़ो','उडो','udo']},bye:{word:'टाटा',tr:'tata',en:'bye-bye',alts:['टाटा','tata','बाय']}};
  const COLS=[{c:'#F0597D',name:'लाल',html:DROP('#F0597D')},{c:'#FFD66B',name:'पीला',html:DROP('#FFD66B')},{c:'#6FB7F0',name:'नीला',html:DROP('#6FB7F0')}];
  let T,veil,el,trail=0;const top=()=>Math.max(skyTop+90,170);
  function rain(){for(let i=0;i<9;i++){const l=mk('path');l.setAttribute('d','M'+(120+i*11+Math.random()*6)+' 214v12');l.setAttribute('stroke','#6FB7F0');l.setAttribute('stroke-width','4');l.setAttribute('stroke-linecap','round');$('#fx').appendChild(l);
    l.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(230px)',opacity:.2}],{duration:700+Math.random()*300,delay:Math.random()*200,easing:'ease-in'}).onfinish=()=>l.remove()}}
  return {id:'uni',title:'तारा का इंद्रधनुष',sub:'रंग · बादल · जादू',beat:.36,
    mel:['C5','E5','G5','E5','A5','G5','E5',0,'D5','E5','G5','A5','G5','E5','D5',0,'C5','E5','G5','C6','A5','G5','E5',0,'D5','E5','D5','C5','C5',0,0,0],
    cover:'<svg viewBox="0 0 118 92"><rect width="118" height="92" fill="#C9B6F0"/><rect y="46" width="118" height="46" fill="#F6C3DC"/><g fill="none" stroke-width="9"><path d="M10 92A49 49 0 0 1 108 92" stroke="#F0597D"/><path d="M19 92A40 40 0 0 1 99 92" stroke="#FFD66B"/><path d="M28 92A31 31 0 0 1 90 92" stroke="#6FB7F0"/></g><g transform="translate(46 66) scale(.5)"><ellipse rx="46" ry="30" fill="#FFFAF4"/><path d="M20-14L40-60 66-44 46 8z" fill="#FFFAF4"/><ellipse cx="58" cy="-58" rx="25" ry="19" fill="#FFFAF4"/><path d="M56-78l12-36 8 31z" fill="#FFD66B"/><circle cx="60" cy="-61" r="5" fill="#2E2A5A"/><path d="M46-84C28-76 24-52 30-32" stroke="#F47CA8" stroke-width="9" fill="none" stroke-linecap="round"/><rect x="-22" y="14" width="14" height="40" rx="7" fill="#FFFAF4"/><rect x="28" y="14" width="14" height="40" rx="7" fill="#FFFAF4"/></g></svg>',
    svg:`<defs><linearGradient id="skyA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9B6F0"/><stop offset=".5" stop-color="#F6C3DC"/><stop offset=".8" stop-color="#FDE6C6"/></linearGradient></defs>
<rect y="-400" width="400" height="1000" fill="url(#skyA)"/>
<g class="cut"><g data-poke="spin:bell">
  <g stroke="#FFD66B" stroke-width="5" stroke-linecap="round"><path d="M64 57v-9M64 153v9M16 105h-9M112 105h9M30 71l-6-6M98 139l6 6M30 139l-6 6M98 71l6-6"/></g>
  <circle cx="64" cy="105" r="34" fill="#FFD66B"/><circle cx="52" cy="112" r="6" fill="#F9B8C9" opacity=".8"/><circle cx="76" cy="112" r="6" fill="#F9B8C9" opacity=".8"/>
  <path d="M56 104q2-3 4 0M68 104q2-3 4 0M58 116q6 5 12 0" stroke="#C98A2B" stroke-width="2" fill="none" stroke-linecap="round"/>
</g></g>
<g fill="#fff">
  <path data-poke="spin:pluck" d="M150 70l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
  <path data-poke="spin:pluck" d="M210 120l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
  <path data-poke="spin:pluck" d="M30 220l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
  <path data-poke="spin:pluck" d="M372 250l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
</g>

<!-- the rainbow: one band per colour she names -->
<g fill="none" stroke-linecap="round" pointer-events="none">
  <path class="arc a0" pathLength="1" d="M36 446A164 164 0 0 1 364 446" stroke="#F0597D" stroke-width="22"/>
  <path class="arc a1" pathLength="1" d="M58 446A142 142 0 0 1 342 446" stroke="#FFD66B" stroke-width="22"/>
  <path class="arc a2" pathLength="1" d="M80 446A120 120 0 0 1 320 446" stroke="#6FB7F0" stroke-width="22"/>
</g>

<!-- castle in the clouds, hidden until she blows the clouds away -->
<g id="castleA" class="cut" transform="translate(300 176)">
  <rect x="-46" y="-20" width="26" height="54" fill="#F9DFEA"/><path d="M-54-20L-33-56-12-20z" fill="#A99BEA"/>
  <rect x="20" y="-20" width="26" height="54" fill="#F9DFEA"/><path d="M12-20L33-56 54-20z" fill="#A99BEA"/>
  <rect x="-24" y="-4" width="48" height="38" fill="#FCEAF2"/>
  <rect x="-13" y="-42" width="26" height="40" fill="#F9DFEA"/><path d="M-22-42L0-82 22-42z" fill="#F47CA8"/>
  <path d="M0-82v-18l15 6.500-15 6.500z" fill="#FFD66B"/>
  <path d="M-9 34v-17a9 9 0 0 1 18 0v17z" fill="#C58BB0"/>
  <rect class="win lit" x="-5" y="-30" width="10" height="14" rx="5" fill="#C79BB3"/><rect class="win lit" x="-38" y="-6" width="9" height="13" rx="4.500" fill="#C79BB3"/><rect class="win lit" x="29" y="-6" width="9" height="13" rx="4.500" fill="#C79BB3"/>
  <g fill="#fff"><ellipse cx="0" cy="40" rx="76" ry="17"/><circle cx="-46" cy="34" r="18"/><circle cx="44" cy="32" r="20"/><circle cx="0" cy="40" r="16"/></g>
</g>
<g id="veilL" class="cut"><g fill="#fff"><ellipse cx="266" cy="186" rx="74" ry="38"/><circle cx="236" cy="150" r="38"/><circle cx="286" cy="122" r="46"/><circle cx="262" cy="96" r="30"/></g></g>
<g id="veilR" class="cut"><g fill="#FFF6FA"><ellipse cx="344" cy="184" rx="66" ry="40"/><circle cx="334" cy="124" r="46"/><circle cx="378" cy="152" r="38"/><circle cx="316" cy="88" r="26"/></g></g>

<!-- rain cloud she calls in -->
<g id="rcloud"><g class="slide"><g class="fb cut"><g fill="#E9E3F7"><ellipse cx="160" cy="186" rx="62" ry="24"/><circle cx="130" cy="170" r="26"/><circle cx="170" cy="156" r="34"/><circle cx="204" cy="174" r="22"/></g>
  <circle cx="150" cy="176" r="3.500" fill="#2E2A5A"/><circle cx="178" cy="176" r="3.500" fill="#2E2A5A"/><path d="M158 186q6 5 12 0" stroke="#2E2A5A" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <circle cx="140" cy="186" r="6" fill="#F9B8C9" opacity=".8"/><circle cx="188" cy="186" r="6" fill="#F9B8C9" opacity=".8"/>
  <circle cx="165" cy="172" r="62" fill="transparent"/></g></g></g>

<path d="M-10 446Q60 392 140 428T300 410T410 436V600H-10z" fill="#BFE7CB"/>
<path class="cut" d="M-10 486Q100 458 200 478T410 468V600H-10z" fill="#9AD9AE"/>
<g>
  <g data-poke="wig:pluck" style="transform-origin:50% 100%"><path d="M40 540v-26" stroke="#5FAE7C" stroke-width="4"/><g fill="#F47CA8"><circle cx="40" cy="504" r="7"/><circle cx="31" cy="511" r="7"/><circle cx="49" cy="511" r="7"/><circle cx="35" cy="521" r="7"/><circle cx="45" cy="521" r="7"/></g><circle cx="40" cy="513" r="5" fill="#FFD66B"/></g>
  <g data-poke="wig:pluck" style="transform-origin:50% 100%"><path d="M96 566v-24" stroke="#5FAE7C" stroke-width="4"/><g fill="#A99BEA"><circle cx="96" cy="532" r="7"/><circle cx="87" cy="539" r="7"/><circle cx="105" cy="539" r="7"/><circle cx="91" cy="549" r="7"/><circle cx="101" cy="549" r="7"/></g><circle cx="96" cy="541" r="5" fill="#FFD66B"/></g>
  <g data-poke="wig:pluck" style="transform-origin:50% 100%"><path d="M280 556v-24" stroke="#5FAE7C" stroke-width="4"/><g fill="#FFD66B"><circle cx="280" cy="522" r="7"/><circle cx="271" cy="529" r="7"/><circle cx="289" cy="529" r="7"/><circle cx="275" cy="539" r="7"/><circle cx="285" cy="539" r="7"/></g><circle cx="280" cy="531" r="5" fill="#F47CA8"/></g>
  <g data-poke="wig:pluck" style="transform-origin:50% 100%"><path d="M372 560v-24" stroke="#5FAE7C" stroke-width="4"/><g fill="#F47CA8"><circle cx="372" cy="526" r="7"/><circle cx="363" cy="533" r="7"/><circle cx="381" cy="533" r="7"/><circle cx="367" cy="543" r="7"/><circle cx="377" cy="543" r="7"/></g><circle cx="372" cy="535" r="5" fill="#FFD66B"/></g>
</g>

<!-- Chunmun the chick -->
<g class="cut" transform="translate(334 500)"><g id="chun" data-poke="friend" style="transform-origin:50% 100%">
  <path d="M-6 18v10M6 18v10" stroke="#E9A93A" stroke-width="3" stroke-linecap="round"/>
  <circle cx="0" cy="0" r="21" fill="#FFD66B"/><ellipse cx="8" cy="5" rx="9" ry="12" fill="#F5BE45"/>
  <path d="M-19-4l-11 5 11 5z" fill="#F0883E"/><circle cx="-8" cy="-7" r="3" fill="#2E2A5A"/><circle cx="-12" cy="3" r="4" fill="#F9B8C9" opacity=".8"/>
  <path d="M0-20q2-10 8-8" stroke="#F5BE45" stroke-width="3" fill="none" stroke-linecap="round"/>
</g></g>

<!-- Tara the unicorn -->
<g id="tara" data-poke="hero" style="transform-box:view-box;transform-origin:0 0"><g class="cut">
  <g fill="none" stroke-width="9" stroke-linecap="round"><path d="M-42-8C-74-14-80 22-62 46" stroke="#F47CA8"/><path d="M-42-2C-66-6-70 24-54 48" stroke="#FFD66B"/><path d="M-42 4C-60 2-62 26-46 48" stroke="#7DD3B0"/></g>
  <rect x="-34" y="12" width="13" height="48" rx="6.500" fill="#F1E3DE"/><rect x="16" y="12" width="13" height="48" rx="6.500" fill="#F1E3DE"/>
  <rect x="-34" y="51" width="13" height="10" rx="4" fill="#E88BB0"/><rect x="16" y="51" width="13" height="10" rx="4" fill="#E88BB0"/>
  <ellipse cx="0" cy="0" rx="46" ry="30" fill="#FFFAF4"/>
  <rect x="-22" y="14" width="14" height="50" rx="7" fill="#FFFAF4"/><rect x="28" y="14" width="14" height="50" rx="7" fill="#FFFAF4"/>
  <rect x="-22" y="54" width="14" height="10" rx="4" fill="#F47CA8"/><rect x="28" y="54" width="14" height="10" rx="4" fill="#F47CA8"/>
  <path d="M-16-8l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z" fill="#F9B8C9"/>
  <path d="M20-14L40-60 66-44 46 8z" fill="#FFFAF4" stroke="#FFFAF4" stroke-width="8" stroke-linejoin="round"/>
  <g fill="none" stroke-width="9" stroke-linecap="round"><path d="M36-70C18-60 14-38 16-14" stroke="#7DD3B0"/><path d="M40-78C22-68 18-46 22-24" stroke="#FFD66B"/><path d="M46-84C28-76 24-52 30-32" stroke="#F47CA8"/></g>
  <g class="ear"><path d="M42-74l3-20 14 14z" fill="#FFFAF4"/><path d="M46-76l2-11 8 8z" fill="#F9B8C9"/></g>
  <ellipse cx="58" cy="-58" rx="25" ry="19" transform="rotate(18 58 -58)" fill="#FFFAF4"/>
  <ellipse cx="75" cy="-50" rx="11" ry="9" fill="#FBD3DF"/><circle cx="79" cy="-52" r="1.6" fill="#C58BB0"/>
  <g id="horn"><path d="M56-78l12-36 8 31z" fill="#FFD66B"/><path d="M60-90l11 2M63-100l7 1" stroke="#E9A93A" stroke-width="2" stroke-linecap="round"/></g>
  <path d="M40-80C46-90 56-88 58-80" stroke="#A99BEA" stroke-width="9" fill="none" stroke-linecap="round"/>
  <g class="lid"><circle cx="60" cy="-61" r="5.200" fill="#2E2A5A"/><circle cx="61.500" cy="-63" r="1.700" fill="#fff"/></g>
  <path d="M53-66l-5-3M55-69l-3-5" stroke="#2E2A5A" stroke-width="1.800" stroke-linecap="round"/>
  <circle cx="54" cy="-49" r="6" fill="#F9B8C9" opacity=".75"/>
  <path d="M68-44q5 3 9-1" stroke="#C58BB0" stroke-width="2" fill="none" stroke-linecap="round"/>
  <ellipse cx="10" cy="-10" rx="70" ry="74" fill="transparent"/>
</g></g>`,
    hero:{who:'तारा',pitch:1.5,intro:[['यह तारा है। तारा एक यूनिकॉर्न है!',()=>{hop();sfx.neigh()}],['और यह चुनमुन।',()=>CH.uni.friendHop()]],greet:'तारा को नमस्ते बोलो! बोलो — नमस्ते!',reply:'नमस्ते! नमस्ते!',goal:'तारा को इंद्रधनुष बनाना है!'},
    friend:{who:'चुनमुन',pitch:2},
    endSub:'तारा अब तुम्हारी है — उँगली से उड़ाओ!<br>ऊपर के शब्द छूकर फिर सुनो।',
    init(){T={x:140,y:440,tx:140,ty:440,s:1,ts:1,j:0,v:0,mode:'ground'};veil=0;el={tara:$('#tara'),ear:$('#tara .ear'),vl:$('#veilL'),vr:$('#veilR')}},
    heroHop(){if(T.j===0)T.v=-6},heroSound(){sfx.neigh()},
    friendHop(q){anim($('#chun'),'a-hop');q||sfx.chirp()},
    steer(p){if(T.mode==='free'){T.tx=clamp(p.x-20,50,330);T.ty=clamp(p.y+20,skyTop+90,410)}},
    mover(){return{x:T.x+50*T.s,y:T.y-56*T.s}},
    after(){T.mode='free';T.ts=.8},
    party(){let n=0;const iv=setInterval(()=>{burst(60+Math.random()*280,skyTop+30+Math.random()*160,['#F0597D','#FFD66B','#6FB7F0','#fff'],12,60);if(++n>7)clearInterval(iv)},380)},
    tick(t,dt,f,perk){
      if(T.v||T.j){T.v+=.5*f;T.j+=T.v*f;if(T.j>=0){T.j=0;T.v=0}}
      const e=T.mode==='free'?.08:.03;T.x+=(T.tx-T.x)*e*f;T.y+=(T.ty-T.y)*e*f;T.s+=(T.ts-T.s)*.04*f;
      const air=T.mode!=='ground',bob=air?Math.sin(t/420)*6:0,tilt=clamp((T.tx-T.x)*.12,-14,14)+(air?-6:0);
      el.tara.setAttribute('transform','translate('+T.x.toFixed(1)+' '+(T.y+T.j+bob).toFixed(1)+') rotate('+tilt.toFixed(1)+') scale('+T.s.toFixed(3)+')');
      el.ear.style.transform=perk?'rotate('+(-perk)+'deg)':'';
      el.vl.setAttribute('transform','translate('+(-veil*230).toFixed(1)+' '+(-veil*20).toFixed(1)+')');el.vr.setAttribute('transform','translate('+(veil*190).toFixed(1)+' '+(-veil*30).toFixed(1)+')');
      if(air&&t-trail>140){trail=t;burst(T.x-52*T.s,T.y+bob+10,['#FFD66B','#F47CA8','#7DD3B0','#fff'],2,16)}
    },
    async play(){
      const w=world.classList;let r;
      r=await sayWord(W.cloud,'इंद्रधनुष के लिए बारिश चाहिए। चलो, बादल को बुलाते हैं। बोलो — बादल!');
      w.add('s-cloud');sfx.swish();await reward(1,W.cloud,r);
      await taps('#rcloud',$('#rcloud'),()=>({x:165,y:176}),3,'बादल को छुओ!','बादल आ गया! बादल को छुओ, और बारिश गिराओ।',
        async i=>{rain();sfx.drip();anim($('#rcloud .fb'),'a-squish');await say(['टप!','टप, टप!','टप, टप, टप!'][i])},'बादल को छुओ!');
      await say('अरे वाह, बारिश! अब रंग चाहिए।');await wait(500);
      const keys=['red','yellow','blue'],asks=['इंद्रधनुष में रंग भरो। पहला रंग, बोलो — लाल!','बहुत सुंदर! अब दूसरा रंग। बोलो — पीला!','एक और रंग! बोलो — नीला!'];
      for(let i=0;i<3;i++){const s=W[keys[i]];
        r=await sayWord(s,asks[i]);await reward(2+i,s,r);
        await pick(COLS,i,s.word+' रंग को छुओ!',s.word+' रंग कौन सा है? उसे छुओ!');
        w.add('s-rb'+i);sfx.magic();hop();await say(s.word+'!');await wait(1100)}
      w.add('s-gone');await say('इंद्रधनुष बन गया! कितना सुंदर!');await wait(700);
      r=await sayWord(W.magic,'पर परियों का महल कहाँ है? बादलों के पीछे छिपा है! तारा का जादू चाहिए। बोलो — जादू!');
      w.add('s-glow');sfx.magic();await reward(5,W.magic,r);
      await blow('तारा का सींग चमक रहा है! अब बादलों को उड़ाओ। ज़ोर से फूँक मारो — फूऊऊ!',f=>{veil=f});
      sfx.whoosh();await wait(500);await say('वो रहा महल! बादलों के ऊपर!');await wait(800);
      await sayN(W.fly,3,'तारा को महल तक जाना है। बोलो — उड़ो!',['और ऊँचा! फिर से बोलो — उड़ो!','वाह! एक बार और — उड़ो!'],
        n=>{T.mode='fly';T.ts=.85;T.tx=130+n*14;T.ty=440+(top()+40-440)*n/3;sfx.swish()});
      await say('तारा उड़ रही है!');await wait(700);
      await collect({make:()=>({c:'#FFD66B',html:STAR}),hi:330,label:'तारे पकड़ो!',line:'आसमान में तारे! तारा को उँगली से घुमाओ, और तारे पकड़ो!',start(){T.mode='free'},doneLine:'पाँचों तारे मिल गए!'});
      T.mode='fly';T.tx=214;T.ty=Math.max(skyTop+120,214);T.ts=.6;
      r=await sayWord(W.bye,'तारा महल पहुँच गई! तारा को टाटा बोलो। बोलो — टाटा!');
      await finale(W.bye,r,'शाबाश! तुमने तारा को महल पहुँचा दिया!');
    }};
})();
