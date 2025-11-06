/* Birthday page interactivity: balloons, confetti, typing, music, password flow */
const bgAudio = document.getElementById('bg-audio');
const popSound = document.getElementById('pop-sound');
const openBtn = document.getElementById('openBossu');
const pwScreen = document.getElementById('password-screen');
const mainScreen = document.getElementById('main-screen');
const pwInput = document.getElementById('pw');
const pwSubmit = document.getElementById('pw-submit');
const pwMsg = document.getElementById('pw-msg');
const pwBack = document.getElementById('pw-back');
const intro = document.getElementById('letter-intro');
const openLetterBtn = document.getElementById('open-letter');
const letterPage = document.getElementById('letter-page');
const typedText = document.getElementById('typed-text');
const confettiCanvas = document.getElementById('confetti');
const balloonLayer = document.getElementById('balloon-layer');

confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;
const ctx = confettiCanvas.getContext('2d');

/* autoplay with fallback */
function tryPlayAudio(){
  if(!bgAudio) return;
  bgAudio.volume = 0.85;
  const p = bgAudio.play();
  if(p !== undefined){
    p.catch(()=>{ showTapOverlay(); });
  }
}

function showTapOverlay(){
  if(document.getElementById('tapOverlay')) return;
  const overlay = document.createElement('div');
  overlay.id='tapOverlay';
  overlay.style.position='fixed';
  overlay.style.left='0';overlay.style.top='0';overlay.style.right='0';overlay.style.bottom='0';
  overlay.style.display='flex';overlay.style.alignItems='center';overlay.style.justifyContent='center';
  overlay.style.zIndex='60';
  overlay.innerHTML = '<button id="tapPlay" class="btn">Tap to play the birthday song 🎶</button>';
  document.body.appendChild(overlay);
  document.getElementById('tapPlay').addEventListener('click', ()=>{ bgAudio.play(); overlay.remove(); });
}

/* balloons */
function createBalloon(x, delay){
  const b = document.createElement('div');
  b.className = 'balloon';
  b.style.left = x + 'px';
  b.style.bottom = '-200px';
  b.style.animation = `floatUp ${10 + Math.random()*8}s linear ${delay}s infinite`;
  b.style.zIndex = 31;
  balloonLayer.appendChild(b);
  setTimeout(()=>{ b.remove(); }, (10+Math.random()*8 + delay)*1000 + 2000);
}

function startBalloons(){
  // spawn multiple balloons
  for(let i=0;i<12;i++){
    const x = Math.random()*window.innerWidth;
    createBalloon(x, Math.random()*3);
  }
}

/* confetti */
let pieces = [];
function launchConfetti(num){
  pieces = [];
  for(let i=0;i<num;i++){
    pieces.push({
      x: Math.random()*confettiCanvas.width,
      y: Math.random()*-confettiCanvas.height,
      w: 6 + Math.random()*8,
      h: 10 + Math.random()*12,
      r: Math.random()*360,
      color: ['#ffd700','#ff69b4','#8ef0ff','#fff','#ff7f7f'][Math.floor(Math.random()*5)],
      speed: 1 + Math.random()*4
    });
  }
  requestAnimationFrame(step);
}

function step(){
  ctx.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);
  for(let p of pieces){
    p.y += p.speed;
    p.x += Math.sin(p.y/15) * 1.3;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.r * Math.PI/180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
    ctx.restore();
    if(p.y > confettiCanvas.height + 20){
      p.y = -20 - Math.random()*200;
      p.x = Math.random()*confettiCanvas.width;
    }
  }
  requestAnimationFrame(step);
}

/* show photos with fade-in */
window.addEventListener('load', ()=>{
  tryPlayAudio();
  setTimeout(()=>{
    document.querySelectorAll('.photo').forEach((el, i)=>{
      setTimeout(()=> el.classList.add('show'), 300 + i*350);
    });
    // celebration start
    setTimeout(()=>{
      popSound.play().catch(()=>{});
      startBalloons();
      launchConfetti(160);
    }, 700);
  }, 200);
});

/* click to retrigger celebration */
document.body.addEventListener('click', ()=>{
  startBalloons();
  launchConfetti(100);
  try{ popSound.play().catch(()=>{}); }catch(e){}
});

/* button handlers */
openBtn.addEventListener('click', ()=>{
  mainScreen.classList.add('hidden');
  pwScreen.classList.remove('hidden');
});

pwBack.addEventListener('click', ()=>{
  pwScreen.classList.add('hidden');
  mainScreen.classList.remove('hidden');
});

pwSubmit.addEventListener('click', checkPw);
pwInput.addEventListener('keydown', (e)=>{ if(e.key==='Enter') checkPw(); });

function checkPw(){
  const val = pwInput.value.trim();
  if(val === '7'){
    pwMsg.textContent='';
    pwScreen.classList.add('hidden');
    intro.classList.remove('hidden');
  } else {
    pwMsg.textContent = "Sin ji Its wrong try again 😱";
    pwInput.value='';
    pwInput.focus();
    pwInput.animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:300});
  }
}

/* intro to letter */
openLetterBtn.addEventListener('click', ()=>{
  intro.classList.add('hidden');
  letterPage.classList.remove('hidden');
  setTimeout(startTyping, 400);
});

/* typing effect - slow and emotional */
const fullMessage = `Hiiiiiii Hello Birth day Girl sin ji thanks for giving time to read this letter actually nim atra helodh thumba...... ettu but chikdage eltini madam........😅 first of all thanks for everything sin ji E year obru special person friend agi nan life al entry kotruu adu yaru andre Vaaraaaamahaaaalakshmiiiii...aliyas yaaattitude......girl sinchana ji.....😁ufff day 1
neev surekha jagdli kutidri alli nan nimna first nodidu and nan first nodide nim nose ring💍 sakath suit aythu nimge nang alli niv best impression kotri nange🫣 next avathe nan pakka ne kuthidri uttake alli nim voice kelidu avath neev nan atra banana share madidri nang ina nenp edde gothaa😂 then friendship start agi continue aythu cricket adak Mall ge hodaga nan nim pics tegde avat nam number exchange aythu and avath neev pizza tinak nang call madidri avath first time nim jotte call al matadde🥹 nimge nan first gift antha kotidu ice cream ade avat jagla aythala adu so avath frist time bejar nodde nim face alli nang bejar aythu naninda eg aythala antha😔 soo edde.... tara hogta ettu nam frindship but strong agid yalli gotha ade nam sumnahalli so avath sumne shooting nodtide avath yaru sumnahalli bridge antha andru so neeve flash adre hey sinchana avr hogo route eda na antha so next day inda nam bike journey start then rest is historyyyy nan travell time nella happy madidire dina bore ag hogtide but neev bandaglinda yeno happy nim jotte hogoke so adke neev este late madidru nan wait madtide because athara vibes kodtidri ☺️ then nim story yella kelidhmel gothaitu you are diff person not like as i thought antha judge madide nimge attitude and aram life erbodu anta but yella ulta aythu then nim story inda respect jasthi aythu nim mele and yest kasta padtidare sin ji antha 🥹 amel gothaithu neevu kat akiro Bird antha arak thumba ista but manel arak bidtila antha i hope nimge bega freedom sigli antha sin ji..so that real sinchana ache bartale then neev saree li matra mast kanstira riii madam nimge gothila ok na nim smile nang ista so adke yavaglu nim jotte math gintha joke he madak try madtide nim smile keloke 🥹 sin jiiii soooo aste sin ji innu thumba....ne ede heloke inna but yella nan mans nalle erli sadyake but feel agtide sin ji  niv inmel sigala antha nimg gotha bike al obne hogake agtila evaga neev edre yeno kushi so adke bike na slow ag odstide daily nim jotte mathadoke but i hope future alli onde office sigli antha. Neev success adre sin ji first happy person nanne... i always there for you sin ji no matter what🥹 nimge yene problem adru small or big yaru help madtila andaga nanna nenpskoli sin ji ok na nim kans yella nens agli nan kade inda nam raghavendra swami ge heltini dont worry 😇 yavagadru call madtiri free edaga maribedi ok na inmel e bossu erala sanje wait madoke chocholate kodoke nimna care madoke nimna regsake inmel husharag hogi sin ji jasthi work madbedi take care health nodkoli madam and mainly yen dappa ella neevu ok na inge eri chanag edira evaga ok na hog barla sin ji.... neev nan memories al yavaglu ertira a memories saku sin ji nange take careeeee type madtidrene kan nal neer bartide sin ji yake antha gothila its ok once again "happy Bornday sin ji❤️❤️❤️❤️byeeee take careeeee🥲🥲.

hey and inondhu miss sin ji nim birthday gift na speacial ag madidini sinji i hope you will like because ur speacial sin ji soo hope you'll like my efforts and edu inde madila munde madala shop nal sigala nimg bitre bere yarg kansala ? yeng adu? wait madi gothagutte  and e digital letter yake andre ardogala normal paper tara and internet ero vergu e letter permanent ag erutte yavaglu safe and yargu sigala nimg bitre so adkee e plan ok na😉 byee sin ji keep missing smiling sin jiiiii🥹ok byeeeeeee and all the bestttttttttttt.

From your caring
Bossuuu😊`;

function startTyping(){
  typedText.textContent='';
  let i=0;
  const speed = 70; // ms per char - slower as requested
  function step(){
    if(i < fullMessage.length){
      typedText.textContent += fullMessage[i];
      i++;
      typedText.parentElement.scrollTop = typedText.parentElement.scrollHeight;
      setTimeout(step, speed);
    } else {
      // show final photos after short pause
      setTimeout(()=>{
        document.getElementById('final-photos').classList.remove('hidden');
      }, 700);
    }
  }
  step();
}

/* responsive canvas resize */
window.addEventListener('resize', ()=>{
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
});

