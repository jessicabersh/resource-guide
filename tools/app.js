(()=>{
const O=window.TOOL,S=document.getElementById('stage'),$=(s,r=S)=>r.querySelector(s),$$=(s,r=S)=>[...r.querySelectorAll(s)];
const C=['#FFC42C','#7FA8FB','#9FE0C9','#CDB8F5','#F9B27C','#C1D8FF'],TINT=['#DCE8FE','#D5F3E9','#FFF0C2','#EBE2FC','#FDE9D6','#F7F4EF'];
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const bl=t=>esc(t).replace(/_{4,}/g,'<span class="bl"></span>').replace(/_{2,3}/g,'<span class="bl s"></span>');
const mem={};const get=(k,d)=>{try{const v=localStorage.getItem('fun-'+k);return v==null?(k in mem?mem[k]:d):JSON.parse(v)}catch(e){return k in mem?mem[k]:d}};
const set=(k,v)=>{mem[k]=v;try{localStorage.setItem('fun-'+k,JSON.stringify(v))}catch(e){}};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,rnd=n=>Math.floor(Math.random()*n);
const say=t=>t?`<div class="say">${bl(t)}</div>`:'';
/* sound */
let ac,snd=get('sound',true);const sb=document.getElementById('sound'),sl=()=>{sb.textContent=snd?'Sound on':'Sound off';sb.setAttribute('aria-pressed',snd)};sl();sb.onclick=()=>{snd=!snd;set('sound',snd);sl();if(snd)beep([660])};
function beep(f,d=.28){if(!snd)return;try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume();f.forEach((q,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*d*.8;o.frequency.value=q;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.28,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.start(t);o.stop(t+d+.03)})}catch(e){}}
const win=()=>beep([660,880,1046]);
/* full screen */
const fs=document.getElementById('fs');if(!document.documentElement.requestFullscreen)fs.hidden=true;fs.onclick=()=>document.documentElement.requestFullscreen().catch(()=>{});
/* keep the board awake while a timer runs */
let wl;const awake=async on=>{try{if(on)wl=await navigator.wakeLock.request('screen');else if(wl){wl.release();wl=null}}catch(e){}};
/* confetti */
const fx=document.getElementById('fx'),cx=fx.getContext('2d');let bits=[],on=0;
function confetti(n=150){if(calm)return;fx.width=innerWidth;fx.height=innerHeight;for(let i=0;i<n;i++)bits.push({x:Math.random()*fx.width,y:-20-Math.random()*fx.height*.5,v:2.5+Math.random()*3.5,w:(Math.random()-.5)*2,r:6+Math.random()*7,a:Math.random()*6,s:(Math.random()-.5)*.25,c:C[i%6],o:i%3});if(!on){on=1;fall()}}
function fall(){cx.clearRect(0,0,fx.width,fx.height);bits=bits.filter(b=>b.y<fx.height+20);for(const b of bits){b.y+=b.v;b.x+=b.w;b.a+=b.s;cx.save();cx.translate(b.x,b.y);cx.rotate(b.a);cx.fillStyle=b.c;cx.strokeStyle='#111';cx.lineWidth=1.5;cx.beginPath();b.o?cx.rect(-b.r,-b.r/2,b.r*2,b.r):cx.arc(0,0,b.r*.7,0,7);cx.fill();cx.stroke();cx.restore()}if(bits.length)requestAnimationFrame(fall);else{on=0;cx.clearRect(0,0,fx.width,fx.height)}}
/* space bar runs the main button */
addEventListener('keydown',e=>{if(e.code==='Space'&&!/INPUT|TEXTAREA|BUTTON|A/.test(document.activeElement.tagName)){const b=$('[data-main]');if(b&&!b.disabled){e.preventDefault();b.click()}}});
const lines=t=>t.split('\n').map(s=>s.trim()).filter(Boolean);
const grow=()=>$$('.gr').forEach(t=>{const f=()=>{t.style.height='0';t.style.height=t.scrollHeight+'px'};f();t.addEventListener('input',f)});document.fonts.ready.then(()=>grow());addEventListener('resize',()=>grow());
const mc=document.createElement('canvas').getContext('2d');

/* the big pop-up: picture on one side, big words on the other */
const pop=(()=>{let P;const close=()=>{if(P&&!P.hidden){P.hidden=true;document.querySelector('#stage [data-main]').focus({preventScroll:true})}};
  addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  return{close,on:()=>!!P&&!P.hidden,open(o){if(!P){P=document.createElement('div');P.className='pop';P.setAttribute('role','dialog');P.setAttribute('aria-live','assertive');document.querySelector('.card').append(P)}
    const a=o.art||'',pic=a[0]==='~'?(window.PREVIEW?`<div class="soon">Your ${window.PREVIEW[a.slice(1)]} goes here</div>`:''):`<img src="${im('pop-'+a+'.webp')}" alt="">`;
    P.style.background=o.bg;P.innerHTML=`<div class="pb ${pic?'':'solo'}">${pic?`<div class="pp">${pic}</div>`:''}<div class="pw">${o.html}</div></div><div class="row"><button class="btn" id="pa">${o.a}</button><button class="btn w" id="all">${o.b}</button></div>`;P.hidden=false;beep([520,780],.14);
    P.querySelector('#pa').onclick=()=>{close();o.again()};P.querySelector('#all').onclick=close;P.querySelector('#pa').focus({preventScroll:true})}}})();
const im=n=>(window.PIMG||{})[n]||IMGS+n;
const IMGS=document.querySelector('.corner img').getAttribute('src').replace(/[^/]*$/,'');
const B={
spin(){
  const nm=O.names;let gone=[],rot=0,busy=false,list=[];
  S.innerHTML=`<div class="two"><div class="fit"><div class="sq sp"><svg class="ptr" viewBox="0 0 40 44"><path d="M4 4H36L20 40Z" fill="#111" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg><svg class="wheel" viewBox="0 0 400 400" role="img" aria-label="Spinner"><g class="rot"></g><circle cx="200" cy="200" r="197" fill="none" stroke="#111" stroke-width="6"/><circle cx="200" cy="200" r="26" fill="#fff" stroke="#111" stroke-width="6"/></svg></div></div>
  <div class="side"><div class="out" aria-live="polite"><div class="big">Ready?</div><p>${bl(O.start)}</p></div>${nm?`<label class="lb g">${esc(nm.label)}<textarea spellcheck="false" placeholder="${esc(nm.ph)}"></textarea></label><label class="ck"><input type="checkbox">Take a name off the wheel after it's picked</label>`:''}<div class="row"><button class="btn" data-main>Spin!</button>${nm?'<button class="btn w" id="back" hidden>Bring everyone back</button>':''}</div>${say(O.say)}</div></div>`;
  const g=$('.rot'),big=$('.big'),p=$('.out p'),btn=$('[data-main]'),ta=$('textarea'),ck=$('.ck input');
  const segs=()=>nm?list.filter(x=>!gone.includes(x)).map(x=>({t:x})):O.segs;
  function draw(){const s=segs(),n=s.length||8,A=360/n,pt=a=>{const r=(a-90)*Math.PI/180;return[200+194*Math.cos(r),200+194*Math.sin(r)]};
    const a=s.length?s:[...Array(8)].map(()=>({t:''}));
    mc.font='700 40px Poppins';const long=n>8&&Math.max(...a.map(x=>Math.max(...x.t.split(/[ -]/).map(t=>mc.measureText(t).width/40))))>5.2;const up=n<=12&&!long,r=n===3?118:n<4?100:n<7?118:134,num=a.every(x=>/^\d+$/.test(x.t));mc.font='700 40px Poppins';const wd=t=>mc.measureText(t).width/40;
    /* up to 12 choices: words stay level while the wheel turns. More than 12: names run along each slice */
    const wrap=t=>{const w=t.replace(/-/g,'- ').split(' ');if(w.length<2)return[t];let b=null;for(let q=1;q<w.length;q++){const l=[w.slice(0,q).join(' ').replace(/- /g,'-'),w.slice(q).join(' ').replace(/- /g,'-')],m=Math.max(wd(l[0]),wd(l[1]));if(!b||m<b.m)b={l,m}}return b.l};
    const room=n<3?210:n===3?118:Math.min(160,2*r*Math.sin(Math.PI/n)*.82),L=a.map(x=>up?wrap(x.t):[x.t]);
    const z=num?Math.min(58,room*.6):up?Math.max(10,Math.min(30,...L.flat().map(t=>room/wd(t||'a')))*(nm?1.45:1)):Math.max(8,Math.min(20,2*Math.PI*150/n*.62));
    g.innerHTML=a.map((x,i)=>{const f=n%6===1&&i===n-1&&n>1?C[2]:C[i%6],[x0,y0]=pt(i*A),[x1,y1]=pt((i+1)*A),m=(i+.5)*A,q=(m-90)*Math.PI/180;
      const shape=n===1?`<circle cx="200" cy="200" r="194" fill="${f}"/>`:`<path d="M200 200L${x0} ${y0}A194 194 0 ${A>180?1:0} 1 ${x1} ${y1}Z" fill="${f}" stroke="#111" stroke-width="${n>16?2:3.5}" stroke-linejoin="round"/>`,fo=`font-family="Poppins,sans-serif" font-weight="700" fill="#111"`;
      const own=up&&!num?Math.min(z,...L[i].map(t=>room/wd(t||'a'))):z;if(up)return shape+`<g transform="translate(${200+r*Math.cos(q)} ${200+r*Math.sin(q)})"><g class="up" style="transform:rotate(${-rot}deg)"><text text-anchor="middle" ${fo} font-size="${own}">${L[i].map((t,e)=>`<tspan x="0" y="${(e-(L[i].length-1)/2)*own*1.1+own*.35}">${esc(t)}</tspan>`).join('')}</text></g></g>`;
      return shape+`<text transform="rotate(${m-90} 200 200)" x="384" y="${200+z*.35}" text-anchor="end" ${fo} font-size="${Math.max(7,Math.min(z,145/wd(x.t)))}">${esc(x.t)}</text>`}).join('')}
  const turn=()=>{g.style.transform=`rotate(${rot}deg)`;$$('.up').forEach(u=>u.style.transform=`rotate(${-rot}deg)`)};
  function spin(){const s=segs();if(busy)return;if(s.length<(nm?2:1)){big.textContent='Add names first';p.textContent='Type at least two names.';return}
    busy=true;btn.disabled=true;big.textContent='Spinning...';p.innerHTML='&nbsp;';const A=360/s.length,k=rnd(s.length),want=(360-(k+.5)*A+(Math.random()-.5)*A*.7+360)%360;rot+=360*5+((want-rot%360)+360)%360;turn();beep([520],.1);
    setTimeout(()=>{busy=false;btn.disabled=false;const x=s[k];big.textContent=nm?x.t+'!':x.t;p.innerHTML=nm?'You\'re up!':bl(x.s||'');win();if(x.a)setTimeout(()=>{if(!busy)pop.open({art:x.a,bg:TINT[k%5],again:spin,a:'Spin again',b:'See the wheel',html:`<div class="l1"><p>${esc(x.t)}${O.say?'':'!'}</p></div><div class="l2 dir">${bl(x.s||'')}${O.say?say(O.say):''}</div>`})},calm?0:650);if(nm&&ck.checked){gone.push(x.t);$('#back').hidden=false;setTimeout(()=>{if(busy)return;g.style.transition='none';rot=0;g.style.transform='';draw();void g.getBoundingClientRect();g.style.transition=''},1600)}},calm?350:4050)}
  btn.onclick=spin;$('.wheel').onclick=spin;
  if(nm){ta.value=get(nm.key,'');list=[...new Set(lines(ta.value))].slice(0,nm.max);ta.oninput=()=>{set(nm.key,ta.value);list=[...new Set(lines(ta.value))].slice(0,nm.max);gone=[];$('#back').hidden=true;draw()};$('#back').onclick=()=>{gone=[];$('#back').hidden=true;big.textContent='Ready?';p.textContent='Everyone is back on the wheel.';draw()}}
  draw();document.fonts.load('700 40px Poppins').then(draw);
},
dice(){
  const P={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]},two=O.dice===2,L=O.list;let busy=false;
  const face=v=>[...Array(9)].map((_,i)=>`<i class="${P[v].includes(i)?'on':''}"></i>`).join('');
  const words=L&&O.edit?get(O.key,L):L;
  S.innerHTML=`<div class="two"><div class="left"><div class="fit"><div class="dice ${two?'':'one'}">${(two?[5,4]:[5]).map(v=>`<div class="die" role="img" aria-label="Die showing ${v}">${face(v)}</div>`).join('')}</div></div>${L?say(O.say):''}</div><div class="side">${L?'':`<div class="out" aria-live="polite"><div class="big">Ready?</div><p>${bl(O.start)}</p></div>`}${L?`<ol class="list r" aria-live="polite">${words.map((w,i)=>`<li><span class="no">${i+1}</span>${O.edit?`<textarea class="gr" rows="1" aria-label="Prompt ${i+1}">${esc(w)}</textarea>`:`<b>${esc(w)}</b>`}</li>`).join('')}</ol>`:''}<div class="row"><button class="btn" data-main>Roll!</button>${two?'<button class="btn w" id="ans" hidden>Show the answers</button>':''}</div>${L?'':say(O.say)}</div></div>`;
  const D=$$('.die'),btn=$('[data-main]'),big=$('.big'),p=$('.out p');let v;
  if(O.edit)$$('.list textarea').forEach(i=>i.oninput=()=>set(O.key,$$('.list textarea').map(x=>x.value)));
  const roll=()=>{if(busy)return;busy=true;btn.disabled=true;if(two)$('#ans').hidden=true;$$('.list li').forEach(l=>l.classList.remove('on'));D.forEach(d=>d.classList.add('go'));beep([420,480,540],.09);let n=0;const t=setInterval(()=>{v=D.map(d=>{const x=1+rnd(6);d.innerHTML=face(x);d.setAttribute('aria-label','Die showing '+x);return x});if(++n>10){clearInterval(t);busy=false;btn.disabled=false;D.forEach(d=>d.classList.remove('go'));done()}},85)};
  function done(){win();if(two){big.textContent=`${v[0]} and ${v[1]}`;p.textContent='What do they make together? How do you know?';$('#ans').hidden=false}else if(L){const li=$$('.list li')[v[0]-1];li.classList.add('on')}else{big.textContent=`You rolled a ${v[0]}`;p.textContent=O.then}}
  btn.onclick=roll;D.forEach(d=>d.onclick=roll);if(two)$('#ans').onclick=()=>{p.textContent=`Add: ${v[0]+v[1]}.  Multiply: ${v[0]*v[1]}.`;$('#ans').hidden=true};
},
timer(){
  let tot=O.sec,left=tot,end=0,iv=null;const TT=[[30,'30 seconds'],[60,'1 minute'],[120,'2 minutes'],[180,'3 minutes'],[300,'5 minutes'],[600,'10 minutes']];
  S.innerHTML=`<div class="fit" style="flex:1"><div class="sq"><svg class="ring" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#fff" stroke="#111" stroke-width="4"/><circle class="arc" cx="100" cy="100" r="83" fill="none" stroke="${O.color}" stroke-width="22"/><circle cx="100" cy="100" r="71" fill="none" stroke="#111" stroke-width="3"/></svg><div class="mid"><div class="clock" role="timer"></div><div class="cap" aria-live="polite">${esc(O.ready)}</div></div></div></div>${O.chips?`<div class="chips" role="group" aria-label="Pick a time">${TT.map(([s,t])=>`<button class="chip" data-s="${s}" aria-pressed="${s===tot}">${t}</button>`).join('')}</div>`:''}<div class="row"><button class="btn" data-main>Start</button><button class="btn w" id="rs">Reset</button></div>`;
  const a=$('.arc'),c=$('.clock'),cap=$('.cap'),go=$('[data-main]'),R=2*Math.PI*83;a.style.strokeDasharray=R;
  const show=()=>{const s=Math.ceil(left);c.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');a.style.strokeDashoffset=-R*(1-left/tot)};
  const stop=()=>{clearInterval(iv);iv=null;awake(false)};
  const tick=()=>{left=Math.max(0,(end-Date.now())/1000);show();if(left<=0){stop();go.textContent='Start again';cap.textContent=O.done;win();if(O.party)confetti()}};
  go.onclick=()=>{if(iv){stop();go.textContent='Keep going';cap.textContent='Paused';return}if(left<=0)left=tot;end=Date.now()+left*1000;iv=setInterval(tick,100);go.textContent='Pause';cap.textContent=O.run;beep([520],.12);awake(true);tick()};
  const rs=()=>{stop();left=tot;go.textContent='Start';cap.textContent=O.ready;show()};$('#rs').onclick=rs;
  $$('.chip').forEach(b=>b.onclick=()=>{tot=+b.dataset.s;$$('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));document.getElementById('title').textContent=(tot<60?tot+'-Second':tot/60+'-Minute')+' Timer';rs()});
  addEventListener('visibilitychange',()=>{if(iv&&!document.hidden){awake(true);tick()}});show();
},
breathe(){
  S.innerHTML=`<div class="fit" style="flex:1"><div class="sq"><div class="breath"><img src="${im('big-turtle.webp')}" alt=""></div></div></div><div class="bw"><div class="bt" aria-live="polite">Ready?</div><div class="four" aria-hidden="true">${[1,2,3,4].map(n=>`<i>${n}</i>`).join('')}</div><p class="how" id="cnt">Five slow breaths together</p></div><div class="row"><button class="btn" data-main>Start</button><button class="btn w" id="rs" hidden>Stop</button></div>`;
  const b=$('.breath'),w=$('.bt'),f=$$('.four i'),c=$('#cnt'),go=$('[data-main]'),rs=$('#rs');let iv=null,t=0;
  const stop=(m)=>{clearInterval(iv);iv=null;awake(false);b.style.transition='transform 1s';b.style.transform='scale(.6)';w.textContent=m;f.forEach(x=>x.classList.remove('on'));go.hidden=false;rs.hidden=true;go.textContent=m==='Ready?'?'Start':'Start again'};
  const step=()=>{const k=t%8;if(t>=40){stop('All calm');c.textContent='How does your body feel now?';return}if(k===0||k===4){b.style.transition='transform 4s ease-in-out';b.style.transform=k?'scale(.6)':'scale(1)';w.textContent=k?'Breathe out':'Breathe in';c.textContent=`Breath ${Math.floor(t/8)+1} of 5`}f.forEach((x,i)=>x.classList.toggle('on',k<4?i<=k:i<8-k));t++};
  go.onclick=()=>{t=0;go.hidden=true;rs.hidden=false;awake(true);b.style.transition='none';b.style.transform='scale(.6)';void b.offsetWidth;step();iv=setInterval(step,1000)};rs.onclick=()=>{stop('Ready?');c.textContent='Five slow breaths together'};
},
count(){
  const pos=[...Array(10)].map((_,i)=>{const a=(i*36-90)*Math.PI/180;return[50+41*Math.cos(a),50+41*Math.sin(a)]});
  S.innerHTML=`<div class="fit" style="flex:1"><div class="sq spots">${pos.map(([x,y],i)=>`<i style="left:${x}%;top:${y}%;--k:${C[i%6]}"></i>`).join('')}<div class="mid"><div class="num" aria-live="polite">10</div></div></div></div><div class="row"><button class="btn" data-main>Start</button><button class="btn w" id="rs" hidden>Reset</button></div>`;
  const n=$('.num'),go=$('[data-main]'),sp=$$('.spots i'),re=$('#rs');let iv=null,k=10;const d=()=>sp.forEach((x,i)=>x.classList.toggle('on',i<10-k)),rs=()=>{clearInterval(iv);iv=null;k=10;n.textContent=10;n.classList.remove('word');go.hidden=false;re.hidden=true;go.textContent='Start';d()};
  go.onclick=()=>{rs();go.hidden=true;re.hidden=false;beep([520],.12);iv=setInterval(()=>{--k;d();if(k>0){n.textContent=k;beep([520],.12)}else{clearInterval(iv);iv=null;n.classList.add('word');n.textContent='Circle up!';go.hidden=false;re.hidden=true;go.textContent='Start again';win();confetti()}},1000)};re.onclick=rs;
},
cards(){
  const W=O.call;
  S.innerHTML=`<div class="grid cd">${O.cards.map((c,i)=>`<button class="tile" style="--c:${TINT[i%5]}">${W?`<span class="who">Teacher</span><b>${esc(c[0])}</b><span class="who">Class</span><b>${esc(c[1])}</b>`:`<span class="h"><span class="no">${i+1}</span>${esc(c[0])}</span><span>${esc(c[1])}</span>`}</button>`).join('')}</div><div class="row"><button class="btn" data-main>${esc(O.btn)}</button></div>`;
  const T=$$('.tile');let last=-1,busy=false;const light=i=>T.forEach((t,j)=>t.classList.toggle('on',i===j));
  const show=i=>{light(i);last=i;const c=O.cards[i];pop.open({art:c[2],bg:TINT[i%5],again:roll,a:'Pick another',b:'See them all',html:W?`<div class="l1"><span class="who">Teacher</span><p>${esc(c[0])}</p></div><div class="l2"><span class="who">Class</span><p>${esc(c[1])}</p></div>`:`<div class="l1"><p>${esc(c[0])}!</p></div><div class="l2 dir">${esc(c[1])}</div>`});if(W)setTimeout(()=>{if(pop.on()&&last===i)beep([660,880],.14)},1300);else if(O.party)confetti(70)};
  const roll=()=>{if(busy)return;busy=true;pop.close();let i,n=0;do i=rnd(T.length);while(i===last);const iv=setInterval(()=>{light(rnd(T.length));if(++n>9){clearInterval(iv);light(i);setTimeout(()=>{busy=false;show(i)},calm?0:380)}},calm?10:90)};
  T.forEach((t,i)=>t.onclick=()=>{if(!busy)show(i)});$('[data-main]').onclick=roll;
},
levels(){
  S.innerHTML=`<div class="grid lv c${O.levels.length}">${O.levels.map((l,i)=>`<button class="tile ctr" style="--c:${TINT[i%6]}" aria-pressed="false"><span class="n">${i}</span><b>${esc(l[0])}</b><span>${esc(l[1])}</span></button>`).join('')}</div>${O.say?say(O.say):`<div class="say" aria-live="polite">${bl(O.ask+' ___')}</div>`}`;
  const T=$$('.tile'),g=$('.grid');T.forEach((t,i)=>t.onclick=()=>{const on=!t.classList.contains('on');T.forEach(x=>{x.classList.remove('on');x.setAttribute('aria-pressed',false)});t.classList.toggle('on',on);t.setAttribute('aria-pressed',on);g.classList.toggle('dim',on);if(!O.say)$('.say').innerHTML=on?`${esc(O.ask)} <b>${i}, ${esc(O.levels[i][0].toLowerCase())}</b>`:bl(O.ask+' ___')});
},
partners(){let a=0;
  S.innerHTML=`<div class="grid c2 pair">${['A','B'].map((x,i)=>`<div class="tile ctr" style="--c:${TINT[i+3]};cursor:default"><b>Partner</b><span class="n">${x}</span><span class="h"></span></div>`).join('')}</div>${say(O.say)}<div class="row"><button class="btn" data-main>Switch!</button><button class="btn w" id="rs">Start over</button></div>`;
  const T=$$('.tile'),d=()=>T.forEach((t,i)=>{t.classList.toggle('on',i===a);$('.h',t).textContent=i===a?'Talks':'Listens'});$('[data-main]').onclick=()=>{a=1-a;d();beep([660,880])};$('#rs').onclick=()=>{a=0;d()};d();
},
norms(){let L=get('norms',O.norms);
  S.innerHTML=`<div class="ed"></div><div class="row"><button class="btn w" id="add">Add a norm</button><button class="btn w" id="pr">Print</button></div>`;const E=$('.ed');
  const save=()=>{L=$$('.it').map(r=>$$('textarea',r).map(i=>i.value));set('norms',L)},d=()=>{E.innerHTML=L.map((n,i)=>`<div class="it" style="--c:${TINT[i%5]}"><span class="no">${i+1}</span><div class="f"><textarea rows="1" class="gr b" aria-label="Norm ${i+1}" placeholder="Our new norm">${esc(n[0])}</textarea><textarea rows="1" class="gr" aria-label="What norm ${i+1} looks like" placeholder="What does it look and sound like?">${esc(n[1])}</textarea></div><button class="x" aria-label="Remove norm ${i+1}">×</button></div>`).join('');E.classList.toggle('many',L.length>3);$$('.ed textarea').forEach(i=>i.oninput=save);grow();$$('.x').forEach((b,i)=>b.onclick=()=>{L.splice(i,1);set('norms',L);d()});$('#add').hidden=L.length>5};
  $('#add').onclick=()=>{L.push(['','']);d();$$('.b').pop().focus()};$('#pr').onclick=()=>print();d();
},
sharers(){
  S.innerHTML=`<div class="two"><div class="side"><div class="names3" aria-live="polite"></div><b>Up next</b><div class="next"></div><div class="row l"><button class="btn" data-main>Next day</button><button class="btn w" id="bk">Back a day</button></div></div><div class="side"><label class="lb g">Your class list, one name on each line<textarea spellcheck="false" placeholder="Ava&#10;Ben&#10;Carlos"></textarea></label><p class="sm">Your list stays saved on this computer. The Whole Class Spinner uses it, too.</p></div></div>${say(O.say)}`;
  const ta=$('textarea');ta.value=get('class','');let o=get('sched',0);
  const d=()=>{const real=lines(ta.value),l=real.length?real:['First name','Second name','Third name'],n=l.length;o=((o%n)+n)%n;const r=l.slice(o).concat(l.slice(0,o));$('.names3').innerHTML=r.slice(0,3).map((x,i)=>`<div style="background:${TINT[i]}">${esc(x)}</div>`).join('');$('.next').innerHTML=(r.slice(3,12).map(x=>`<span>${esc(x)}</span>`).join('')+(n>12?`<b>and ${n-12} more</b>`:''))||`<span>${real.length?'Everyone shares today!':'Type your class list to get started'}</span>`;if(real.length)set('sched',o)};
  ta.oninput=()=>{set('class',ta.value);d()};$('[data-main]').onclick=()=>{o+=3;d()};$('#bk').onclick=()=>{o-=3;d()};d();
},
agenda(){const day=new Date().toDateString();let L=get('agenda',O.rows.map(r=>({t:r[0],s:r[1]})));if(get('agendaday','')!==day){L.forEach(r=>r.d=0);set('agendaday',day);set('agenda',L)}
  S.innerHTML=`<div class="ed"></div><div class="row"><button class="btn w" id="add">Add a row</button></div>`;const E=$('.ed'),sv=()=>set('agenda',L);
  const d=()=>{E.style.gridTemplateColumns=innerWidth>820?'1fr 1fr':'1fr';E.style.gridAutoFlow='column';E.style.gridTemplateRows=`repeat(${innerWidth>820?Math.ceil(L.length/2):L.length},auto)`;E.innerHTML=L.map((r,i)=>`<div class="it ${r.d?'done':''}" style="--c:${TINT[i%6]}"><input type="text" class="tm" aria-label="Time" value="${esc(r.t)}"><input type="text" class="f" aria-label="Subject" value="${esc(r.s)}"><button class="tick" aria-label="Done" aria-pressed="${!!r.d}">${r.d?'✓':''}</button><button class="x" aria-label="Remove row">×</button></div>`).join('');$$('.it').forEach((x,i)=>{$('.tm',x).oninput=e=>{L[i].t=e.target.value;sv()};$('.f',x).oninput=e=>{L[i].s=e.target.value;sv()};$('.tick',x).onclick=()=>{L[i].d=L[i].d?0:1;sv();d()};$('.x',x).onclick=()=>{L.splice(i,1);sv();d()}});$('#add').hidden=L.length>11};
  $('#add').onclick=()=>{L.push({t:'',s:''});sv();d();$$('.tm').pop().focus()};addEventListener('resize',()=>{if(!/INPUT/.test(document.activeElement.tagName))d()});d();
},
vote(){let v=[0,0],c=get('vote',['','']);
  S.innerHTML=`<div class="grid c2">${[0,1].map(i=>`<div class="tile vote" style="--c:${TINT[i]}"><input type="text" aria-label="Choice ${i+1}" placeholder="Type choice ${i+1}" value="${esc(c[i])}"><span class="n" aria-live="polite">0</span><div class="row"><button class="btn w" data-i="${i}" data-d="-1">Take one off</button><button class="btn" data-i="${i}" data-d="1">Add a vote</button></div></div>`).join('')}</div>${say(O.say)}<div class="row"><button class="btn w" id="rs">Start over</button></div>`;
  const T=$$('.tile'),d=()=>T.forEach((t,i)=>{$('.n',t).textContent=v[i];t.classList.toggle('on',v[i]>v[1-i])});$$('[data-i]').forEach(b=>b.onclick=()=>{v[b.dataset.i]=Math.max(0,v[b.dataset.i]+ +b.dataset.d);d()});$$('input').forEach(i=>i.oninput=()=>set('vote',$$('input').map(x=>x.value)));$('#rs').onclick=()=>{v=[0,0];d()};
},
party(){
  S.innerHTML=`${O.star?`<svg viewBox="0 0 100 96" style="flex:1;min-height:110px;max-height:240px" aria-hidden="true"><path d="M50 5L63 35L96 38L71 60L79 92L50 75L21 92L29 60L4 38L37 35Z" fill="#FFC42C" stroke="#111" stroke-width="4" stroke-linejoin="round"/></svg>`:`<div class="fit pic" style="flex:1"><img src="${im('big-'+O.pic+'.webp')}" alt=""></div><div class="hero">${esc(O.hero)}</div>`}<input type="text" class="title" aria-label="${esc(O.ph)}" placeholder="${esc(O.ph)}">${say(O.say)}<div class="row"><button class="btn" data-main>${esc(O.btn)}</button></div>`;
  $('[data-main]').onclick=()=>{confetti(190);win()};setTimeout(()=>confetti(120),500);
},
shout(){let L=get('shout',[['',''],['',''],['','']]);
  S.innerHTML=`<div class="ed"></div>${say(O.say)}<div class="row"><button class="btn" data-main>Celebrate!</button><button class="btn w" id="add">Add a shout-out</button><button class="btn w" id="cl">Clear</button></div>`;
  const d=()=>{$('.ed').innerHTML=L.map((r,i)=>`<div class="it sh" style="--c:${TINT[i%5]}"><input type="text" class="b" style="flex:0 1 30%" aria-label="Classmate ${i+1}" placeholder="Classmate's name" value="${esc(r[0])}"><b>because</b><textarea rows="1" class="gr f" aria-label="Because" placeholder="Type what they did">${esc(r[1])}</textarea></div>`).join('');$('.ed').classList.toggle('many',L.length>4);$$('.it').forEach((x,i)=>$$('input,textarea',x).forEach((n,j)=>n.oninput=()=>{L[i][j]=n.value;set('shout',L)}));$('#add').hidden=L.length>5;grow()};
  $('[data-main]').onclick=()=>{confetti();win()};$('#add').onclick=()=>{L.push(['','']);d()};$('#cl').onclick=()=>{L=[['',''],['',''],['','']];set('shout',L);d()};d();
},
points(){let P=get('points',[{n:'Team 1',p:0},{n:'Team 2',p:0}]);const st='<svg viewBox="0 0 100 96"><path d="M50 5L63 35L96 38L71 60L79 92L50 75L21 92L29 60L4 38L37 35Z"/></svg>';
  S.innerHTML=P.map((t,i)=>`<div class="team" style="--c:${TINT[i?1:4]}"><input type="text" aria-label="Team ${i+1} name" value="${esc(t.n)}"><span class="pt" aria-live="polite"></span><div class="star10">${[...Array(10)].map((_,k)=>`<button aria-label="${k+1} points">${st}</button>`).join('')}</div></div>`).join('')+`<div class="row"><button class="btn w" id="cl">Clear the points</button></div>`;
  const d=()=>{$$('.team').forEach((t,i)=>{$('.pt',t).textContent=P[i].p;$$('.star10 button',t).forEach((b,k)=>b.classList.toggle('on',k<P[i].p))});set('points',P)};
  $$('.team').forEach((t,i)=>{$('input',t).oninput=e=>{P[i].n=e.target.value;set('points',P)};$$('.star10 button',t).forEach((b,k)=>b.onclick=()=>{P[i].p=P[i].p===k+1?k:k+1;d();beep([660],.12);if(P[i].p===10){confetti();win()}})});$('#cl').onclick=()=>{P.forEach(x=>x.p=0);d()};d();
},
jar(){let J=get('jar',{g:'',r:'',n:0});const XY=[[92,300],[150,304],[208,300],[120,250],[180,250],[92,200],[150,200],[208,200],[120,150],[180,150]];
  S.innerHTML=`<div class="two"><div class="fit"><div class="sq"><svg class="jar" viewBox="0 0 300 350" role="img"><path d="M62 74Q40 92 40 124V306Q40 338 72 338H228Q260 338 260 306V124Q260 92 238 74Z" fill="#fff" stroke="#111" stroke-width="6"/><rect x="50" y="36" width="200" height="40" rx="12" fill="#F9B27C" stroke="#111" stroke-width="6"/><g></g></svg></div></div><div class="side"><label class="lb">Our class goal<input type="text" id="g" placeholder="Line up quietly every time" value="${esc(J.g)}"></label><label class="lb">Our reward<input type="text" id="r" placeholder="Extra recess" value="${esc(J.r)}"></label><div class="out" aria-live="polite"><div class="big"></div><p></p></div><div class="row"><button class="btn" data-main>Add a marble</button><button class="btn w" id="mi">Take one out</button><button class="btn w" id="cl">Empty the jar</button></div></div></div>`;
  const d=()=>{$('.jar g').innerHTML=XY.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="25" fill="${i<J.n?C[i%6]:'none'}" stroke="#111" stroke-width="${i<J.n?5:2.5}" ${i<J.n?'':'stroke-dasharray="6 7"'}/>`).join('');$('.big').textContent=J.n>9?'We did it!':J.n+' of 10';$('.out p').textContent=J.n>9?(J.r?'Our reward: '+J.r:'Time to celebrate!'):'Fill the jar to earn our reward!';$('[data-main]').disabled=J.n>9;$('#mi').disabled=!J.n;set('jar',J)};
  $('[data-main]').onclick=()=>{J.n++;d();beep([660],.12);if(J.n>9){confetti(190);win()}};$('#mi').onclick=()=>{J.n--;d()};$('#cl').onclick=()=>{J.n=0;d()};$('#g').oninput=e=>{J.g=e.target.value;set('jar',J)};$('#r').oninput=e=>{J.r=e.target.value;set('jar',J);};d();
}};
/* long words shrink to fit, never split or spill */
const fit=()=>{$$('.big,.names3 div,.tile .h,input.title,.vote input,.team input,.it input').forEach(el=>{el.style.fontSize='';let z=parseFloat(getComputedStyle(el).fontSize),k=0;const t=el.value!==undefined?el.value||el.placeholder:0;const over=()=>{if(!t)return el.scrollWidth>el.clientWidth+1;const s=getComputedStyle(el),x=document.createElement('canvas').getContext('2d');x.font=s.fontWeight+' '+s.fontSize+' '+s.fontFamily;return x.measureText(t).width>el.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight)-4};while(k++<40&&z>14&&over()){z*=.94;el.style.fontSize=z+'px'}})};
B[O.type]();
new MutationObserver(fit).observe(S,{childList:true,subtree:true,characterData:true});addEventListener('input',fit);addEventListener('resize',fit);document.fonts.ready.then(fit);fit();
})();
