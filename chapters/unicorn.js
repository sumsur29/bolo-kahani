'use strict';
/* ---------- 1 · तारा का इंद्रधनुष ---------- */
CH.uni=(()=>{
  const W={cloud:{word:'बादल',tr:'baadal',en:'cloud',alts:['बादल','badal']},red:{word:'लाल',tr:'laal',en:'red',alts:['लाल','lal']},yellow:{word:'पीला',tr:'peela',en:'yellow',alts:['पीला','पीली','pila']},
    blue:{word:'नीला',tr:'neela',en:'blue',alts:['नीला','नीली','nila']},magic:{word:'जादू',tr:'jaadoo',en:'magic',alts:['जादू','jadu']},fly:{word:'उड़ो',tr:'udo',en:'fly',alts:['उड़ो','उडो','udo']},bye:{word:'टाटा',tr:'tata',en:'bye-bye',alts:['टाटा','tata','बाय']}};
  const COLS=[{c:'#EE7D78',name:'लाल',html:DROP('red')},{c:'#F7D97E',name:'पीला',html:DROP('yellow')},{c:'#92B7E3',name:'नीला',html:DROP('blue')}];
  let T,veil,el,trail=0,glow=false;const top=()=>Math.max(skyTop+110,190);
  function rain(){for(let i=0;i<9;i++){const l=mk('path');l.setAttribute('d','M'+(118+i*11+Math.random()*6)+' 236v12');l.setAttribute('stroke',['#B9A8E8','#8FD3BC','#F3A9C8'][i%3]);l.setAttribute('stroke-width','4');l.setAttribute('stroke-linecap','round');$('#fx').appendChild(l);
    l.animate([{transform:'translateY(0)',opacity:1},{transform:'translateY(230px)',opacity:.2}],{duration:700+Math.random()*300,delay:Math.random()*200,easing:'ease-in'}).onfinish=()=>l.remove()}}
  return {words:W,id:'uni',title:'तारा का इंद्रधनुष',sub:'रंग · बादल · जादू',beat:.36,
    mel:['C5','E5','G5','E5','A5','G5','E5',0,'D5','E5','G5','A5','G5','E5','D5',0,'C5','E5','G5','C6','A5','G5','E5',0,'D5','E5','D5','C5','C5',0,0,0],
    cover:'<svg viewBox="0 0 118 92"><image href="img/uni-bg.jpg" x="0" y="-96" width="118" height="210" preserveAspectRatio="none"/><g fill="none" stroke-width="7"><path d="M4 96A55 55 0 0 1 114 96" stroke="#EE7D78"/><path d="M11 96A48 48 0 0 1 107 96" stroke="#F7D97E"/><path d="M18 96A41 41 0 0 1 100 96" stroke="#92B7E3"/></g><image href="img/tara.webp" x="22" y="14" width="76" height="74"/></svg>',
    svg:`<image href="img/uni-bg.jpg" x="0" y="-111" width="400" height="711" preserveAspectRatio="none"/>
<g fill="#FFF9EE">
  <path data-poke="spin:pluck" d="M150 70l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
  <path data-poke="spin:pluck" d="M66 128l3.500 9 9 3.500-9 3.500-3.500 9-3.500-9-9-3.500 9-3.500z"/>
  <path data-poke="spin:pluck" d="M30 236l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
  <path data-poke="spin:pluck" d="M372 262l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
</g>

<!-- the rainbow: one paper band per colour she names, each with its cream sticker edge -->
<g fill="none" stroke-linecap="round" pointer-events="none">
  <path class="arc a0" pathLength="1" d="M36 446A164 164 0 0 1 364 446" stroke="#FBF3DF" stroke-width="33"/>
  <path class="arc a1" pathLength="1" d="M58 446A142 142 0 0 1 342 446" stroke="#FBF3DF" stroke-width="33"/>
  <path class="arc a2" pathLength="1" d="M80 446A120 120 0 0 1 320 446" stroke="#FBF3DF" stroke-width="33"/>
  <path class="arc a0" pathLength="1" d="M36 446A164 164 0 0 1 364 446" stroke="#EE7D78" stroke-width="22"/>
  <path class="arc a1" pathLength="1" d="M58 446A142 142 0 0 1 342 446" stroke="#F7D97E" stroke-width="22"/>
  <path class="arc a2" pathLength="1" d="M80 446A120 120 0 0 1 320 446" stroke="#92B7E3" stroke-width="22"/>
</g>

<!-- castle in the clouds, hidden until she blows the clouds away -->
<g id="castleA" transform="translate(300 168)"><image href="img/castle.webp" x="-72" y="-86" width="144" height="155"/></g>
<g id="veilL">
  <g fill="#FBF3DF" stroke="#FBF3DF" stroke-width="11"><ellipse cx="266" cy="196" rx="76" ry="44"/><circle cx="236" cy="150" r="40"/><circle cx="286" cy="120" r="48"/><circle cx="258" cy="92" r="30"/></g>
  <g fill="#DCD5EE"><ellipse cx="266" cy="196" rx="76" ry="44"/><circle cx="236" cy="150" r="40"/><circle cx="286" cy="120" r="48"/><circle cx="258" cy="92" r="30"/></g>
  <g fill="#FFFFFF" transform="translate(-4 -5)"><ellipse cx="266" cy="198" rx="70" ry="38"/><circle cx="238" cy="152" r="35"/><circle cx="286" cy="124" r="42"/><circle cx="260" cy="97" r="25"/></g>
</g>
<g id="veilR">
  <g fill="#FBF3DF" stroke="#FBF3DF" stroke-width="11"><ellipse cx="344" cy="194" rx="68" ry="46"/><circle cx="334" cy="122" r="48"/><circle cx="380" cy="152" r="40"/><circle cx="314" cy="86" r="27"/></g>
  <g fill="#DCD5EE"><ellipse cx="344" cy="194" rx="68" ry="46"/><circle cx="334" cy="122" r="48"/><circle cx="380" cy="152" r="40"/><circle cx="314" cy="86" r="27"/></g>
  <g fill="#FFFFFF" transform="translate(-4 -5)"><ellipse cx="344" cy="196" rx="62" ry="40"/><circle cx="334" cy="126" r="42"/><circle cx="378" cy="154" r="35"/><circle cx="316" cy="91" r="22"/></g>
</g>

<!-- rain cloud she calls in -->
<g id="rcloud"><g class="slide"><g class="fb"><image href="img/cloud.webp" x="92" y="108" width="146" height="131"/></g></g></g>

<!-- Chunmun the chick -->
<ellipse cx="326" cy="470" rx="26" ry="6" fill="#3B2A4A" opacity=".14"/>
<g transform="translate(326 472)"><g id="chun" data-poke="friend" style="transform-origin:50% 100%"><image href="img/chunmun.webp" x="-31" y="-77" width="62" height="77"/></g></g>

<!-- Tara the unicorn -->
<ellipse id="tsh" cx="0" cy="0" rx="62" ry="9" fill="#3B2A4A" opacity=".16"/>
<g id="tara" data-poke="hero" style="transform-box:view-box;transform-origin:0 0">
  <image id="taraA" href="img/tara.webp" x="-95" y="-118" width="182" height="177"/>
  <image id="taraB" href="img/tara-fly.webp" x="-95" y="-112" width="182" height="171" style="opacity:0"/>
</g>`,
    hero:{who:'तारा',v:'mid',intro:[['यह तारा है। तारा एक यूनिकॉर्न है!',()=>{hop();sfx.neigh()}],['और यह चुनमुन।',()=>CH.uni.friendHop()]],greet:'तारा को नमस्ते बोलो! बोलो — नमस्ते!',reply:'नमस्ते! नमस्ते!',goal:'तारा को इंद्रधनुष बनाना है!'},
    friend:{who:'चुनमुन',v:'hi'},
    endSub:'तारा अब तुम्हारी है — उँगली से उड़ाओ!<br>ऊपर के शब्द छूकर फिर सुनो।',
    init(){T={x:160,y:450,tx:160,ty:450,s:1,ts:1,j:0,v:0,mode:'ground'};veil=0;glow=false;el={tara:$('#tara'),a:$('#taraA'),b:$('#taraB'),sh:$('#tsh'),vl:$('#veilL'),vr:$('#veilR')}},
    heroHop(){if(T.j===0)T.v=-6},heroSound(){sfx.neigh()},
    friendHop(q){anim($('#chun'),'a-hop');q||sfx.chirp()},
    steer(p){if(T.mode==='free'){T.tx=clamp(p.x-20,50,330);T.ty=clamp(p.y+20,skyTop+90,410)}},
    mover(){return{x:T.x+40*T.s,y:T.y-50*T.s}},
    after(){T.mode='free';T.ts=.8},
    party(){let n=0;const iv=setInterval(()=>{burst(60+Math.random()*280,skyTop+30+Math.random()*160,['#F0597D','#FFD66B','#6FB7F0','#fff'],12,60);if(++n>7)clearInterval(iv)},380)},
    tick(t,dt,f,perk){
      if(T.v||T.j){T.v+=.5*f;T.j+=T.v*f;if(T.j>=0){T.j=0;T.v=0}}
      const e=T.mode==='free'?.08:.03;T.x+=(T.tx-T.x)*e*f;T.y+=(T.ty-T.y)*e*f;T.s+=(T.ts-T.s)*.04*f;
      const air=T.mode!=='ground',bob=air?Math.sin(t/420)*6:0,tilt=clamp((T.tx-T.x)*.12,-14,14)+(air?-6:0);
      const breathe=1+Math.sin(t/650)*.012+(perk?.02:0);
      el.tara.setAttribute('transform','translate('+T.x.toFixed(1)+' '+(T.y+T.j+bob).toFixed(1)+') rotate('+tilt.toFixed(1)+') scale('+T.s.toFixed(3)+' '+(T.s*breathe).toFixed(3)+')');
      el.a.style.opacity=air?0:1;el.b.style.opacity=air?1:0;
      el.sh.setAttribute('transform','translate('+(T.x-6).toFixed(1)+' 508) scale('+Math.max(.3,T.s*(1+T.j/90)).toFixed(2)+')');el.sh.style.opacity=air?0:.16;
      if(glow&&!air&&t-trail>220){trail=t;burst(T.x+58+Math.random()*8,T.y-108+Math.random()*8,['#FFE98A','#fff','#F7D97E'],3,22)}
      el.vl.setAttribute('transform','translate('+(-veil*230).toFixed(1)+' '+(-veil*20).toFixed(1)+')');el.vr.setAttribute('transform','translate('+(veil*190).toFixed(1)+' '+(-veil*30).toFixed(1)+')');
      if(air&&t-trail>140){trail=t;burst(T.x-52*T.s,T.y+bob+10,['#FFD66B','#F47CA8','#7DD3B0','#fff'],2,16)}
    },
    async play(){
      const w=world.classList;let r;
      r=await sayWord(W.cloud,'इंद्रधनुष के लिए बारिश चाहिए। चलो, बादल को बुलाते हैं। बोलो — बादल!');
      w.add('s-cloud');sfx.swish();await reward(1,W.cloud,r);
      await taps('#rcloud',$('#rcloud'),()=>({x:165,y:170}),3,'बादल को छुओ!','बादल आ गया! बादल को छुओ, और बारिश गिराओ।',
        async i=>{rain();sfx.drip();anim($('#rcloud .fb'),'a-squish');await say(['टप, टप!','टप, टप, टप!','टप, टप, टप, टप!'][i])},'बादल को छुओ!');
      await say('अरे वाह, बारिश! अब रंग चाहिए।');await wait(500);
      const keys=['red','yellow','blue'],asks=['इंद्रधनुष में रंग भरो। पहला रंग, बोलो — लाल!','बहुत सुंदर! अब दूसरा रंग। बोलो — पीला!','एक और रंग! बोलो — नीला!'];
      for(let i=0;i<3;i++){const s=W[keys[i]];
        r=await sayWord(s,asks[i]);await reward(2+i,s,r);
        await pick(COLS,i,s.word+' रंग को छुओ!',s.word+' रंग कौन सा है? उसे छुओ!');
        w.add('s-rb'+i);sfx.magic();hop();await say(s.word+' रंग!');await wait(1100)}
      w.add('s-gone');await say('इंद्रधनुष बन गया! कितना सुंदर!');await wait(700);
      r=await sayWord(W.magic,'पर परियों का महल कहाँ है? बादलों के पीछे छिपा है! तारा का जादू चाहिए। बोलो — जादू!');
      w.add('s-glow');glow=true;sfx.magic();await reward(5,W.magic,r);
      await blow('तारा का सींग चमक रहा है! अब बादलों को उड़ाओ। ज़ोर से फूँक मारो — फूऊऊ!',f=>{veil=f});
      sfx.whoosh();await wait(500);await say('वो रहा महल! बादलों के ऊपर!');await wait(800);
      await sayN(W.fly,3,'तारा को महल तक जाना है। बोलो — उड़ो!',['और ऊँचा! फिर से बोलो — उड़ो!','वाह! एक बार और — उड़ो!'],
        n=>{glow=false;T.mode='fly';T.ts=.85;T.tx=150+n*12;T.ty=450+(top()+40-450)*n/3;sfx.swish()});
      await say('तारा उड़ रही है!');await wait(700);
      await collect({make:()=>({c:'#FFD66B',html:STAR}),hi:330,label:'तारे पकड़ो!',line:'आसमान में तारे! तारा को उँगली से घुमाओ, और तारे पकड़ो!',start(){T.mode='free'},doneLine:'पाँचों तारे मिल गए!'});
      T.mode='fly';T.tx=204;T.ty=Math.max(skyTop+130,222);T.ts=.62;
      r=await sayWord(W.bye,'तारा महल पहुँच गई! तारा को टाटा बोलो। बोलो — टाटा!');
      await finale(W.bye,r,'शाबाश! तुमने तारा को महल पहुँचा दिया!');
    }};
})();
