'use strict';
/* ---------- 3 · गप्पू की पतंग ---------- */
CH.kite=(()=>{
  const W={kite:{word:'पतंग',tr:'patang',en:'kite',alts:['पतंग','patang']},red:{word:'लाल',tr:'laal',en:'red',alts:['लाल','lal']},thread:{word:'धागा',tr:'dhaaga',en:'thread',alts:['धागा','धागे','dhaga']},
    wind:{word:'हवा',tr:'hawa',en:'wind',alts:['हवा','hawa','hava']},up:{word:'ऊपर',tr:'oopar',en:'up',alts:['ऊपर','उपर','upar']},wow:{word:'वाह',tr:'waah',en:'wow',alts:['वाह','वा','wah']}};
  const BC=['#E2483D','#F5B544','#5E9C6B','#8795C6','#F2B8A8'];
  const balloon=i=>({c:BC[i],html:'<path d="M0 22q5 14-2 30" stroke="#fff" stroke-width="1.5" fill="none"/><ellipse rx="19" ry="23" fill="'+BC[i]+'"/><path d="M-4 22h8l-4-5z" fill="'+BC[i]+'"/><ellipse cx="-7" cy="-9" rx="4" ry="7" fill="#fff" opacity=".45"/>'});
  let K,G,SP,HAND,wind,pinA,pinBoost,el;const topY=()=>Math.max(skyTop+50,118);
  function mode(m){K.mode=m;
    if(m==='away'){K.x=K.tx=262;K.y=K.ty=-80;K.tr=0;K.amp=1}
    else if(m==='hover'){K.tx=250;K.ty=Math.max(skyTop+70,250);K.tr=-6;K.amp=26}
    else if(m==='held'){K.tx=262;K.ty=408;K.tr=14;K.amp=1}
    else if(m==='strain'){K.tx=292;K.ty=372;K.tr=24;K.amp=5}
    else if(m[0]==='u'){const n=+m[2];K.tx=292-n*10;K.ty=372+(topY()-372)*n/3;K.tr=24-n*11;K.amp=6+n*3}
    else if(m==='free'){K.tr=-6;K.amp=5}}
  return {id:'kite',title:'गप्पू की पतंग',sub:'पतंग · हवा · गुब्बारे',beat:.31,
    mel:['E5','G5','A5','G5','E5','D5','C5',0,'D5','E5','G5','E5','D5','C5','D5',0,'E5','G5','A5','C6','A5','G5','E5',0,'G5','E5','D5','E5','C5',0,0,0],
    cover:'<svg viewBox="0 0 118 92"><rect width="118" height="92" fill="#BFE1DC"/><rect y="52" width="118" height="40" fill="#F8E6C4"/><circle cx="24" cy="26" r="13" fill="#F5B544"/><rect y="70" width="118" height="22" fill="#D88B5E"/><path d="M74 12L94 38 74 66 54 38z" fill="#E2483D"/><path d="M74 66L66 54h16z" fill="#F5B544"/><path d="M74 12V66M54 38Q74 30 94 38" stroke="#8A6A4E" stroke-width="1.400" fill="none"/><path d="M74 66q8 10 0 20" stroke="#fff" stroke-width="1.500" fill="none"/><circle cx="34" cy="70" r="15" fill="#8795C6"/><circle cx="29" cy="67" r="2.200" fill="#2E2A5A"/><circle cx="39" cy="67" r="2.200" fill="#2E2A5A"/></svg>',
    svg:`<defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE1DC"/><stop offset=".75" stop-color="#F8E6C4"/></linearGradient>
        <clipPath id="kclip"><path d="M0-40L30 0 0 44-30 0z"/></clipPath>
      </defs>
      <rect y="-400" width="400" height="1000" fill="url(#sky)"/>

      <g class="cut"><g data-poke="spin:bell">
        <g class="sunray"><path d="M78 62v-10M78 174v10M22 118h-10M134 118h10M38 78l-7-7M118 158l7 7M38 158l-7 7M118 78l7-7"/></g>
        <circle cx="78" cy="118" r="40" fill="#F5B544"/>
      </g></g>

      <g opacity=".8">
        <g data-poke="wig:pluck"><path d="M330 200l7 10-7 11-7-11z" fill="#5E9C6B"/><path d="M330 221q4 10-2 18" stroke="#5E9C6B" fill="none"/><circle cx="330" cy="212" r="22" fill="transparent"/></g>
        <g data-poke="wig:pluck"><path d="M150 236l6 9-6 10-6-10z" fill="#D9643A"/><path d="M150 255q-4 9 2 16" stroke="#D9643A" fill="none"/><circle cx="150" cy="248" r="22" fill="transparent"/></g>
        <g data-poke="wig:pluck"><path d="M30 212l5 8-5 9-5-9z" fill="#8795C6"/><circle cx="30" cy="220" r="22" fill="transparent"/></g>
      </g>

      <g class="cloud cut"><g data-poke="squish:boing" fill="#FFF9EC"><ellipse cx="60" cy="182" rx="34" ry="15"/><circle cx="48" cy="172" r="15"/><circle cx="70" cy="167" r="19"/></g></g>
      <g class="cloud c2 cut"><g data-poke="squish:boing" fill="#FFF9EC"><ellipse cx="40" cy="62" rx="40" ry="16"/><circle cx="26" cy="52" r="16"/><circle cx="52" cy="44" r="22"/></g></g>

      <g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" pointer-events="none">
        <path class="gust" d="M-60 250C40 215 110 285 210 250S370 225 470 262"/>
        <path class="gust g2" d="M-60 160C60 130 130 190 230 160S380 140 470 170"/>
        <path class="gust g3" d="M-60 330C30 305 120 350 200 328S360 310 470 338"/>
      </g>

      <!-- the mohalla -->
      <g class="cut">
        <rect x="-10" y="296" width="112" height="120" fill="#E7B49B"/>
        <rect x="62" y="268" width="30" height="22" rx="4" fill="#6F7DB3"/><path d="M66 290v8M88 290v8" stroke="#6F7DB3" stroke-width="3"/>
        <rect class="win" data-poke="lit" x="12" y="318" width="20" height="26" rx="10" fill="#C98F78"/><rect class="win" data-poke="lit" x="58" y="318" width="20" height="26" rx="10" fill="#C98F78"/>
      </g>
      <g class="cut">
        <rect x="96" y="322" width="92" height="94" fill="#EBCB8B"/>
        <rect class="win" data-poke="lit" x="112" y="338" width="18" height="18" fill="#CFAE6C"/><rect class="win" data-poke="lit" x="150" y="338" width="18" height="18" fill="#CFAE6C"/>
      </g>
      <g class="cut">
        <rect x="182" y="284" width="100" height="132" fill="#A9C5D6"/>
        <path d="M182 284h100l-8-10h-84z" fill="#8FB0C4"/>
        <rect class="win" data-poke="lit" x="198" y="304" width="20" height="30" rx="10" fill="#86A7BB"/><rect class="win" data-poke="lit" x="244" y="304" width="20" height="30" rx="10" fill="#86A7BB"/>
      </g>
      <g class="cut">
        <rect x="276" y="312" width="140" height="104" fill="#E3A7A0"/>
        <path d="M372 312v-34M360 286h24M364 294h16" stroke="#7A5C58" stroke-width="2.5" fill="none"/>
        <rect class="win" data-poke="lit" x="296" y="330" width="20" height="20" fill="#C98A83"/>
      </g>

      <path d="M22 372V244" stroke="#8A6A4E" stroke-width="5" stroke-linecap="round"/>
      <path d="M22 250Q86 276 150 262" stroke="#8A6A4E" stroke-width="1.6" fill="none"/>
      <path class="cloth cut" data-poke="flap:swish" d="M44 259l30 9v42l-30-3z" fill="#F5B544"/>
      <path class="cloth cut" data-poke="flap:swish" d="M88 270l34-3v36l-34 4z" fill="#F2B8A8"/>

      

      <!-- terrace -->
      <rect y="416" width="400" height="184" fill="#EBCFA6"/>
      <g stroke="#DDB98A" stroke-width="2"><path d="M0 468h400M0 536h400M40 416l-80 184M120 416l-40 184M200 416v184M280 416l40 184M360 416l80 184"/></g>
      <g class="cut">
        <rect y="372" width="400" height="46" fill="#D88B5E"/>
        <g fill="#BF6E42"><path id="j" d="M30 386l8 9-8 9-8-9z"/><use href="#j" x="48"/><use href="#j" x="96"/><use href="#j" x="144"/><use href="#j" x="192"/><use href="#j" x="240"/><use href="#j" x="288"/><use href="#j" x="336"/></g>
        <rect x="-4" y="362" width="408" height="13" rx="4" fill="#C6703F"/>
      </g>

      <!-- pinwheel: turns with the wind -->
      <g class="cut" data-poke="pinwheel">
        <path d="M290 364V318" stroke="#8A6A4E" stroke-width="4" stroke-linecap="round"/>
        <g id="pin"><path d="M0 0L0-22 16-16z" fill="#E2483D"/><path d="M0 0L22 0 16 16z" fill="#F5B544"/><path d="M0 0L0 22-16 16z" fill="#5E9C6B"/><path d="M0 0L-22 0-16-16z" fill="#8795C6"/><circle r="4" fill="#fff"/></g>
        <circle cx="290" cy="318" r="28" fill="transparent"/>
      </g>

      <g class="cut" transform="translate(352 520)"><g data-poke="wig:rustle" style="transform-origin:50% 100%">
        <g fill="#5E9C6B"><ellipse cx="-10" cy="-30" rx="8" ry="15" transform="rotate(-25 -10 -30)"/><ellipse cx="10" cy="-30" rx="8" ry="15" transform="rotate(25 10 -30)"/><ellipse cx="0" cy="-40" rx="8" ry="17"/></g>
        <path d="M-20-14h40l-6 34h-28z" fill="#D9643A"/><rect x="-23" y="-18" width="46" height="9" rx="3" fill="#C2532D"/>
      </g></g>

      <g class="cut" transform="translate(346 340)"><g id="chiku" data-poke="friend" style="transform-origin:50% 100%">
        <path d="M-6 14l-8 40 12-8 6 10 4-42z" fill="#3F8457"/>
        <ellipse cx="0" cy="0" rx="16" ry="22" fill="#6DB37C"/>
        <ellipse cx="6" cy="4" rx="9" ry="15" fill="#4E9A66"/>
        <circle cx="-3" cy="-24" r="13" fill="#6DB37C"/>
        <path d="M-13-16q10 6 22-1" stroke="#E2483D" stroke-width="3" fill="none"/>
        <path d="M-14-28q-11 2-8 12 8-1 9-7z" fill="#E2483D"/>
        <circle cx="-6" cy="-27" r="2.6" fill="#2E2A5A"/>
      </g></g>

      <g id="pot" class="cut" transform="translate(84 540)"><g class="fb">
        <path d="M-18-16h36l-4 34h-28z" fill="#8A6A4E"/><ellipse cx="0" cy="-16" rx="18" ry="6" fill="#E2483D"/>
        <path d="M8-18L28-52" stroke="#C6A15B" stroke-width="5" stroke-linecap="round"/><path d="M4-24l10 6-6 8-8-6z" fill="#E2483D"/>
        <path d="M-12-10q3 14 0 20" stroke="#E2483D" stroke-width="5" stroke-linecap="round" fill="none"/>
      </g></g>

      <path id="string" pathLength="1" d="" stroke="#fff" stroke-width="1.6" fill="none" pointer-events="none"/>
      <g id="spool" class="cut">
        <rect x="-15" y="-9" width="30" height="18" fill="#fff"/>
        <path d="M-15-5h30M-15 0h30M-15 5h30" stroke="#E5DCC8" stroke-width="1.5"/>
        <ellipse cx="-15" cy="0" rx="5" ry="13" fill="#E2483D"/><ellipse cx="15" cy="0" rx="5" ry="13" fill="#E2483D"/>
        <path d="M20 0h14" stroke="#8A6A4E" stroke-width="4" stroke-linecap="round"/>
        <circle r="34" fill="transparent"/>
      </g>

      <g id="gappu" class="cut" data-poke="hero" style="transform-box:view-box;transform-origin:0 0">
        <path d="M-46 86q-12 4-9 16" stroke="#6F7DB3" stroke-width="5" stroke-linecap="round" fill="none"/>
        <rect x="-33" y="96" width="24" height="34" rx="11" fill="#6F7DB3"/><rect x="9" y="96" width="24" height="34" rx="11" fill="#6F7DB3"/>
        <ellipse cx="0" cy="76" rx="48" ry="44" fill="#8795C6"/>
        <ellipse cx="0" cy="88" rx="30" ry="26" fill="#A3AED6"/>
        <g class="ear l"><ellipse cx="-46" cy="8" rx="24" ry="32" fill="#6F7DB3"/><ellipse cx="-44" cy="10" rx="14" ry="21" fill="#F2B8A8"/></g>
        <g class="ear r"><ellipse cx="46" cy="8" rx="24" ry="32" fill="#6F7DB3"/><ellipse cx="44" cy="10" rx="14" ry="21" fill="#F2B8A8"/></g>
        <path d="M-30 40q30 14 60 0l-2 12q-28 12-56 0z" fill="#F5B544"/>
        <circle cx="0" cy="8" r="40" fill="#8795C6"/>
        <path d="M-6-32q4-12 12-6" stroke="#6F7DB3" stroke-width="4" stroke-linecap="round" fill="none"/>
        <circle cx="-25" cy="22" r="8" fill="#F2B8A8" opacity=".8"/><circle cx="25" cy="22" r="8" fill="#F2B8A8" opacity=".8"/>
        <g class="lid"><circle cx="-15" cy="4" r="5.5" fill="#2E2A5A"/><circle cx="15" cy="4" r="5.5" fill="#2E2A5A"/><circle cx="-13.500" cy="2" r="1.8" fill="#fff"/><circle cx="16.500" cy="2" r="1.8" fill="#fff"/></g>
        <path d="M0 20C-2 52 20 70 48 50" stroke="#6F7DB3" stroke-width="21" stroke-linecap="round" fill="none"/>
        <path d="M0 14C-2 52 20 70 48 50" stroke="#8795C6" stroke-width="16.500" stroke-linecap="round" fill="none"/>
        <path d="M-4 34q6 3 12 0M0 46q7 2 12-2" stroke="#6F7DB3" stroke-width="2" stroke-linecap="round" fill="none"/>
      </g>

      <g id="kite"><g class="cut">
        <g id="tail"><path d="M0 44q10 14 0 28t0 28" stroke="#fff" stroke-width="1.6" fill="none"/>
          <path class="bow" d="M-9 66l9 6 9-6v12l-9-6-9 6z"/><path class="bow" d="M-9 94l9 6 9-6v12l-9-6-9 6z"/></g>
        <path d="M0-40L30 0 0 44-30 0z" fill="#FFF7E3"/>
        <g clip-path="url(#kclip)" id="paint"></g>
        <path class="tip" d="M0 44L-12 26h24z"/>
        <path d="M0-40V44M-30 0Q0-14 30 0" stroke="#8A6A4E" stroke-width="1.6" fill="none"/>
        <circle r="50" fill="transparent"/>
      </g></g>`,
    hero:{who:'गप्पू',pitch:.8,intro:[['यह गप्पू है।',()=>{hop();sfx.toot()}],['और यह चीकू।',()=>CH.kite.friendHop()]],greet:'गप्पू को नमस्ते बोलो! बोलो — नमस्ते!',reply:'नमस्ते! नमस्ते!',goal:'गप्पू को पतंग उड़ानी है!'},
    friend:{who:'चीकू',pitch:2},
    endSub:'पतंग अब तुम्हारी है — उँगली से उड़ाओ!<br>ऊपर के शब्द छूकर फिर सुनो।',
    init(){K={x:262,y:-80,r:0,tx:262,ty:-80,tr:0,amp:1,mode:'away',sx:262,sy:-80};G={y:0,v:0};SP={x:480,tx:480};HAND={x:220,y:442};wind=0;pinA=0;pinBoost=0;
      el={kite:$('#kite'),string:$('#string'),gappu:$('#gappu'),spool:$('#spool'),pin:$('#pin'),ears:$$('#gappu .ear')}},
    heroHop(){if(G.y===0)G.v=-6.4},heroSound(){sfx.toot()},
    friendHop(q){anim($('#chiku'),'a-hop');q||sfx.chirp()},
    steer(p){if(K.mode==='free'){K.tx=clamp(p.x,28,372);K.ty=clamp(p.y-30,skyTop+22,336)}},
    mover(){return{x:K.sx,y:K.sy}},
    after(){K.tx=K.x;K.ty=K.y;mode('free')},
    pokes:{pinwheel(){pinBoost=900;sfx.tick()}},
    tick(t,dt,f,perk){
      el.ears[0].style.transform=perk?'rotate('+perk+'deg)':'';el.ears[1].style.transform=perk?'rotate('+(-perk)+'deg)':'';
      if(G.v||G.y){G.v+=.5*f;G.y+=G.v*f;if(G.y>=0){G.y=0;G.v=0}}
      el.gappu.setAttribute('transform','translate(165 '+(385+G.y).toFixed(1)+') scale(1.15)');HAND.y=442+G.y;
      SP.x+=(SP.tx-SP.x)*.05*f;el.spool.setAttribute('transform','translate('+SP.x.toFixed(1)+' '+(536+Math.sin(SP.x/9)*1.5).toFixed(1)+')');
      pinBoost*=Math.pow(.97,f);pinA=(pinA+(14+wind*520+pinBoost)*dt/1000)%360;el.pin.setAttribute('transform','translate(290 318) rotate('+pinA.toFixed(1)+')');
      const e=K.mode==='free'?.09:.028;K.x+=(K.tx-K.x)*e*f;K.y+=(K.ty-K.y)*e*f;K.r+=(K.tr-K.r)*.04*f;
      const kx=K.x+Math.sin(t/900)*K.amp,ky=K.y+Math.cos(t/700)*K.amp*.5,kr=K.r+Math.sin(t/500)*K.amp*.5;K.sx=kx;K.sy=ky;
      el.kite.setAttribute('transform','translate('+kx.toFixed(1)+' '+ky.toFixed(1)+') rotate('+kr.toFixed(1)+')');
      const mx=(HAND.x+kx)/2,my=(HAND.y+ky)/2+Math.min(40,Math.abs(HAND.y-ky)*.18);
      el.string.setAttribute('d','M'+SP.x.toFixed(1)+' 524L'+HAND.x+' '+HAND.y.toFixed(1)+'Q'+mx.toFixed(1)+' '+my.toFixed(1)+' '+kx.toFixed(1)+' '+ky.toFixed(1));
    },
    async play(){
      const w=world.classList,kp=()=>({x:K.sx,y:K.sy});let r;
      r=await sayWord(W.kite,'पर पतंग कहाँ है? चलो, पतंग को बुलाते हैं। बोलो — पतंग!');
      w.add('s-kite');mode('hover');sfx.swish();await reward(1,W.kite,r);
      await taps('#kite',el.kite,kp,1,'पतंग को छुओ!','वो देखो, पतंग आ गई! जल्दी, पतंग को पकड़ो!',async()=>{sfx.boing();burst(K.sx,K.sy,['#fff','#F5B544']);mode('held');hop();await say('पकड़ ली!')},'पतंग को छुओ!');
      await wait(900);
      r=await sayWord(W.red,'पतंग तो सफ़ेद है। चलो, इसे रंगते हैं। बोलो — लाल!');
      w.add('s-pot');sfx.boing();await reward(2,W.red,r);
      await taps('#kite',el.kite,kp,3,'पतंग पर रंग लगाओ!','लाल रंग आ गया! अब पतंग को छुओ, और रंग भरो।',async i=>{
        const c=mk('circle');c.setAttribute('fill','#E2483D');c.setAttribute('cx',[-10,12,0][i]);c.setAttribute('cy',[-14,10,2][i]);c.setAttribute('r',i===2?80:24);$('#paint').appendChild(c);
        c.animate([{r:'0px'},{r:(i===2?80:24)+'px'}],{duration:450,easing:'cubic-bezier(.2,1.2,.4,1)'});
        sfx.splat();burst(K.sx,K.sy,['#E2483D'],8,40);sfx.count(i);await say(NUM[i]+'!')},'पतंग को छुओ!');
      w.add('s-red');hop();await say('लाल पतंग! कितनी सुंदर!');await wait(900);
      r=await sayWord(W.thread,'पतंग को धागा चाहिए। बोलो — धागा!');
      w.add('s-spool');SP.tx=246;sfx.roll();await reward(3,W.thread,r);
      await taps('#spool',el.spool,()=>({x:SP.x,y:530}),1,'चरखी को छुओ!','चरखी आ गई! चरखी को छुओ, और धागा बाँधो।',async()=>{w.add('s-string');sfx.twang();burst(SP.x,530,['#fff','#E2483D']);await say('धागा बँध गया!')},'चरखी को छुओ!');
      await wait(900);
      r=await sayWord(W.wind,'अरे, पतंग उड़ क्यों नहीं रही? हवा चाहिए! बोलो — हवा!');
      wind=.25;w.add('breeze');sfx.swish();await reward(4,W.wind,r);
      await blow('थोड़ी सी हवा आई। और हवा चाहिए! ज़ोर से फूँक मारो — फूऊऊ!',f=>{wind=.25+.75*f;pinBoost=Math.max(pinBoost,400)});
      wind=1;w.add('s-wind');mode('strain');sfx.whoosh();await wait(500);await say('सर्र्र! हवा चल पड़ी!');await wait(900);
      await sayN(W.up,3,'अब पतंग को ऊपर भेजो! बोलो — ऊपर!',['और ऊपर! फिर से बोलो — ऊपर!','वाह! एक बार और — ऊपर!'],n=>{mode('up'+n);sfx.swish()});
      await say('ऊपर, ऊपर, और ऊपर! पतंग उड़ गई!');await wait(900);
      await collect({make:balloon,label:'गुब्बारे फोड़ो!',line:'अरे! आसमान में गुब्बारे! पतंग को उँगली से घुमाओ, और गुब्बारे फोड़ो!',start(){K.tx=K.x;K.ty=K.y;mode('free')},doneLine:'पाँचों गुब्बारे फूट गए!'});
      mode('up3');r=await sayWord(W.wow,'देखो, कितनी ऊँची पतंग! ज़ोर से बोलो — वाह!');
      await finale(W.wow,r,'शाबाश! तुमने गप्पू की पतंग उड़ा दी!');
    }};
})();
