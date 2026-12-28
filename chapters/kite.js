'use strict';
/* ---------- 3 · गप्पू की पतंग ---------- */
CH.kite=(()=>{
  const W={kite:{word:'पतंग',tr:'patang',en:'kite',alts:['पतंग','patang']},red:{word:'लाल',tr:'laal',en:'red',alts:['लाल','lal']},thread:{word:'धागा',tr:'dhaaga',en:'thread',alts:['धागा','धागे','dhaga']},
    wind:{word:'हवा',tr:'hawa',en:'wind',alts:['हवा','hawa','hava']},up:{word:'ऊपर',tr:'oopar',en:'up',alts:['ऊपर','उपर','upar']},wow:{word:'वाह',tr:'waah',en:'wow',alts:['वाह','वा','wah']}};
  const BC=['#E0564F','#F4CF5A','#8DBF7A','#5FA8D3','#F5B5BD'],BN=['red','yellow','green','blue','pink'];
  const balloon=i=>({c:BC[i],html:'<image href="img/bl-'+BN[i]+'.webp" x="-22" y="-26" width="44" height="72"/>'});
  let K,G,SP,HAND,wind,el;const topY=()=>Math.max(skyTop+50,118);
  function mode(m){K.mode=m;
    if(m==='away'){K.x=K.tx=262;K.y=K.ty=-80;K.tr=0;K.amp=1}
    else if(m==='hover'){K.tx=250;K.ty=Math.max(skyTop+70,240);K.tr=-8;K.amp=26}
    else if(m==='held'){K.tx=250;K.ty=368;K.tr=-4;K.amp=1}
    else if(m==='strain'){K.tx=284;K.ty=340;K.tr=10;K.amp=5}
    else if(m[0]==='u'){const n=+m[2];K.tx=284-n*10;K.ty=340+(topY()-340)*n/3;K.tr=10-n*5;K.amp=6+n*3}
    else if(m==='free'){K.tr=-4;K.amp=5}}
  return {words:W,id:'kite',title:'गप्पू की पतंग',sub:'पतंग · हवा · गुब्बारे',beat:.31,
    mel:['E5','G5','A5','G5','E5','D5','C5',0,'D5','E5','G5','E5','D5','C5','D5',0,'E5','G5','A5','C6','A5','G5','E5',0,'G5','E5','D5','E5','C5',0,0,0],
    cover:'<svg viewBox="0 0 118 92"><image href="img/kite-bg.jpg" x="0" y="-92" width="118" height="210" preserveAspectRatio="none"/><image href="img/kite-red.webp" x="62" y="2" width="40" height="58"/><image href="img/gappu.webp" x="8" y="22" width="62" height="69"/></svg>',
    svg:`<image href="img/kite-bg.jpg" x="0" y="-111" width="400" height="711" preserveAspectRatio="none"/>
<g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" pointer-events="none">
  <path class="gust" d="M-60 250C40 215 110 285 210 250S370 225 470 262"/>
  <path class="gust g2" d="M-60 160C60 130 130 190 230 160S380 140 470 170"/>
  <path class="gust g3" d="M-60 330C30 305 120 350 200 328S360 310 470 338"/>
</g>

<!-- Chiku the parrot, on the terrace wall -->
<g transform="translate(336 411)"><g id="chiku" data-poke="friend" style="transform-origin:50% 100%"><image href="img/chiku.webp" x="-38" y="-86" width="76" height="87"/></g></g>

<g id="pot" transform="translate(76 560)"><g class="fb"><image href="img/pot.webp" x="-30" y="-80" width="60" height="84"/></g></g>

<path id="string" pathLength="1" d="" stroke="#C8473F" stroke-width="1.800" fill="none" pointer-events="none"/>
<g id="spool"><image href="img/spool.webp" x="-24" y="-38" width="48" height="50"/><circle r="34" fill="transparent"/></g>

<ellipse id="gsh" cx="165" cy="543" rx="62" ry="9" fill="#3B2A4A" opacity=".16"/>
<g id="gappu" data-poke="hero" style="transform-box:view-box;transform-origin:0 0"><image href="img/gappu.webp" x="-74" y="-38" width="152" height="170"/></g>

<g id="kite">
  <image id="kiteW" href="img/kite-white.webp" x="-38" y="-34" width="84" height="121"/>
  <image id="kiteR" href="img/kite-red.webp" x="-38" y="-34" width="84" height="122" style="opacity:0"/>
  <circle r="50" fill="transparent"/>
</g>`,
    hero:{who:'गप्पू',v:'lo',intro:[['यह गप्पू है।',()=>{hop();sfx.toot()}],['और यह चीकू।',()=>CH.kite.friendHop()]],greet:'गप्पू को नमस्ते बोलो! बोलो — नमस्ते!',reply:'नमस्ते! नमस्ते!',goal:'गप्पू को पतंग उड़ानी है!'},
    friend:{who:'चीकू',v:'hi'},
    endSub:'पतंग अब तुम्हारी है — उँगली से उड़ाओ!<br>ऊपर के शब्द छूकर फिर सुनो।',
    init(){K={x:262,y:-80,r:0,tx:262,ty:-80,tr:0,amp:1,mode:'away',sx:262,sy:-80};G={y:0,v:0};SP={x:480,tx:480};HAND={x:213,y:398};wind=0;
      el={kite:$('#kite'),string:$('#string'),gappu:$('#gappu'),spool:$('#spool'),sh:$('#gsh')}},
    heroHop(){if(G.y===0)G.v=-6.4},heroSound(){sfx.toot()},
    friendHop(q){anim($('#chiku'),'a-hop');q||sfx.chirp()},
    steer(p){if(K.mode==='free'){K.tx=clamp(p.x,28,372);K.ty=clamp(p.y-30,skyTop+22,336)}},
    mover(){return{x:K.sx,y:K.sy}},
    after(){K.tx=K.x;K.ty=K.y;mode('free')},
    tick(t,dt,f,perk){
      if(G.v||G.y){G.v+=.5*f;G.y+=G.v*f;if(G.y>=0){G.y=0;G.v=0}}
      el.gappu.setAttribute('transform','translate(165 '+(385+G.y).toFixed(1)+') scale(1.15 '+(1.15*(1+Math.sin(t/650)*.012+(perk?.02:0))).toFixed(3)+')');HAND.y=398+G.y;
      el.sh.setAttribute('rx',(62*(1+G.y/120)).toFixed(1));
      SP.x+=(SP.tx-SP.x)*.05*f;el.spool.setAttribute('transform','translate('+SP.x.toFixed(1)+' '+(540+Math.sin(SP.x/9)*1.5).toFixed(1)+')');
      const e=K.mode==='free'?.09:.028;K.x+=(K.tx-K.x)*e*f;K.y+=(K.ty-K.y)*e*f;K.r+=(K.tr-K.r)*.04*f;
      const kx=K.x+Math.sin(t/900)*K.amp,ky=K.y+Math.cos(t/700)*K.amp*.5,kr=K.r+Math.sin(t/500)*K.amp*.5;K.sx=kx;K.sy=ky;
      el.kite.setAttribute('transform','translate('+kx.toFixed(1)+' '+ky.toFixed(1)+') rotate('+kr.toFixed(1)+')');
      const mx=(HAND.x+kx)/2,my=(HAND.y+ky)/2+Math.min(40,Math.abs(HAND.y-ky)*.18);
      el.string.setAttribute('d','M'+SP.x.toFixed(1)+' 520L'+HAND.x+' '+HAND.y.toFixed(1)+'Q'+mx.toFixed(1)+' '+my.toFixed(1)+' '+kx.toFixed(1)+' '+ky.toFixed(1));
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
        $('#kiteR').style.opacity=[.4,.75,1][i];
        sfx.splat();burst(K.sx,K.sy,['#E0564F','#F5B5BD'],10,44);sfx.count(i);await say(COUNT[i])},'पतंग को छुओ!');
      w.add('s-red');hop();await say('लाल पतंग! कितनी सुंदर!');await wait(900);
      r=await sayWord(W.thread,'पतंग को धागा चाहिए। बोलो — धागा!');
      w.add('s-spool');SP.tx=246;sfx.roll();await reward(3,W.thread,r);
      await taps('#spool',el.spool,()=>({x:SP.x,y:528}),1,'चरखी को छुओ!','चरखी आ गई! चरखी को छुओ, और धागा बाँधो।',async()=>{w.add('s-string');sfx.twang();burst(SP.x,530,['#fff','#E2483D']);await say('धागा बँध गया!')},'चरखी को छुओ!');
      await wait(900);
      r=await sayWord(W.wind,'अरे, पतंग उड़ क्यों नहीं रही? हवा चाहिए! बोलो — हवा!');
      wind=.25;w.add('breeze');sfx.swish();await reward(4,W.wind,r);
      await blow('थोड़ी सी हवा आई। और हवा चाहिए! ज़ोर से फूँक मारो — फूऊऊ!',f=>{wind=.25+.75*f;K.amp=1+6*f});
      wind=1;w.add('s-wind');mode('strain');sfx.whoosh();await wait(500);await say('सर्र्र! हवा चल पड़ी!');await wait(900);
      await sayN(W.up,3,'अब पतंग को ऊपर भेजो! बोलो — ऊपर!',['और ऊपर! फिर से बोलो — ऊपर!','वाह! एक बार और — ऊपर!'],n=>{mode('up'+n);sfx.swish()});
      await say('ऊपर, ऊपर, और ऊपर! पतंग उड़ गई!');await wait(900);
      await collect({make:balloon,label:'गुब्बारे फोड़ो!',line:'अरे! आसमान में गुब्बारे! पतंग को उँगली से घुमाओ, और गुब्बारे फोड़ो!',start(){K.tx=K.x;K.ty=K.y;mode('free')},doneLine:'पाँचों गुब्बारे फूट गए!'});
      mode('up3');r=await sayWord(W.wow,'देखो, कितनी ऊँची पतंग! ज़ोर से बोलो — वाह!');
      await finale(W.wow,r,'शाबाश! तुमने गप्पू की पतंग उड़ा दी!');
    }};
})();
