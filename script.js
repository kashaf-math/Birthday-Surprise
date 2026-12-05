const screens=[...document.querySelectorAll('.screen')];let current=0;const progress=document.getElementById('progressBar');
function showScreen(id){screens.forEach((s,i)=>{s.classList.toggle('active',s.id===id);if(s.id===id)current=i});showerEmojis();progress.style.width=((current+1)/screens.length*100)+'%';window.scrollTo({top:0,behavior:'smooth'});const guide=document.getElementById('shinchanMessage');const shinchan=document.getElementById('shinchanGif');const lines={welcome:'Hi Sania! Follow me! ✨',gift:'I brought you a gift, Sano! 🎁',birthday:'Yay! Birthday time! 🎂','song-note':'A song just for you! ☃️',nicknames:'I found your secret nicknames! 😜',letter:'Psst… a letter from your bestie! 💌',finale:'Mission complete! Happy Birthday! 🎉'};const gifs={welcome:'m9YZVin3cgIlPQzE2A',gift:'icIr8rk03xQI6NS67S',birthday:'MBaRIkFJiJ1yF5ZUy8', 'song-note':'JtB5jDRTlJU79i2pCx',nicknames:'MBfnmipP1NfTSKr2IE',letter:'SYEYjCCkcJSgjo6Svv',finale:'WUJ68e3mt8CS9LdZvQ'};if(guide)guide.textContent=lines[id]||'Shinchan is guiding the surprise!';if(shinchan&&gifs[id])shinchan.src='https://giphy.com/embed/'+gifs[id];if(id==='finale')celebrate()}
document.querySelectorAll('[data-next]').forEach(btn=>btn.addEventListener('click',()=>showScreen(btn.dataset.next)));
const startButton=document.getElementById('startSurprise');
const birthdaySong=document.getElementById('birthdaySong');
startButton.addEventListener('click',async()=>{showScreen('gift');if(birthdaySong){birthdaySong.currentTime=0;try{await birthdaySong.play();toast('Snowman is playing for Sania ♡')}catch(error){toast('Tap the page once to start the music ♡')}}});
const gift=document.getElementById('giftBox');gift.addEventListener('click',()=>{if(gift.classList.contains('open'))return;gift.classList.add('open');showerEmojis();document.getElementById('giftHint').textContent='SURPRISE UNLOCKED! 💖';burst(gift.getBoundingClientRect());document.getElementById('giftContinue').classList.remove('hidden');toast('Shinchan: Mission successful! 😎')});
function toast(message){const t=document.getElementById('toast');t.textContent=message;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2400)}
function burst(rect){for(let i=0;i<28;i++){const p=document.createElement('span');p.textContent=['♡','✦','✧','💗'][Math.floor(Math.random()*4)];p.style.cssText='position:fixed;left:'+((rect?.left||innerWidth/2)+(Math.random()-.5)*120)+'px;top:'+((rect?.top||innerHeight/2)+30)+'px;color:#e78eb3;font-size:'+(12+Math.random()*20)+'px;z-index:60;pointer-events:none;transition:all 1.2s ease-out';document.body.append(p);requestAnimationFrame(()=>{p.style.transform='translate('+(Math.random()-.5)*240+'px,'+(-80-Math.random()*190)+'px) rotate(180deg)';p.style.opacity='0'});setTimeout(()=>p.remove(),1300)}}
function showerEmojis(){
  const symbols=['💗','💕','💖','💘','🎀','🦋','✨','🌸','♡','💞','🌷','⭐'];
  const layer=document.createElement('div');
  layer.className='emoji-shower-layer';
  layer.style.cssText='position:fixed;inset:0;z-index:99999;overflow:hidden;pointer-events:none;';
  document.body.appendChild(layer);
  for(let i=0;i<42;i++){
    const p=document.createElement('span');
    const delay=Math.random()*0.9;
    p.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    p.style.cssText='position:absolute;left:'+Math.random()*100+'%;top:-45px;display:block;font-size:'+(18+Math.random()*18)+'px;opacity:'+(0.75+Math.random()*0.25)+';will-change:transform;animation:emojiRain '+(3.2+Math.random()*2.2)+'s linear '+delay+'s forwards;';
    layer.appendChild(p);
  }
  setTimeout(()=>layer.remove(),7200);
}
function celebrate(){for(let i=0;i<65;i++){const p=document.createElement('span');p.textContent=['♡','✦','✧','🎉','💖'][Math.floor(Math.random()*5)];p.style.cssText='position:fixed;left:'+Math.random()*100+'vw;top:-25px;z-index:40;pointer-events:none;font-size:'+(12+Math.random()*18)+'px;animation:fall '+(2+Math.random()*3)+'s linear forwards';document.body.append(p);setTimeout(()=>p.remove(),5200)}}
const style=document.createElement('style');style.textContent='@keyframes fall{to{transform:translateY(110vh) rotate(540deg);opacity:.1}} @keyframes emojiRain{0%{transform:translate3d(0,0,0) rotate(0deg);opacity:0}10%{opacity:1}100%{transform:translate3d(0,115vh,0) rotate(540deg);opacity:0}}';document.head.append(style);
document.getElementById('replay').addEventListener('click',()=>{gift.classList.remove('open');document.getElementById('giftHint').textContent='TAP TO UNWRAP 🎀';document.getElementById('giftContinue').classList.add('hidden');showScreen('welcome')});
const sparkleLayer=document.querySelector('.sparkle-layer');for(let i=0;i<24;i++){const s=document.createElement('span');s.className='sparkle';s.textContent=i%3===0?'♡':'✦';s.style.left=Math.random()*100+'vw';s.style.top=Math.random()*100+'vh';s.style.fontSize=(9+Math.random()*12)+'px';s.style.animationDelay=Math.random()*3+'s';sparkleLayer.append(s)}

// Add a little emoji shower as soon as the website first opens.
showerEmojis();
