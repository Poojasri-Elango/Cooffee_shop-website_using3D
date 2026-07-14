const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const cup=$('#introCup'),intro=$('#intro'),site=$('#site'),progress=$('.pour-progress'),note=$('#holdNote');let introTimer,elapsed=0;
function chocolateBurst(){for(let i=0;i<34;i++){let dot=document.createElement('i'),a=Math.random()*Math.PI*2,d=70+Math.random()*270;dot.style.setProperty('--x',Math.cos(a)*d+'px');dot.style.setProperty('--y',Math.sin(a)*d+'px');$('#explosion').append(dot);setTimeout(()=>dot.remove(),800)}intro.classList.add('done');site.classList.add('show');site.setAttribute('aria-hidden','false')}
function introStart(){let start=Date.now();introTimer=setInterval(()=>{elapsed=Math.min(100,(Date.now()-start)/12);progress.style.height=elapsed+'%';note.textContent=elapsed<90?'melting the chocolate...':'almost there...';if(elapsed===100){clearInterval(introTimer);chocolateBurst()}},16)}function introStop(){clearInterval(introTimer);if(elapsed<100){progress.style.height='0';note.textContent='press & hold for a chocolate surprise'}}
['mousedown','touchstart'].forEach(e=>cup.addEventListener(e,introStart));['mouseup','mouseleave','touchend','touchcancel'].forEach(e=>cup.addEventListener(e,introStop));
let selected=100,fill=0,fillTimer;const surface=$('#surface'),stream=$('#stream'),pour=$('#pourButton'),order=$('#orderBtn');
function updateFill(){let p=Math.round(fill);surface.style.height=p+'%';$('#fillPercent').textContent=p+'%';if(p>=100){order.disabled=false;stream.classList.remove('pouring');clearInterval(fillTimer)}}
function resetCup(){fill=0;updateFill();order.disabled=true}
function chooseSize(btn){$$('.size').forEach(x=>x.classList.remove('active'));btn.classList.add('active');selected=+btn.dataset.ml;$('#selectedMl').textContent=selected;$('#orderSize').textContent=selected+'ml';resetCup()}$$('.size').forEach(b=>b.addEventListener('click',()=>chooseSize(b)));
$$('.drink').forEach(b=>b.addEventListener('click',()=>{ $$('.drink').forEach(x=>x.classList.remove('active'));b.classList.add('active');$('#drinkName').innerHTML=b.dataset.name.replace(' ','<br>');$('#drinkDesc').textContent=b.dataset.desc;$('#drinkPrice').textContent=b.dataset.price;$('.cup-wrap p').innerHTML='<span id="selectedMl">'+selected+'</span>ml · '+b.dataset.name.toLowerCase();surface.style.background='linear-gradient('+b.dataset.tone+',#24100b)';stream.style.background='linear-gradient(90deg,#2d120b,'+b.dataset.tone+',#251009)';resetCup()}));
function pourStart(e){e.preventDefault();if(fill>=100)return;stream.classList.add('pouring');fillTimer=setInterval(()=>{fill=Math.min(100,fill+.65);updateFill()},30)}function pourStop(){stream.classList.remove('pouring');clearInterval(fillTimer)}['mousedown','touchstart'].forEach(e=>pour.addEventListener(e,pourStart));['mouseup','mouseleave','touchend','touchcancel'].forEach(e=>pour.addEventListener(e,pourStop));
order.addEventListener('click',()=>{let count=$('#bagCount');count.textContent=+count.textContent+1;let drinkName=$('.drink.active')?$('.drink.active').dataset.name:'coffee';$('#toastTitle').textContent='감사합니다';$('#toastNote').textContent='Thank you — your '+drinkName+' is on its way, hero!';document.body.classList.add('happy');$('#toast').classList.add('show');let vid=$('#toastVideo');if(vid){vid.currentTime=0;vid.muted=false;vid.play().catch(()=>{vid.muted=true;vid.play()})}setTimeout(()=>{$('#toast').classList.remove('show');if(vid){vid.pause();vid.currentTime=0}},4600);setTimeout(()=>document.body.classList.remove('happy'),4600)});$$('.theme-dot').forEach(b=>b.addEventListener('click',()=>{document.body.className=b.dataset.theme}));

/* ---- Review chatbot ---- */
const reviewToggle=$('#reviewToggle'),reviewPanel=$('#reviewPanel'),reviewClose=$('#reviewClose'),reviewForm=$('#reviewForm'),reviewInput=$('#reviewInput'),reviewMessages=$('#reviewMessages');
function openReview(){reviewPanel.classList.add('open');reviewPanel.setAttribute('aria-hidden','false');reviewInput.focus()}
function closeReview(){reviewPanel.classList.remove('open');reviewPanel.setAttribute('aria-hidden','true')}
reviewToggle.addEventListener('click',()=>{reviewPanel.classList.contains('open')?closeReview():openReview()});
reviewClose.addEventListener('click',closeReview);
function addReviewMsg(text,who){let d=document.createElement('div');d.className='review-msg '+who;d.textContent=text;reviewMessages.append(d);reviewMessages.scrollTop=reviewMessages.scrollHeight}
const POSITIVE_WORDS=['good','great','amazing','awesome','love','loved','delicious','excellent','tasty','best','wonderful','perfect','fantastic','nice','happy','yummy','fresh','smooth','friendly','fast'];
const NEGATIVE_WORDS=['bad','terrible','awful','worst','hate','hated','cold','slow','late','rude','disgusting','burnt','bitter','stale','poor','disappointed','disappointing','wrong','spilled','expensive','horrible'];
function reviewSentiment(text){let t=text.toLowerCase();let score=0;POSITIVE_WORDS.forEach(w=>{if(t.includes(w))score++});NEGATIVE_WORDS.forEach(w=>{if(t.includes(w))score--});return score}
reviewForm.addEventListener('submit',e=>{
  e.preventDefault();
  let text=reviewInput.value.trim();
  if(!text)return;
  addReviewMsg(text,'user');
  reviewInput.value='';
  setTimeout(()=>{
    let score=reviewSentiment(text);
    let reply;
    if(score>0){reply="Thank you so much for the kind words! 🎉 It really made our coffeeman's day — see you for your next cup!"}
    else if(score<0){reply="I'm so sorry to hear that. 💔 That's not the Poojbucks experience we want for you — we'll do better next time, I promise."}
    else{reply="Thanks for sharing! Tell me a bit more — was your coffee good, or is there something we should fix?"}
    addReviewMsg(reply,'bot');
  },500);
});
