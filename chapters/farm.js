'use strict';
/* ---------- 4 · खेत की सैर ---------- */
CH.farm=(()=>{
  const W={cow:{word:'गाय',tr:'gaay',en:'cow',alts:['गाय','gay','gaay']},milk:{word:'दूध',tr:'doodh',en:'milk',alts:['दूध','dudh','doodh']},goat:{word:'बकरी',tr:'bakri',en:'goat',alts:['बकरी','bakri']},
    hen:{word:'मुर्गी',tr:'murgi',en:'hen',alts:['मुर्गी','मुर्गा','murgi']},egg:{word:'अंडा',tr:'anda',en:'egg',alts:['अंडा','अंडे','अण्डा','anda']},horse:{word:'घोड़ा',tr:'ghoda',en:'horse',alts:['घोड़ा','घोडा','ghoda']},
    go:{word:'चलो',tr:'chalo',en:"let's go",alts:['चलो','चल','chalo']},bye:{word:'टाटा',tr:'tata',en:'bye-bye',alts:['टाटा','tata','बाय']}};
  const im=(n,w,h)=>'<image href="img/'+n+'.webp" x="'+(-w/2)+'" y="'+(-h/2)+'" width="'+w+'" height="'+h+'"/>';
  const OPTS=[{c:'#DDE3EA',name:'दूध',html:im('bucket',62,83)},{c:'#FBF3DF',name:'अंडा',html:im('egg',56,70)},{c:'#9CC88F',name:'घास',html:im('grass',78,56)}];
  let G,H,el;
  return {words:W,id:'farm',title:'खेत की सैर',sub:'गाय · बकरी · घोड़ा',beat:.3,
    mel:['C5','C5','G5','G5','A5','A5','G5',0,'E5','E5','D5','D5','C5',0,'G5',0,'A5','G5','E5','G5','A5','C6','A5',0,'G5','E5','D5','E5','C5',0,0,0],
    cover:'<svg viewBox="0 0 118 92"><image href="img/farm-bg.jpg" x="-14" y="-96" width="146" height="260" preserveAspectRatio="none"/><image href="img/cow.webp" x="44" y="28" width="70" height="59"/></svg>',
    svg:`<image href="img/farm-bg.jpg" x="0" y="-111" width="400" height="711" preserveAspectRatio="none"/>
<g transform="translate(38 392)"><g id="chiku" data-poke="friend" style="transform-origin:50% 100%"><image href="img/chiku.webp" x="-29.0" y="-66.7" width="58" height="66.7"/></g></g>

<g id="aHen"><g class="slide fromL"><ellipse cx="104" cy="424" rx="24" ry="5" fill="#3B2A4A" opacity=".14"/><g transform="translate(104 426)"><g data-poke="squish:cluck" style="transform-origin:50% 100%"><image href="img/hen.webp" x="-30.0" y="-77.2" width="60" height="77.2"/></g></g></g></g>
<g id="eggs"><g class="egg" transform="translate(22 452)"><g class="fb"><image href="img/egg.webp" x="-12.0" y="-30.1" width="24" height="30.1"/></g><circle r="24" cy="-14" fill="transparent"/></g><g class="egg" transform="translate(112 432)"><g class="fb"><image href="img/egg.webp" x="-12.0" y="-30.1" width="24" height="30.1"/></g><circle r="24" cy="-14" fill="transparent"/></g><g class="egg" transform="translate(150 470)"><g class="fb"><image href="img/egg.webp" x="-12.0" y="-30.1" width="24" height="30.1"/></g><circle r="24" cy="-14" fill="transparent"/></g><g class="egg" transform="translate(250 420)"><g class="fb"><image href="img/egg.webp" x="-12.0" y="-30.1" width="24" height="30.1"/></g><circle r="24" cy="-14" fill="transparent"/></g><g class="egg" transform="translate(368 500)"><g class="fb"><image href="img/egg.webp" x="-12.0" y="-30.1" width="24" height="30.1"/></g><circle r="24" cy="-14" fill="transparent"/></g></g>

<g id="horse"><ellipse cx="0" cy="-2" rx="46" ry="7" fill="#3B2A4A" opacity=".14"/><g data-poke="squish:neigh" style="transform-origin:50% 100%"><image href="img/horse.webp" x="-56.0" y="-102.3" width="112" height="102.3"/></g></g>

<g id="aCow"><g class="slide fromR"><ellipse cx="306" cy="470" rx="54" ry="8" fill="#3B2A4A" opacity=".14"/><g transform="translate(306 472)"><g id="cow" data-poke="squish:moo" style="transform-origin:50% 100%"><image href="img/cow.webp" x="-68.0" y="-115.4" width="136" height="115.4"/></g></g></g></g>
<g id="bucket" transform="translate(226 500)"><g class="fb"><image href="img/bucket.webp" x="-23.0" y="-61.7" width="46" height="61.7"/></g></g>

<ellipse id="gsh" cx="112" cy="556" rx="48" ry="7" fill="#3B2A4A" opacity=".16"/>
<g id="gappu" data-poke="hero" style="transform-box:view-box;transform-origin:0 0"><image href="img/gappu.webp" x="-74" y="-38" width="152" height="170"/></g>

<g id="aGoat"><g class="slide fromR"><ellipse cx="322" cy="566" rx="36" ry="6" fill="#3B2A4A" opacity=".14"/><g transform="translate(322 568)"><g id="goat" style="transform-origin:50% 100%;transform-box:fill-box"><image href="img/goat.webp" x="-45.0" y="-98.8" width="90" height="98.8"/></g></g></g></g>
<g id="grass" transform="translate(212 574)"><g class="fb"><image href="img/grass.webp" x="-33.0" y="-47.5" width="66" height="47.5"/></g><circle r="34" cy="-22" fill="transparent"/></g>`,
    hero:{who:'गप्पू',v:'lo',intro:[['गप्पू और चीकू खेत पर आए हैं।',()=>{hop();sfx.toot()}],['यहाँ बहुत सारे जानवर रहते हैं।',()=>CH.farm.friendHop()]],greet:'गप्पू को नमस्ते बोलो! बोलो — नमस्ते!',reply:'नमस्ते! नमस्ते!',goal:'चलो, जानवरों से मिलते हैं!'},
    friend:{who:'चीकू',v:'hi'},
    endSub:'जानवरों को छूकर उनकी आवाज़ सुनो!<br>ऊपर के शब्द छूकर फिर सुनो।',
    init(){G={x:112,tx:112,y:452,j:0,v:0};H={x:560,tx:560,run:0};el={g:$('#gappu'),sh:$('#gsh'),h:$('#horse')}},
    heroHop(){if(G.j===0)G.v=-5.6},heroSound(){sfx.toot()},
    friendHop(q){anim($('#chiku'),'a-hop');q||sfx.chirp()},
    mover(){return{x:0,y:0}},
    party(){let n=0;const iv=setInterval(()=>{burst(40+Math.random()*320,skyTop+30+Math.random()*150,['#E0564F','#F4CF5A','#8DBF7A','#fff'],12,60);if(++n>7)clearInterval(iv)},380)},
    tick(t,dt,f,perk){
      if(G.v||G.j){G.v+=.5*f;G.j+=G.v*f;if(G.j>=0){G.j=0;G.v=0}}
      G.x+=(G.tx-G.x)*.04*f;const walk=Math.abs(G.tx-G.x)>2?Math.abs(Math.sin(t/110))*-5:0;
      el.g.setAttribute('transform','translate('+G.x.toFixed(1)+' '+(G.y+G.j+walk).toFixed(1)+') scale(.78 '+(.78*(1+Math.sin(t/650)*.012+(perk?.02:0))).toFixed(3)+')');
      el.sh.setAttribute('cx',G.x.toFixed(1));
      H.x+=(H.tx-H.x)*.035*f;const trot=Math.abs(H.tx-H.x)>3?Math.abs(Math.sin(t/90))*-7:0;
      el.h.setAttribute('transform','translate('+H.x.toFixed(1)+' '+(404+trot).toFixed(1)+')');
    },
    async play(){
      const w=world.classList;let r;
      r=await sayWord(W.cow,'देखो, बाड़ के पीछे कौन है? वह दूध देती है। बोलो — गाय!');
      w.add('s-cow');sfx.moo();await reward(1,W.cow,r);
      await taps('#grass',$('#grass'),()=>({x:212,y:556}),3,'गाय को घास खिलाओ!','गाय आ गई! उसे भूख लगी है। घास को छुओ, और गाय को खिलाओ।',async i=>{
        const g=mk('g');g.innerHTML=im('grass',44,32);$('#fx').appendChild(g);
        g.animate([{transform:'translate(212px,556px)'},{transform:'translate(250px,430px)'}],{duration:480,easing:'cubic-bezier(.3,.7,.4,1)'}).onfinish=()=>g.remove();
        await wait(460);sfx.munch();anim($('#cow'),'a-squish');burst(250,430,['#9CC88F','#fff'],6,26);await say(COUNT[i])},'घास को छुओ!');
      w.add('s-fed');sfx.moo();await say('गाय का पेट भर गया!');await wait(600);G.tx=128;
      r=await sayWord(W.milk,'गाय हमें क्या देती है? मीठा-मीठा, सफ़ेद-सफ़ेद। बोलो — दूध!');
      w.add('s-milk');sfx.drip();await reward(2,W.milk,r);
      await pick(OPTS,0,'दूध को छुओ!','इनमें से दूध कौन सा है? उसे छुओ!');
      hop();await say('हाँ, यह रहा दूध!');await wait(700);
      r=await sayWord(W.goat,'अरे, यह कौन उछलता हुआ आ रहा है? बोलो — बकरी!');
      w.add('s-goat');sfx.bleat();await reward(3,W.goat,r);
      await taps('#aGoat',$('#aGoat'),()=>({x:322,y:520}),3,'बकरी की घंटी बजाओ!','बकरी के गले में घंटी है। बकरी को छुओ, और घंटी बजाओ।',
        async i=>{sfx.ding();anim($('#goat'),'a-hop');burst(300,530,['#F4CF5A','#fff'],6,26);await say(COUNT[i])},'बकरी को छुओ!');
      await wait(500);G.tx=100;
      r=await sayWord(W.hen,'कुकड़ू कूँ! घास के ढेर के पास कौन है? बोलो — मुर्गी!');
      w.add('s-hen');sfx.cluck();await reward(4,W.hen,r);
      r=await sayWord(W.egg,'मुर्गी ने खेत में कुछ छिपाया है। गोल-गोल, सफ़ेद-सफ़ेद। बोलो — अंडा!');
      w.add('s-eggs');sfx.magic();await reward(5,W.egg,r);
      await tapSet('.egg:not(.on)',$$('.egg'),'अंडे ढूँढो!','खेत में पाँच अंडे छिपे हैं। उन्हें ढूँढो, और छुओ!',
        async(e,i,p)=>{e.classList.add('on');sfx.pluck(PENTA[i]);burst(p.x,p.y-12,['#FBF3DF','#F4CF5A','#fff'],8,30)},'अंडे को छुओ!');
      await say('पाँचों अंडे मिल गए!');await wait(700);
      r=await sayWord(W.horse,'टप-टप, टप-टप! यह किसके पैरों की आवाज़ है? बोलो — घोड़ा!');
      H.tx=216;sfx.gallop();sfx.neigh();await reward(6,W.horse,r);
      await sayN(W.go,3,'घोड़े को दौड़ना अच्छा लगता है। उसे दौड़ाओ! बोलो — चलो!',['और तेज़! फिर से बोलो — चलो!','वाह! एक बार और — चलो!'],n=>{H.tx=[160,96,-150][n-1];sfx.gallop()});
      await say('घोड़ा दौड़ गया!');await wait(700);
      r=await sayWord(W.bye,'शाम हो गई। अब घर चलते हैं। जानवरों को टाटा बोलो। बोलो — टाटा!');
      sfx.moo();await finale(W.bye,r,'शाबाश! तुम खेत के सारे जानवरों से मिल लिए!');
    }};
})();
