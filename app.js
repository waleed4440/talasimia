(function(){
  /* ---- Analytics (GoatCounter): put your site code between the quotes, e.g. 'talasimia' ---- */
  var GC='talasimiastudio';
  if(GC){var g=document.createElement('script');g.async=true;g.src='https://gc.zgo.at/count.js';g.setAttribute('data-goatcounter','https://'+GC+'.goatcounter.com/count');document.head.appendChild(g)}

  /* ---- Google Form links (create them in Google Forms, paste the share links here) ---- */
  var FORMS={feedback:'https://docs.google.com/forms/d/e/1FAIpQLSfB6i-sB8DUi7QM_X2E_yr08K7TQn_4CKRXIXUrxPRhZcgs3Q/viewform'};

  function $(i){return document.getElementById(i)}
  var L='ar',finished=false,skFinished=false,days=0,skDays=0;
  var TX={
    ar:{launch:'الإطلاق: 27 ديسمبر 2027',out:'نزلت دلوقتي',soon:'ينزل 27/12/2027',left:function(d){return 'باقي '+d+' يوم'},menu:'القائمة',nav:'القائمة الرئيسية',view:'عرض الصورة',lbc:'إغلاق',lbp:'السابق',lbn:'التالي',btn:'English',annSoon:function(d){return d>0?'النسخة الكاملة من Skybound Crest بعد '+d+' يوم':'النسخة الكاملة من Skybound Crest بتنزل النهارده'},annOut:'النسخة الرسمية من Skybound Crest نزلت!',goSoon:'التفاصيل',goOut:'حمّلها',duck:'اضغط على البطة',rolled:function(n){return 'طلع لك '+n},soonMsg:'Coming soon · قريبًا',sklaunch:'النسخة الكاملة: 15 ديسمبر 2026',skout:'النسخة الرسمية نزلت!'},
    en:{launch:'Release: December 27, 2027',out:'Out now',soon:'Out 27/12/2027',left:function(d){return d+(d===1?' day left':' days left')},menu:'Menu',nav:'Main menu',view:'Image viewer',lbc:'Close',lbp:'Previous',lbn:'Next',btn:'عربي',annSoon:function(d){return d>0?'Skybound Crest full version in '+d+(d===1?' day':' days'):'Skybound Crest full version drops today'},annOut:'The official Skybound Crest is out!',goSoon:'Details',goOut:'Get it',duck:'Tap the duck',rolled:function(n){return 'You rolled '+n},soonMsg:'Coming soon',sklaunch:'Full version: December 15, 2026',skout:'The official version is out!'}
  };
  var drawer=$('drawer'),scrim=$('scrim'),burger=$('burger'),lb=$('lb'),lbimg=$('lbimg'),langBtn=$('lang');

  /* ---- menu ---- */
  function setMenu(o){
    var was=drawer.classList.contains('open');
    drawer.classList.toggle('open',o);scrim.hidden=!o;burger.setAttribute('aria-expanded',o);
    if(o)drawer.querySelector('a').focus();else if(was)burger.focus();
  }
  burger.onclick=function(){setMenu(true)};
  scrim.onclick=$('close').onclick=function(){setMenu(false)};
  var lbGroup=[],lbIdx=0,lbX=null;
  function closeLb(){lb.hidden=true}
  function showLb(i){
    lbIdx=(i+lbGroup.length)%lbGroup.length;
    var im=lbGroup[lbIdx];lbimg.src=im.src;lbimg.alt=im.alt;
    $('lbcount').textContent=(lbIdx+1)+' / '+lbGroup.length;
  }
  function arrows(){
    /* the browser mirrors these two characters automatically in right-to-left pages */
    $('lbprev').textContent='‹';$('lbnext').textContent='›';
  }
  function stepLb(n){showLb(lbIdx+n)}
  lb.onclick=function(e){if(e.target===lb||e.target===lbimg)closeLb()};
  $('lbclose').onclick=closeLb;
  $('lbprev').onclick=function(e){e.stopPropagation();stepLb(-1)};
  $('lbnext').onclick=function(e){e.stopPropagation();stepLb(1)};
  lb.addEventListener('touchstart',function(e){lbX=e.touches[0].clientX},{passive:true});
  lb.addEventListener('touchend',function(e){
    if(lbX===null||lbGroup.length<2)return;
    var dx=e.changedTouches[0].clientX-lbX;lbX=null;
    if(Math.abs(dx)<40)return;
    var rtl=document.documentElement.dir==='rtl';
    stepLb((dx<0)===rtl?-1:1);
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'){setMenu(false);closeLb();return}
    if(lb.hidden)return;
    var rtl=document.documentElement.dir==='rtl';
    if(e.key==='ArrowLeft')stepLb(rtl?1:-1);
    if(e.key==='ArrowRight')stepLb(rtl?-1:1);
  });
  document.addEventListener('click',function(e){
    var t=e.target;
    if(t&&t.matches&&t.matches('.shots img')){
      lbGroup=Array.prototype.slice.call(t.parentNode.querySelectorAll('img'));
      if(lbGroup.length<2)lb.setAttribute('data-single','');else lb.removeAttribute('data-single');
      arrows();showLb(lbGroup.indexOf(t));lb.hidden=false;
    }
  });

  /* ---- click tracking (GoatCounter events) ---- */
  function track(path,title){
    try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:path,title:title,event:true})}catch(e){}
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest?e.target.closest('a'):null;if(!a)return;
    var h=a.getAttribute('href')||'';
    if(h.indexOf('itch.io/skybound')>-1)track('download-skybound','Skybound Crest download');
    else if(h.indexOf('itch.io/exam')>-1)track('download-exam','Exam cheats download');
    else if(h.indexOf('itch.io/dicecity')>-1)track('download-dicecity','DiceCity download');
    else if(h.indexOf('docs.google.com/forms')>-1)track('feedback-click','Feedback form');
    else if(h.indexOf('tiktok.com')>-1)track('click-tiktok','TikTok');
    else if(h.indexOf('x.com/')>-1)track('click-x','X');
    else if(h.indexOf('hints.zip')>-1)track('download-hints','Hints zip');
  });

  /* ---- DiceCity skyline ---- */
  var sky=$('sky');
  if(sky){
    var cols=['#eef6ea','#7dff5a','#b4ff39','#3df5a0'];
    var w=[44,62,40,80,52,64,42,72,50,60,44,76,48,58],hs=[90,140,70,170,110,150,80,160,100,130,75,165,95,120];
    w.forEach(function(x,i){
      var b=document.createElement('div');b.className='b';
      b.style.width=x+'px';b.style.height=hs[i]+'px';b.style.backgroundColor=cols[i%4];
      b.style.backgroundImage='radial-gradient(circle,#060a07 3px,transparent 3.6px)';
      sky.appendChild(b);
    });
  }

  /* ---- celebration ---- */
  function celebrate(){
    var pt=$('party');
    if(!pt||pt.childElementCount)return;
    var cs=['var(--pink)','var(--amber)','var(--teal)','var(--ivory)'];
    for(var k=0;k<38;k++){
      var e=document.createElement('i'),sz=10+Math.random()*26;
      if(k%3===0){e.className='sq';sz=8+Math.random()*8;e.style.setProperty('--c',cs[k%4])}
      e.style.width=e.style.height=sz+'px';
      e.style.left=(Math.random()*96)+'%';
      e.style.setProperty('--d',(6+Math.random()*7).toFixed(1)+'s');
      e.style.setProperty('--dl','-'+(Math.random()*12).toFixed(1)+'s');
      pt.appendChild(e);
    }
  }

  /* ---- countdown ---- */
  function render(){
    var t=TX[L],dt=$('date'),lf=$('left');
    if(dt){dt.textContent=finished?t.out:t.launch;dt.classList.toggle('out',finished)}
    if(lf)lf.textContent=finished?t.out:t.left(days);
    var an=$('annText'),ag=$('annGo');
    if(an){an.textContent=skFinished?t.annOut:t.annSoon(skDays);if(ag)ag.textContent=skFinished?t.goOut:t.goSoon}
    var kd=$('kdate');
    if(kd){kd.textContent=skFinished?t.skout:t.sklaunch;kd.classList.toggle('out',skFinished)}
  }
  var target=new Date(2027,11,27,0,0,0).getTime();
  function pad(n){return n<10?'0'+n:''+n}
  function tick(){
    var diff=target-Date.now();
    if(diff<=0){
      var hr=$('hero'),dl=$('dldice');
      if(hr)hr.classList.add('done');
      if(dl)dl.hidden=false;
      finished=true;render();celebrate();
      return false;
    }
    var s=Math.floor(diff/1000);days=Math.floor(s/86400);
    if($('d')){
      $('d').textContent=days;
      $('h').textContent=pad(Math.floor(s%86400/3600));
      $('m').textContent=pad(Math.floor(s%3600/60));
      $('s').textContent=pad(s%60);
    }
    render();
    return true;
  }

  /* ---- Skybound Crest full version countdown ---- */
  var skTarget=new Date(2026,11,15,0,0,0).getTime();
  function tickSk(){
    var diff=skTarget-Date.now();
    if(diff<=0){
      var hr=$('khero'),bn=$('announce');
      if(hr)hr.classList.add('done');
      if(bn&&diff<-14*86400000)bn.hidden=true;
      skFinished=true;render();celebrate();
      return false;
    }
    var s=Math.floor(diff/1000);skDays=Math.floor(s/86400);
    if($('kd')){
      $('kd').textContent=skDays;
      $('kh').textContent=pad(Math.floor(s%86400/3600));
      $('km').textContent=pad(Math.floor(s%3600/60));
      $('ks').textContent=pad(s%60);
    }
    render();
    return true;
  }

  /* ---- forms ---- */
  var fbx=$('fb'),fbb=$('fbbtn');
  if(fbx&&FORMS.feedback){fbb.href=FORMS.feedback;fbx.hidden=false}

  /* ---- tappable duck ---- */
  var duckBtn=$('duckbtn'),sayEl=$('say'),actx=null,sayT=null;
  function quack(){
    try{
      var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
      actx=actx||new AC();if(actx.state==='suspended')actx.resume();
      var t=actx.currentTime;
      [0,0.17].forEach(function(off,i){
        var o=actx.createOscillator(),f=actx.createBiquadFilter(),g=actx.createGain();
        o.type='sawtooth';
        o.frequency.setValueAtTime(i?430:540,t+off);
        o.frequency.exponentialRampToValueAtTime(i?250:310,t+off+0.13);
        f.type='bandpass';f.frequency.value=1100;f.Q.value=3;
        g.gain.setValueAtTime(0.0001,t+off);
        g.gain.exponentialRampToValueAtTime(0.5,t+off+0.015);
        g.gain.exponentialRampToValueAtTime(0.0001,t+off+0.15);
        o.connect(f);f.connect(g);g.connect(actx.destination);
        o.start(t+off);o.stop(t+off+0.17);
      });
    }catch(e){}
  }
  function bubbles(){
    for(var k=0;k<9;k++){
      var b=document.createElement('i'),sz=8+Math.random()*16;
      b.className='qb';b.style.width=b.style.height=sz+'px';
      b.style.marginLeft=(-30+Math.random()*60)+'px';
      b.style.setProperty('--x',(-40+Math.random()*80)+'px');
      b.style.animationDelay=(Math.random()*0.25)+'s';
      b.addEventListener('animationend',function(){if(this.parentNode)this.parentNode.removeChild(this)});
      duckBtn.appendChild(b);
    }
  }
  if(duckBtn){
    duckBtn.addEventListener('click',function(){
      quack();bubbles();track('duck-quack','Duck quack');
      duckBtn.classList.remove('squish');void duckBtn.offsetWidth;duckBtn.classList.add('squish');
      if(sayEl){sayEl.classList.add('on');clearTimeout(sayT);sayT=setTimeout(function(){sayEl.classList.remove('on')},900)}
    });
  }

  /* ---- reveal on scroll ---- */
  (function(){
    var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(rm||!('IntersectionObserver' in window))return;
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(!e.isIntersecting)return;
        var t=e.target;io.unobserve(t);t.classList.add('in');
        setTimeout(function(){t.classList.remove('rv','in');t.style.transitionDelay=''},900);
      });
    },{threshold:0.12});
    var els=document.querySelectorAll('.gc,.card,.member,.tl li,.scard,.file,.sechead,.fb,.pills,.soc a');
    Array.prototype.forEach.call(els,function(e,i){e.classList.add('rv');e.style.transitionDelay=((i%3)*90)+'ms';io.observe(e)});
  })();

  /* ---- sticky download bar (mobile) ---- */
  var stick=$('stick');
  if(stick){
    var nearBottom=false,bottomDl=document.querySelector('.dlbox');
    var chk=function(){stick.classList.toggle('on',window.scrollY>520&&!nearBottom)};
    if(bottomDl&&'IntersectionObserver' in window){new IntersectionObserver(function(es){nearBottom=es[0].isIntersecting;chk()}).observe(bottomDl)}
    window.addEventListener('scroll',chk,{passive:true});chk();
  }

  /* ---- dice game (Hints page) ---- */
  var diceEl=$('dice'),rollBtn=$('rollBtn'),rollMsg=$('rollMsg'),lastRoll=0,rolling=false;
  var FACES={1:'d',2:'ag',3:'adg',4:'abfg',5:'abdfg',6:'abcefg'};
  function face(n){
    Array.prototype.forEach.call(diceEl.querySelectorAll('i'),function(p){p.classList.toggle('on',FACES[n].indexOf(p.className.charAt(1))>-1)});
  }
  function renderRoll(){
    if(!rollMsg)return;
    if(!lastRoll){rollMsg.innerHTML='';return}
    var t=TX[L];rollMsg.innerHTML='<span>'+t.rolled(lastRoll)+'</span><strong>'+t.soonMsg+'</strong>';
  }
  if(rollBtn&&diceEl){
    face(6);
    rollBtn.addEventListener('click',function(){
      if(rolling)return;rolling=true;
      track('dice-roll','Dice roll');
      rollMsg.innerHTML='';lastRoll=0;
      diceEl.classList.remove('rolling');void diceEl.offsetWidth;diceEl.classList.add('rolling');
      var tk=setInterval(function(){face(1+Math.floor(Math.random()*6))},90);
      setTimeout(function(){
        clearInterval(tk);lastRoll=1+Math.floor(Math.random()*6);face(lastRoll);
        diceEl.classList.remove('rolling');rolling=false;renderRoll();
      },1000);
    });
  }

  /* ---- install as an app + offline ---- */
  var deferredInstall=null,instBtns=document.querySelectorAll('.installBtn');
  function setInstall(show){Array.prototype.forEach.call(instBtns,function(b){b.hidden=!show})}
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferredInstall=e;setInstall(true)});
  window.addEventListener('appinstalled',function(){deferredInstall=null;setInstall(false);track('app-installed','App installed')});
  Array.prototype.forEach.call(instBtns,function(b){
    b.addEventListener('click',function(){
      if(!deferredInstall)return;
      track('install-click','Install click');
      deferredInstall.prompt();
      deferredInstall.userChoice.then(function(){deferredInstall=null;setInstall(false)},function(){});
    });
  });
  if('serviceWorker' in navigator){
    window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
  }

  /* ---- language ---- */
  var tr=document.querySelectorAll('[data-en]'),ta=document.querySelectorAll('[data-en-alt]');
  Array.prototype.forEach.call(tr,function(e){e.setAttribute('data-ar',e.innerHTML)});
  Array.prototype.forEach.call(ta,function(e){e.setAttribute('data-ar-alt',e.getAttribute('alt'))});
  function setLang(l,keep){
    L=l;var en=l==='en',h=document.documentElement;
    h.lang=l;h.dir=en?'ltr':'rtl';
    Array.prototype.forEach.call(tr,function(e){e.innerHTML=en?e.getAttribute('data-en'):e.getAttribute('data-ar')});
    Array.prototype.forEach.call(ta,function(e){e.setAttribute('alt',en?e.getAttribute('data-en-alt'):e.getAttribute('data-ar-alt'))});
    var t=TX[l];
    burger.setAttribute('aria-label',t.menu);drawer.setAttribute('aria-label',t.nav);lb.setAttribute('aria-label',t.view);
    $('lbclose').setAttribute('aria-label',t.lbc);$('lbprev').setAttribute('aria-label',t.lbp);$('lbnext').setAttribute('aria-label',t.lbn);
    langBtn.textContent=t.btn;
    arrows();
    var te=h.getAttribute('data-title-en');
    if(te){if(!h.getAttribute('data-title-ar'))h.setAttribute('data-title-ar',document.title);document.title=en?te:h.getAttribute('data-title-ar')}
    if(duckBtn)duckBtn.setAttribute('aria-label',t.duck);
    render();
    renderRoll();
    if(keep!==false){try{localStorage.setItem('lang',l)}catch(e){}}
  }
  langBtn.onclick=function(){setLang(L==='ar'?'en':'ar')};
  function autoLang(){
    var u=navigator.userAgent||'';
    if(/bot|crawl|spider|lighthouse|facebookexternalhit|preview/i.test(u))return 'ar';
    var n=((navigator.languages&&navigator.languages[0])||navigator.language||'ar').toLowerCase();
    return n.indexOf('ar')===0?'ar':'en';
  }
  var saved=null;try{saved=localStorage.getItem('lang')}catch(e){}
  if(saved==='en'||saved==='ar')setLang(saved,true);else setLang(autoLang(),false);
  var diceLive=!!($('date')||$('left')||$('d')),skLive=!!($('kdate')||$('annText')),iv=null;
  function loop(){
    if(diceLive)diceLive=tick();
    if(skLive)skLive=tickSk();
    if(!diceLive&&!skLive&&iv)clearInterval(iv);
  }
  loop();
  if(diceLive||skLive)iv=setInterval(loop,1000);
})();
