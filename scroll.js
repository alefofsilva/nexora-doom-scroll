const get = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const narrow = matchMedia('(max-aspect-ratio:1/1)');
const hero = get('.hero');
const city = get('.city');
const gallery = get('.gallery');
const portrait = get('.portrait');
const plates = all('.plate');
const slots = all('.slots i');
const links = all('nav a');
const slides = all('.slides img');
const choices = all('.choices button');
const labels = [
  ['Acero','Bajo la capucha, el metal oculta las cicatrices de Víctor.'],
  ['Coraza','Dos broches y una cadena sujetan el manto sobre las placas de la armadura.'],
  ['Legión','Doom abre los brazos ante su ejército de acero. La capa cae hasta el suelo.']
];
const origins=[[0,-64,-4],[-63,-19,-21],[63,-19,21],[-59,21,-25],[59,21,25],[0,32,-8],[0,57,4]];
const mirror=points=>points.map(([x,y])=>[1320-x,y]);
const forehead=[[253,195],[322,122],[421,59],[561,26],[660,18],[759,26],[899,59],[998,122],[1067,195],[747,268],[714,390],[727,445],[593,445],[606,390],[573,268]];
const brow=[[250,188],[580,262],[618,385],[601,437],[464,398],[205,303]];
const cheek=[[207,295],[260,321],[273,412],[302,465],[358,503],[406,508],[541,495],[586,419],[611,435],[532,708],[659,810],[668,897],[476,897],[447,1021],[344,1003],[246,833],[185,632],[161,457]];
const nose=[[594,429],[726,429],[797,714],[780,752],[683,833],[637,833],[540,752],[523,714]];
const chin=[[318,933],[449,976],[468,877],[659,882],[852,877],[871,976],[1002,933],[946,1037],[879,1080],[786,1206],[534,1206],[441,1080],[374,1037]];
const outlines=[forehead,brow,mirror(brow),cheek,mirror(cheek),nose,chin];
plates.forEach((el,i)=>el.style.clipPath='polygon('+outlines[i].map(([x,y])=>x/13.2+'% '+y/12.8+'%').join(',')+')');
const gaze=get('.gaze'), seal=get('.seal'), shadow=get('.shade'), hand=get('.retract');
const cinema=get('.cinema'), cinemaStage=cinema.firstElementChild;
const film=get('#film'), filmCtx=film.getContext('2d',{alpha:false});
const filmLine=get('.film-line div'), lastFrame=416;
const sheets=new Map(), fetching=new Map();
let filmTarget=1, previousFrame=-1;
const sourceUrl=idx=>'film/'+String(idx).padStart(2,'0')+'.webp';
function requestSheet(idx){
  if(idx<0 || idx>34 || fetching.has(idx))return;
  const sheet=new Image();
  sheet.decoding='async';
  fetching.set(idx,sheet);
  sheet.onload=()=>{
    sheets.set(idx,sheet);
    if(Math.abs(Math.floor(filmTarget/12)-idx)<=1 || previousFrame<0) paintFilm(filmTarget,true);
  };
  sheet.onerror=()=>{fetching.delete(idx)};
  sheet.src=sourceUrl(idx);
}
function frameFrom(idx,opacity){
  const sheet=sheets.get(Math.floor(idx/12));
  if(!sheet)return false;
  const cell=idx%12;
  filmCtx.globalAlpha=opacity;
  filmCtx.drawImage(sheet,(cell%4)*636,Math.floor(cell/4)*404,636,404,0,0,636,404);
  return true;
}
function paintFilm(pos,force=false){
  if(!force && pos===previousFrame)return;
  filmTarget=pos;
  const a=Math.floor(pos), index=Math.floor(a/12);
  const direction=pos>=previousFrame?1:-1;
  for(const k of [0,1,-1,2,3,4])requestSheet(index+k*direction);
  if(!frameFrom(a,1))return;
  const mix=pos-a;
  if(mix>.001 && a<lastFrame)frameFrom(a+1,mix);
  previousFrame=pos;
  filmLine.style.transform='scaleX('+pos/lastFrame+')';
}
requestSheet(0);
if(!reduced.matches && !navigator.connection?.saveData){
  let next=1;
  const prime=()=>{
    if(next>34)return;
    requestSheet(next++);
    setTimeout(prime,170);
  };
  window.addEventListener('load',prime,{once:true});
}

const clamp = n => Math.min(1,Math.max(0,n));
function smooth(n){
  const x = clamp(n);
  return x*x*(3-2*x);
}
const title=get('.title');
const steel=get('.steel');
const caption=get('.caption');
const archive=get('.archive');
const galleryStage=gallery.firstElementChild;
const cityStage=city.firstElementChild;
const land=get('.land');
const ruler=get('.ruler');
const kingdom=get('.kingdom-title');
const track=get('#track');
const storm=get('.storm');
const hint=get('.hint');
const assembly=get('.assembly');
const header=get('header');
let layout;
let active = -1;
let chapter = -2;

function measure(){
  const height=hero.firstElementChild.offsetHeight;
  layout={
    height,
    width:document.documentElement.clientWidth,
    filmY:cinema.offsetTop, filmLength:cinema.offsetHeight-1.9*cinemaStage.offsetHeight, cityY:city.offsetTop,
    galleryY:gallery.offsetTop,
    distance:gallery.offsetHeight-galleryStage.offsetHeight,
    archiveY:archive.offsetTop,
    end:Math.max(1,document.documentElement.scrollHeight-innerHeight)
  };
}

function assemble(t){
  const approach = reduced.matches ? Number(t>.15) : smooth(t/.275);
  const finish = smooth((t-.87)/.13);
  const dx = narrow.matches ? 0 : -layout.width*.21*approach;
  const dy = layout.height*(narrow.matches?.093:-.002)*approach;
  const zoom = (narrow.matches?.33:.24)*approach+.09*smooth(t)+.056*finish;
  portrait.style.transform = `translate3d(${dx}px,${dy}px,0) translate(-50%,-32%) scale(${1+zoom})`;
  title.style.opacity=1-smooth(t/.21);
  title.style.translate=-6*approach+'vw';
  hint.style.opacity=1-smooth(t/.12);
  hint.style.visibility=t>.14?'hidden':'visible';
  hand.style.opacity=smooth((t-.03)/.19);
  shadow.style.opacity=smooth((t-.105)/.23);
  assembly.style.opacity=smooth((t-.14)/.09)*(1-finish);
  gaze.style.opacity=smooth((t-.42)/.12);
  seal.style.opacity=smooth((t-.867)/.04);
  steel.style.setProperty('--shine',(100-100*smooth((t-.883)/.117))+'%');
  plates.forEach((plate,i)=>{
    const step=clamp((t-.168-i*.096)/.141);
    const travel=reduced.matches ? 0 : 1-smooth(step);
    const [x,y,angle]=origins[i];
    plate.style.opacity=reduced.matches ? Math.round(step) : smooth(step*2.6);
    plate.style.transform=`translate3d(${x*travel}%,${y*travel}%,${travel*138}px) rotateY(${angle*travel}deg) rotateX(${travel*y*.4}deg) rotate(${angle*.42*travel}deg)`;
    slots[i].classList.toggle('set',step>=.975);
  });
}


function showGallery(progress){
  const first=smooth((progress-.19)/.22);
  const second=smooth((progress-.54)/.22);
  const index=second>=.5 ? 2 : Number(first>=.5);
  if(active!==index){
    active=index;
    caption.querySelector('h2').textContent=labels[index][0];
    caption.querySelector('p').textContent=labels[index][1];
    choices.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    slides.forEach((slide,i)=>slide.setAttribute('aria-hidden',String(i!==index)));
  }

  // Each detail moves continuously through the focal point as the next one arrives.
  const opacity=[1-first,first-second,second];
  const offsets=[-first,1-first-second,1-second];
  slides.forEach((slide,i)=>{
    slide.style.opacity=opacity[i];
    const pan=reduced.matches ? 0 : offsets[i]*8;
    const local=clamp((progress-i*.35+.06)/.42);
    const zoom=reduced.matches ? 1 : 1.075-.075*smooth(local);
    slide.style.transform=`translate3d(${pan}%,0,0) scale(${zoom})`;
  });
  const focus=opacity[index];
  caption.style.opacity=smooth((focus-.5)*2);
  caption.style.transform=`translateY(${offsets[index]*38}px)`;
}

choices.forEach((button,i)=>button.addEventListener('click',()=>{
  const target=[.09,.475,.89][i];
  if(reduced.matches) showGallery(target);
  else window.scrollTo({top:layout.galleryY + layout.distance*target,behavior:'smooth'});
}));

// Offset an incoming sticky scene to cover its predecessor during the dissolve.
function reveal(stage, start, y, length){
  const top=Math.max(0,start-y);
  const opacity=reduced.matches ? 1 : smooth(1-top/length);
  stage.style.transform=reduced.matches ? 'none' : `translate3d(0,${-Math.min(top,length)}px,0)`;
  stage.style.opacity=opacity;
  stage.style.visibility=opacity===0?'hidden':'visible';
  stage.style.pointerEvents=opacity>.95?'auto':'none';
  return opacity;
}

function renderAt(y){
  const {height,cityY,galleryY,distance,archiveY,end}=layout;
  const {filmY,filmLength}=layout;
  const progress=clamp(y/(height*2.71));
  if(y<filmY+height){
    assemble(progress);
    storm.style.opacity=.75-.65*smooth((progress-.76)/.24);
  }
  const filmVisible=reveal(cinemaStage,filmY,y,height*.86);
  if(filmVisible && y<cityY+height)paintFilm(reduced.matches?89:Math.max(1,lastFrame*clamp((y-filmY)/Math.max(1,filmLength))));
  const fade=reveal(cityStage,cityY,y,height*.91);
  const travel = reduced.matches ? .6 : .16*fade+.84*clamp((y-cityY)/height);
  land.style.transform='scale('+(1.1-.1*travel)+')';
  ruler.style.transform=`translate(-50%,${-55-8*travel}%) scale(${.82+.18*travel})`;
  kingdom.style.transform='translateY('+((1-travel)*8)+'vh)';
  reveal(galleryStage,galleryY,y,height);
  if(!reduced.matches || active<0) showGallery(clamp((y-galleryY)/Math.max(1,distance)));
  const nextChapter=[height*.36,filmY-height*.43,cityY-height*.45,galleryY-height*.48,archiveY-height*.48].findLastIndex(start=>y>=start);
  if(chapter!==nextChapter){
    chapter=nextChapter;
    links.forEach((a,i)=>{
      if(i===chapter) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
    header.classList.toggle('solid',chapter===4);
  }
  track.style.transform='scaleX('+clamp(y/end)+')';
}

let visualY=scrollY;
let previousTime=0;
let pending=0;
function animateScroll(time){
  const dt=Math.min(64,previousTime ? time-previousTime : 16);
  previousTime=time;
  const gap=scrollY-visualY;
  if(reduced.matches || Math.abs(gap)<.3 || Math.abs(gap)>layout.height){
    visualY=scrollY;
  }else{
    visualY+=gap*(1-Math.exp(-dt/66));
  }
  renderAt(visualY);
  pending=visualY!==scrollY ? requestAnimationFrame(animateScroll) : 0;
}
function schedule(){
  if(!pending) pending=requestAnimationFrame(animateScroll);
}
function refresh(){
  measure();
  visualY=scrollY;
  renderAt(visualY);
}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',refresh);
addEventListener('pageshow',refresh);
reduced.addEventListener('change',refresh);
document.fonts.ready.then(refresh);
refresh();

const canvas = get('.hero canvas');
const ctx = canvas.getContext('2d');
const motes = Array.from({length:58},()=>({
  x:Math.random(), y:Math.random(), speed:.01+Math.random()*.025, radius:.4+Math.random()*1.3
}));
let animation, lastDraw=0;
function draw(time){
  animation=requestAnimationFrame(draw);
  if(time-lastDraw<15) return;
  lastDraw=time;
  if(canvas.width!==canvas.clientWidth || canvas.height!==canvas.clientHeight){
    canvas.width=canvas.clientWidth;
    canvas.height=canvas.clientHeight;
  }
  ctx.clearRect(0,0,canvas.width,canvas.height);
  for(const mote of motes){
    const x=mote.x*canvas.width+Math.sin(time*.00045+mote.y*20)*24;
    const y=(1-((mote.y+time*.001*mote.speed)%1))*canvas.height;
    if(Math.abs(x/canvas.width-.6)<.18 && y<canvas.height*.68) continue;
    ctx.globalAlpha=.35+.32*Math.cos(time*.002+mote.x*40);
    ctx.fillStyle='#bafa9b';
    ctx.beginPath();
    ctx.arc(x,y,mote.radius,0,Math.PI*2);
    ctx.fill();
  }
}
function animateDust(){
  cancelAnimationFrame(animation);
  if(!reduced.matches && canvas.getBoundingClientRect().bottom>0) animation=requestAnimationFrame(draw);
}
new IntersectionObserver(animateDust).observe(canvas);
reduced.addEventListener('change',animateDust);

const sound=get('#audio');
let audio;
sound.addEventListener('click',async()=>{
  if(!audio){
    audio=new AudioContext();
    const gain=audio.createGain();
    gain.gain.value=.042;
    gain.connect(audio.destination);
    for(const hz of [55,82.4,110,110.42,164.81]){
      const tone=audio.createOscillator();
      tone.frequency.value=hz;
      tone.connect(gain);
      tone.start();
    }
  }
  const enabled=sound.getAttribute('aria-pressed')!=='true';
  if(enabled) await audio.resume();
  else await audio.suspend();
  sound.setAttribute('aria-pressed',String(enabled));
  sound.setAttribute('aria-label',enabled?'Silenciar sonido':'Activar sonido');
});
