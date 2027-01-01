(function(){
  /* ---- Analytics (GoatCounter): put your site code between the quotes, e.g. 'talasimia' ---- */
  var GC='talasimiastudio';
  if(GC){var g=document.createElement('script');g.async=true;g.src='https://gc.zgo.at/count.js';g.setAttribute('data-goatcounter','https://'+GC+'.goatcounter.com/count');document.head.appendChild(g)}

  /* ---- Google Form links (create them in Google Forms, paste the share links here) ---- */
  var FORMS={feedback:'https://docs.google.com/forms/d/e/1FAIpQLSfB6i-sB8DUi7QM_X2E_yr08K7TQn_4CKRXIXUrxPRhZcgs3Q/viewform'};

  function $(i){return document.getElementById(i)}
  var L='ar',finished=false,skFinished=false,days=0,skDays=0;
  var TX={
    ar:{launch:'الإطلاق: 27 ديسمبر 2027',out:'نزلت دلوقتي',soon:'ينزل 27/12/2027',left:function(d){return 'باقي '+d+' يوم'},menu:'القائمة',nav:'القائمة الرئيسية',view:'عرض الصورة',lbc:'إغلاق',lbp:'السابق',lbn:'التالي',btn:'English',annSoon:function(d){return d>0?'النسخة الكاملة من Skybound Crest بعد '+d+' يوم':'النسخة الكاملة من Skybound Crest بتنزل النهارده'},annOut:'النسخة الرسمية من Skybound Crest نزلت!',goSoon:'التفاصيل',goOut:'حمّلها',duck:'اضغط على البطة',mail:{subject:'اقتراح للاستوديو',body:'اكتب اقتراحك هنا:\n\n\n\nاللعبة (لو الاقتراح عن لعبة معينة): ',copied:'اتنسخ الإيميل'},rain:'مطرة بطط!',ih:{title:'تثبيت الموقع كتطبيق',close:'تمام',copy:'انسخ الرابط',copied:'اتنسخ الرابط',
      ios:['افتح الموقع في Safari.','اضغط زرار المشاركة (المربع اللي فيه سهم لفوق).','اختار «إضافة إلى الشاشة الرئيسية».'],
      inapp:['الموقع مفتوح جوه متصفح تطبيق تاني (زي تيك توك أو فيس بوك).','افتح قايمة التطبيق (⋮ أو ...) واختار «فتح في المتصفح».','وبعدها ثبّته من Chrome أو Safari.'],
      android:['اضغط ⋮ (قايمة المتصفح فوق).','اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».','لو مش ظاهرة، حدّث الصفحة وجرّب تاني.'],
      firefox:['اضغط ⋮ (قايمة المتصفح).','اختار «تثبيت».'],
      samsung:['اضغط ☰ (قايمة المتصفح).','اختار «إضافة الصفحة إلى» ثم «الشاشة الرئيسية».'],
      desktop:['افتح الموقع من Chrome أو Edge.','اضغط أيقونة التثبيت في آخر شريط العنوان.']},rolled:function(n){return 'الرقم اللي طلع لك'},soonMsg:'Coming soon',soonSub:'قريبًا',sklaunch:'النسخة الكاملة: 15 ديسمبر 2026',skout:'النسخة الرسمية نزلت!'},
    en:{launch:'Release: December 27, 2027',out:'Out now',soon:'Out 27/12/2027',left:function(d){return d+(d===1?' day left':' days left')},menu:'Menu',nav:'Main menu',view:'Image viewer',lbc:'Close',lbp:'Previous',lbn:'Next',btn:'عربي',annSoon:function(d){return d>0?'Skybound Crest full version in '+d+(d===1?' day':' days'):'Skybound Crest full version drops today'},annOut:'The official Skybound Crest is out!',goSoon:'Details',goOut:'Get it',duck:'Tap the duck',mail:{subject:'Suggestion for the studio',body:'Write your suggestion here:\n\n\n\nGame (if it is about a specific game): ',copied:'Email copied'},rain:'Duck rain!',ih:{title:'Install the site as an app',close:'Got it',copy:'Copy link',copied:'Link copied',
      ios:['Open the site in Safari.','Tap the Share button (the square with an arrow pointing up).','Choose “Add to Home Screen”.'],
      inapp:['The site is open inside another app’s browser (like TikTok or Facebook).','Open that app’s menu (⋮ or ...) and choose “Open in browser”.','Then install it from Chrome or Safari.'],
      android:['Tap ⋮ (the browser menu at the top).','Choose “Install app” or “Add to Home screen”.','If you don’t see it, refresh the page and try again.'],
      firefox:['Tap ⋮ (the browser menu).','Choose “Install”.'],
      samsung:['Tap ☰ (the browser menu).','Choose “Add page to”, then “Home screen”.'],
      desktop:['Open the site in Chrome or Edge.','Click the install icon at the end of the address bar.']},rolled:function(n){return 'Your number'},soonMsg:'Coming soon',soonSub:'',sklaunch:'Full version: December 15, 2026',skout:'The official version is out!'}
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
    else if(h.indexOf('appgallery.cloud.huawei.com')>-1){if(h.indexOf('C120124301')>-1)track('download-skybound-appgallery','Skybound Crest AppGallery download');else track('download-exam-appgallery','Exam cheats AppGallery download')}
    else if(h.indexOf('itch.io/dicecity')>-1)track('download-dicecity','DiceCity download');
    else if(h.indexOf('docs.google.com/forms')>-1)track('feedback-click','Feedback form');
    else if(h.indexOf('tiktok.com')>-1)track('click-tiktok','TikTok');
    else if(h.indexOf('x.com/')>-1)track('click-x','X');
    else if(h.indexOf('youtube.com/')>-1)track('click-youtube','YouTube');
    else if(h.indexOf('mailto:')===0)track('suggestion-email','Suggestion email');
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
  /* ---- surprise: 10 quick taps on the duck make it rain ducks ---- */
  var tapN=0,tapT=0;
  function toast(msg){
    var t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=msg;
    document.body.appendChild(t);
    setTimeout(function(){if(t.parentNode)t.parentNode.removeChild(t)},3200);
  }
  function duckRain(){
    track('duck-rain','Duck rain');
    toast(TX[L].rain);
    quack();setTimeout(quack,260);setTimeout(quack,520);
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    var box=document.createElement('div');box.className='duckrain';box.setAttribute('aria-hidden','true');
    box.innerHTML='<svg class="defs" width="0" height="0"><symbol id="rdsym" viewBox="0 0 200 180"><defs><linearGradient id="rdb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe46e"/><stop offset="1" stop-color="#f6a800"/></linearGradient><linearGradient id="rdw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8b414"/><stop offset="1" stop-color="#e09100"/></linearGradient></defs><path d="M148 104 Q176 96 186 74 Q184 108 150 126 Z" fill="url(#rdw)"/><ellipse cx="100" cy="118" rx="64" ry="40" fill="url(#rdb)"/><circle cx="70" cy="64" r="36" fill="url(#rdb)"/><path d="M86 104 Q122 88 146 112 Q126 140 90 130 Z" fill="url(#rdw)"/><path d="M40 62 Q12 56 8 70 Q16 84 42 78 Z" fill="#ff8a1f"/><circle cx="60" cy="54" r="5.5" fill="#1b1533"/><circle cx="58.5" cy="52.2" r="1.8" fill="#fff"/></symbol></svg>';
    for(var k=0;k<44;k++){
      var w=document.createElement('div');
      w.innerHTML='<svg class="rd" viewBox="0 0 200 180"><use href="#rdsym"/></svg>';
      var e=w.firstChild,sz=28+Math.random()*34;
      e.style.left=(Math.random()*96)+'%';
      e.style.width=sz+'px';e.style.height=(sz*0.9)+'px';
      e.style.setProperty('--d',(2.4+Math.random()*2.2).toFixed(2)+'s');
      e.style.setProperty('--dl',(Math.random()*1.8).toFixed(2)+'s');
      e.style.setProperty('--r0',Math.round(-40+Math.random()*80)+'deg');
      e.style.setProperty('--r1',Math.round(-80+Math.random()*160)+'deg');
      box.appendChild(e);
    }
    document.body.appendChild(box);
    setTimeout(function(){if(box.parentNode)box.parentNode.removeChild(box)},7000);
  }
  if(duckBtn){
    duckBtn.addEventListener('click',function(){
      quack();bubbles();track('duck-quack','Duck quack');
      var now=Date.now();tapN=(now-tapT>2500)?1:tapN+1;tapT=now;
      if(tapN>=10){tapN=0;duckRain()}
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
  var dcube=$('dcube'),dwrap=$('dwrap'),rollBtn=$('rollBtn'),rollMsg=$('rollMsg'),lastRoll=0,rolling=false,curX=0,curY=0;
  /* rotation [x,y] that brings each face to the front */
  var ORIENT={1:[0,0],6:[0,180],3:[0,-90],4:[0,90],2:[-90,0],5:[90,0]};
  function setCube(x,y,anim){
    dcube.style.transition=anim?'transform 1.25s cubic-bezier(.15,.8,.25,1)':'none';
    dcube.style.transform='rotateX(-20deg) rotateY(25deg) rotateY('+y+'deg) rotateX('+x+'deg)';
  }
  /* hidden story messages for some dice faces (shown as written, in both languages) */
  var STORY={"1": "📁 CASE FILE: 017\n\nالحالة: غير مغلقة.\n\nالمشتبه بهم: غير معروفين.\n\nالحقيقة: مخفية.\n\nهناك شيء داخل NOVA لا يريد أحد أن يعرفه...", "2": "الطريق كان مظلم ولم اري سوا عجوزه تطلب المساعدة وثم #$@&#:$--$"};
  function renderRoll(){
    if(!rollMsg)return;
    rollMsg.classList.remove('story');
    if(!lastRoll){rollMsg.innerHTML='';return}
    var t=TX[L],head='<div class="hnum">'+lastRoll+'</div><div><span>'+t.rolled(lastRoll)+'</span>';
    if(STORY[lastRoll]){
      rollMsg.classList.add('story');
      rollMsg.innerHTML=head+'</div>';
      var p=document.createElement('p');p.dir='rtl';p.textContent=STORY[lastRoll];
      rollMsg.appendChild(p);
      return;
    }
    rollMsg.innerHTML=head+'<strong>'+t.soonMsg+'</strong>'+(t.soonSub?'<span class="sub">'+t.soonSub+'</span>':'')+'</div>';
  }
  function rattle(){
    try{
      var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
      actx=actx||new AC();if(actx.state==='suspended')actx.resume();
      var t0=actx.currentTime,len=Math.floor(actx.sampleRate*0.05);
      var buf=actx.createBuffer(1,len,actx.sampleRate),d=buf.getChannelData(0);
      for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
      [0,.09,.17,.30,.43,.60,.80,1.02].forEach(function(h){
        var s=actx.createBufferSource(),f=actx.createBiquadFilter(),g=actx.createGain();
        s.buffer=buf;f.type='bandpass';f.frequency.value=1800+Math.random()*2200;f.Q.value=2;
        g.gain.value=0.22*(1-h*0.5);
        s.connect(f);f.connect(g);g.connect(actx.destination);s.start(t0+h);
      });
    }catch(e){}
  }
  function sparks(){
    for(var k=0;k<12;k++){
      var e=document.createElement('i'),a=Math.random()*Math.PI*2,r=70+Math.random()*50;
      e.className='spark';
      e.style.setProperty('--dx',Math.round(Math.cos(a)*r)+'px');e.style.setProperty('--dy',Math.round(Math.sin(a)*r)+'px');
      e.addEventListener('animationend',function(){if(this.parentNode)this.parentNode.removeChild(this)});
      dwrap.appendChild(e);
    }
  }
  if(rollBtn&&dcube){
    var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCube(ORIENT[6][0],ORIENT[6][1],false);curX=ORIENT[6][0];curY=ORIENT[6][1];
    rollBtn.addEventListener('click',function(){
      if(rolling)return;rolling=true;rollBtn.disabled=true;
      track('dice-roll','Dice roll');
      rollMsg.innerHTML='';lastRoll=0;
      var n=1+Math.floor(Math.random()*6),o=ORIENT[n];
      var tx=o[0]+360*(Math.round(curX/360)+2+Math.floor(Math.random()*2));
      var ty=o[1]+360*(Math.round(curY/360)+2+Math.floor(Math.random()*3));
      curX=tx;curY=ty;
      if(reduce){setCube(tx,ty,false)}
      else{dwrap.classList.remove('rolling');void dwrap.offsetWidth;dwrap.classList.add('rolling');setCube(tx,ty,true);rattle()}
      setTimeout(function(){
        dwrap.classList.remove('rolling');lastRoll=n;rolling=false;rollBtn.disabled=false;
        renderRoll();if(!reduce)sparks();
      },reduce?150:1350);
    });
  }

  /* ---- install as an app + offline ---- */
  var deferredInstall=null,instBtns=document.querySelectorAll('.installBtn');
  var standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||window.navigator.standalone===true;
  function setInstall(show){Array.prototype.forEach.call(instBtns,function(b){b.hidden=!show})}
  /* the button is always offered, except inside the installed app itself */
  setInstall(!standalone);
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferredInstall=e});
  window.addEventListener('appinstalled',function(){deferredInstall=null;setInstall(false);track('app-installed','App installed')});
  var ihelp=$('ihelp');
  function platform(){
    var u=navigator.userAgent||'';
    if(/FBAN|FBAV|Instagram|TikTok|musical_ly|Bytedance|Snapchat|Twitter|Line\/|; wv\)/i.test(u))return 'inapp';
    if(/iphone|ipad|ipod/i.test(u)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))return 'ios';
    if(/SamsungBrowser/i.test(u))return 'samsung';
    if(/android/i.test(u))return /firefox/i.test(u)?'firefox':'android';
    return 'desktop';
  }
  function openHelp(){
    var t=TX[L].ih,p=platform();
    $('ihTitle').textContent=t.title;
    $('ihSteps').innerHTML=t[p].map(function(x){return '<li>'+x+'</li>'}).join('');
    $('ihClose').textContent=t.close;
    var cp=$('ihCopy');cp.textContent=t.copy;cp.hidden=(p!=='inapp');
    ihelp.hidden=false;
    track('install-help','Install help '+p);
  }
  function closeHelp(){ihelp.hidden=true}
  if(ihelp){
    ihelp.addEventListener('click',function(e){if(e.target===ihelp)closeHelp()});
    $('ihClose').onclick=closeHelp;
    $('ihCopy').onclick=function(){
      var b=this,t=TX[L].ih;
      function done(){b.textContent=t.copied;setTimeout(function(){b.textContent=t.copy},1800)}
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(location.href).then(done,function(){})}
    };
    document.addEventListener('keydown',function(e){if(e.key==='Escape')closeHelp()});
  }
  Array.prototype.forEach.call(instBtns,function(b){
    b.addEventListener('click',function(){
      setMenu(false);
      if(deferredInstall){
        track('install-click','Install click');
        deferredInstall.prompt();
        deferredInstall.userChoice.then(function(){deferredInstall=null},function(){});
      }else{openHelp()}
    });
  });
  if('serviceWorker' in navigator){
    window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
  }

  /* ---- suggestions page: open the email app with the message ready ---- */
  var mailBtn=$('mailBtn'),copyMail=$('copyMail');
  function mailHref(){
    var m=TX[L].mail;
    return 'mailto:talasimiastudio20112@gmail.com?subject='+encodeURIComponent(m.subject)+'&body='+encodeURIComponent(m.body);
  }
  if(copyMail){
    copyMail.addEventListener('click',function(){
      var b=this,old=b.innerHTML,addr='talasimiastudio20112@gmail.com';
      function done(){b.textContent=TX[L].mail.copied;setTimeout(function(){b.innerHTML=old},1800)}
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(addr).then(done,function(){})}
    });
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
    if(mailBtn)mailBtn.href=mailHref();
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
