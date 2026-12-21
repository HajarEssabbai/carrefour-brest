/* static/noel.js */
(function(){
const rnd=(a,b)=>a+Math.random()*(b-a);
const g=document.getElementById('noel-g'),cv=document.getElementById('noel-snow'),sp=document.getElementById('noel-sp');
if(!g||!cv||!sp)return;
const DEFS=`<defs><radialGradient id="gl"><stop offset="0" stop-color="#ffd54a" stop-opacity=".95"/><stop offset=".5" stop-color="#ffc21a" stop-opacity=".4"/><stop offset="1" stop-color="#ffc21a" stop-opacity="0"/></radialGradient><radialGradient id="co"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#ffd24a"/></radialGradient><linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef3a46"/><stop offset="1" stop-color="#b3121f"/></linearGradient><linearGradient id="lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#58b868"/><stop offset="1" stop-color="#1b6330"/></linearGradient><radialGradient id="br" cx=".35" cy=".3"><stop offset="0" stop-color="#ff7d7d"/><stop offset="1" stop-color="#b00f1f"/></radialGradient><linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#e0a52f"/></linearGradient><pattern id="knit" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4 L2 0 L4 4" stroke="#ffffff30" stroke-width=".8" fill="none"/></pattern></defs>`;
const SANTA=`<g transform="scale(1.3)"><g class="noel-sitter"><g class="noel-leg"><rect x="-10" y="0" width="7.5" height="12" rx="3.5" fill="url(#rg)"/><path d="M-11.5 10 h10 q1.5 0 1.5 3 v2.5 h-12 v-2.5 q0-3 .5-3z" fill="#2a2320"/><rect x="-12" y="14.5" width="12.5" height="2" rx="1" fill="#6b4a2b"/></g><g class="noel-leg r"><rect x="2.5" y="0" width="7.5" height="12" rx="3.5" fill="url(#rg)"/><path d="M1.5 10 h10 q1.5 0 1.5 3 v2.5 h-12 v-2.5 q0-3 .5-3z" fill="#2a2320"/><rect x="0" y="14.5" width="12.5" height="2" rx="1" fill="#6b4a2b"/></g><rect x="-12.5" y="-21" width="25" height="24" rx="11" fill="url(#rg)"/><rect x="-12.5" y="-1" width="25" height="4.5" rx="2.2" fill="#fff"/><rect x="-2" y="-20" width="4" height="20" fill="#fff"/><rect x="-12.5" y="-10" width="25" height="4.2" fill="#2a2320"/><rect x="-3.2" y="-10.8" width="6.4" height="5.8" rx="1.2" fill="#e8b94a" stroke="#b8862b" stroke-width=".6"/><path d="M-10 -16 Q-17 -9 -14 -2 M10 -16 Q17 -9 14 -2" stroke="#c4161f" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-14" cy="-2" r="3.4" fill="#fff"/><circle cx="14" cy="-2" r="3.4" fill="#fff"/><circle cx="0" cy="-27.5" r="8.2" fill="#f7cfae"/><circle cx="-5" cy="-25.8" r="1.9" fill="#f4a493" opacity=".7"/><circle cx="5" cy="-25.8" r="1.9" fill="#f4a493" opacity=".7"/><circle cx="-3" cy="-29" r="1.1" fill="#222"/><circle cx="3" cy="-29" r="1.1" fill="#222"/><path d="M-4.6 -31 L-1.6 -31.4 M1.6 -31.4 L4.6 -31" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/><circle cx="0" cy="-26.3" r="1.7" fill="#e9806e"/><path d="M-8.6 -27 Q-10 -15 0 -13 Q10 -15 8.6 -27 Q6 -22 3 -22.5 Q0 -20.5 -3 -22.5 Q-6 -22 -8.6 -27Z" fill="#fff" stroke="#dfe6f2" stroke-width=".5"/><circle cx="-2.7" cy="-22.8" r="2.6" fill="#fff"/><circle cx="2.7" cy="-22.8" r="2.6" fill="#fff"/><path d="M-9 -31 Q-7.5 -45 6 -43.5 Q3.5 -39 9.5 -31Z" fill="url(#rg)"/><path d="M-9 -31 Q-7.5 -45 6 -43.5 Q3.5 -39 9.5 -31Z" fill="url(#knit)"/><circle class="noel-pm" cx="6.5" cy="-43.8" r="3.6" fill="#fff" stroke="#dfe6f2" stroke-width=".5"/><rect x="-10.5" y="-33.2" width="21" height="4.6" rx="2.3" fill="#fff" stroke="#dfe6f2" stroke-width=".5"/></g></g>`;
const LEAF='M0 0 Q10-14 32-8 Q24-2 32 6 Q10 9 0 0Z';
const holly=(x,y,s,f)=>`<g transform="translate(${x},${y}) scale(${f*s},${s})"><g fill="url(#lf)" stroke="#14501f" stroke-width="1"><path d="${LEAF}"/><path d="${LEAF}" transform="rotate(-55)"/><path d="${LEAF}" transform="rotate(38)"/></g><path d="${LEAF} M0 0 L28-1" fill="url(#knit)" stroke="#0e3d18" stroke-width=".6"/><g stroke="#7a0a15" stroke-width=".8"><circle cx="-2" cy="2" r="5.4" fill="url(#br)"/><circle cx="6" cy="5" r="5" fill="url(#br)"/><circle cx="2" cy="-5" r="4.8" fill="url(#br)"/></g><circle cx="-3.6" cy="0" r="1.4" fill="#fff9"/><circle cx="4.4" cy="3.2" r="1.3" fill="#fff9"/></g>`;
const star=(r,ri)=>Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?ri:r;return (q*Math.cos(a)).toFixed(1)+','+(q*Math.sin(a)).toFixed(1)}).join(' ');
const STAR=`<g class="noel-hang"><line x1="0" y1="0" x2="0" y2="20" stroke="#e6c98a"/><g transform="translate(0,31)"><polygon points="${star(12,5.2)}" fill="url(#gd)" stroke="#b8862b" stroke-width=".8"/><polygon points="${star(12,5.2)}" fill="url(#knit)"/><polygon points="${star(9.4,4)}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-dasharray="2 2"/></g></g>`;
const BALL=`<g class="noel-hang" style="animation-delay:-2s"><line x1="0" y1="0" x2="0" y2="12" stroke="#e6c98a"/><rect x="-3.5" y="11" width="7" height="4.5" rx="1.2" fill="#e8b94a"/><circle cx="0" cy="24" r="9" fill="url(#br)" stroke="#7a0a15" stroke-width=".8"/><circle cx="0" cy="24" r="9" fill="url(#knit)"/><circle cx="-3.2" cy="20.5" r="2" fill="#fff8"/></g>`;
function garlands(){
  const W=g.clientWidth||innerWidth;g.setAttribute('viewBox',`0 0 ${W} 140`);g.innerHTML=DEFS;
  const sag=Math.min(70,W*.17),T0=.62;
  const GS=[{p:[[-10,34],[W*.3,34+sag*2.1],[W+10,8]],hole:[[T0,SANTA]]},{p:[[-10,4],[W*.68,4+sag*2],[W+10,48]],hole:[[.27,STAR],[.82,BALL]]}];
  GS.forEach((o,gi)=>{
    const [P0,P1,P2]=o.p,pt=t=>[0,1].map(k=>(1-t)**2*P0[k]+2*(1-t)*t*P1[k]+t*t*P2[k]);
    const ang=t=>{const dx=2*(1-t)*(P1[0]-P0[0])+2*t*(P2[0]-P1[0]),dy=2*(1-t)*(P1[1]-P0[1])+2*t*(P2[1]-P1[1]);return (Math.atan2(dy,dx)*90/Math.PI).toFixed(1)};
    const n=Math.max(7,Math.round(W/44));let h=`<path d="M${P0} Q${P1} ${P2}" fill="none" stroke="#e6c98a" stroke-width="2"/>`;
    for(let i=1;i<=n;i++){const t=(i-.3+gi*.35)/(n+.2);if(o.hole.some(k=>Math.abs(t-k[0])<.05))continue;const [x,y]=pt(t);
      h+=`<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${ang(t)})"><circle class="noel-glow" cx="0" cy="9" r="14" fill="url(#gl)" style="animation-delay:${-((i*.43+gi*.9)%2.8).toFixed(2)}s"/><rect x="-2.4" y="-1" width="4.8" height="6.5" rx="1.2" fill="#b8862b"/><circle cx="0" cy="9" r="4.8" fill="url(#co)"/></g>`}
    o.hole.forEach(([t,art])=>{const [x,y]=pt(t),s=art===SANTA;h+=`<g transform="translate(${x.toFixed(1)},${(y-(s?1:0)).toFixed(1)}) rotate(${s?ang(t):0})">${art}</g>`});
    g.insertAdjacentHTML('beforeend',h)});
  g.insertAdjacentHTML('beforeend',holly(16,24,1.05,1)+holly(W-16,20,1.05,-1));
}
/* étincelles & bokeh */
for(let i=0;i<16;i++){const d=document.createElement('i');d.className='noel-sp';const s=rnd(7,17);d.style.cssText=`width:${s}px;height:${s}px;left:${rnd(2,96)}%;top:${rnd(3,75)}%;animation-duration:${rnd(2.6,5)}s;animation-delay:${-rnd(0,5)}s`;sp.appendChild(d)}
for(let i=0;i<5;i++){const d=document.createElement('i');d.className='noel-bk';const s=rnd(70,150);d.style.cssText=`width:${s}px;height:${s}px;left:${rnd(0,90)}%;top:${rnd(10,80)}%;animation-delay:${-rnd(0,14)}s`;sp.appendChild(d)}
/* pastille + idées de fêtes : créées et placées automatiquement autour de la carte */
const box=document.querySelector('.search-box');
const input=document.getElementById('search-input-client');
document.querySelectorAll('.noel-pill,.noel-sug').forEach(e=>e.remove()); /* évite les doublons si déjà dans le template */
if(box){
  const pill=document.createElement('div');pill.className='noel-pill';pill.textContent='✦ Joyeuses fêtes ✦';
  box.parentNode.insertBefore(pill,box);
  if(!document.querySelector('.results-box')){
    const sug=document.createElement('div');sug.className='noel-sug';
    sug.innerHTML='<p><b>✦</b> Idées pour vos repas de fêtes</p><div class="noel-chips" id="noel-chips"></div>';
    box.parentNode.insertBefore(sug,box.nextSibling);
  }
}
const S=[['🦆','Foie gras'],['🐟','Saumon fumé'],['🥂','Champagne'],['🍫','Chocolats'],['🥐','Galette de rois']];
const chips=document.getElementById('noel-chips');
if(chips){chips.innerHTML=S.map(s=>`<button type="button" class="noel-chip" data-v="${s[1]}">${s[0]} ${s[1]}</button>`).join('');
  chips.addEventListener('click',e=>{const c=e.target.closest('.noel-chip');if(!c||!input)return;input.value=c.dataset.v;input.focus();const r=c.getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height/2,10)})}
/* neige 2 plans + étincelles */
const ctx=cv.getContext('2d');let W,H,fl=[],parts=[],t=0;
const lite=(navigator.hardwareConcurrency||4)<=4;
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;const m=(W<600?1:1.5)*(lite?.6:1);
  fl=[...Array.from({length:55*m|0},()=>({x:rnd(0,W),y:rnd(0,H),r:rnd(.8,1.7),s:rnd(.25,.55),d:rnd(0,6.28),a:.55,b:1})),...Array.from({length:22*m|0},()=>({x:rnd(0,W),y:rnd(0,H),r:rnd(2.4,4),s:rnd(.9,1.5),d:rnd(0,6.28),a:.9,b:lite?0:7}))];garlands()}
addEventListener('resize',size);size();
function spark(x,y,n){for(let i=0;i<n;i++)parts.push({x,y,vx:rnd(-3.5,3.5),vy:rnd(-6,-1),r:rnd(1.2,2.6),life:rnd(40,75),c:['#ffd98a','#fff','#e8b94a'][i%3]})}
(function loop(){ctx.clearRect(0,0,W,H);t+=.008;ctx.fillStyle='#fff';ctx.shadowColor='#fff';
for(const f of fl){f.y+=f.s;f.x+=Math.sin(t*2+f.d)*(.2+f.r*.1);if(f.y>H+6){f.y=-6;f.x=rnd(0,W)}ctx.globalAlpha=f.a;ctx.shadowBlur=f.b;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,7);ctx.fill()}
parts=parts.filter(p=>p.life>0);
for(const p of parts){p.vy+=.16;p.x+=p.vx;p.y+=p.vy;p.life--;ctx.globalAlpha=Math.min(1,p.life/30);ctx.shadowColor=p.c;ctx.shadowBlur=8;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill()}
requestAnimationFrame(loop)})();
})();