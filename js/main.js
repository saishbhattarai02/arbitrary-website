// same-page smooth scroll
const isSamePage = (a) => {
  try { const u = new URL(a.href, location.href); return u.pathname === location.pathname && u.hash; }
  catch { return false; }
};
document.querySelectorAll('a[href*="#"]').forEach(a=>{
  if(!isSamePage(a)) return;
  a.addEventListener('click', e=>{
    e.preventDefault();
    const t = document.querySelector(a.hash);
    if(t) t.scrollIntoView({behavior:'smooth',block:'start'});
  });
});

// mobile menu
const toggle = document.querySelector('[data-menu-toggle]');
const nav = document.querySelector('.nav-links');
if(toggle && nav){
  toggle.addEventListener('click', ()=>{
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(l=>l.addEventListener('click', ()=>nav.classList.remove('open')));
}

// active link by pathname
const path = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a=>{
  const p = (a.getAttribute('href')||'').split('#')[0];
  if(p === path) a.classList.add('active');
});

// intersection reveal
const io = 'IntersectionObserver' in window ? new IntersectionObserver((es)=>{
  es.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('is-visible'); io.unobserve(e.target); }
  });
},{threshold:0.12}) : null;
document.querySelectorAll('.reveal').forEach(el=> io ? io.observe(el) : el.classList.add('is-visible'));

// hero particles
(function(){
  const c = document.getElementById('particles');
  if(!c) return;
  const ctx = c.getContext('2d');
  let w,h,pts=[];
  const resize=()=>{ w=c.width=window.innerWidth; h=c.height=window.innerHeight; pts=[...Array(60)].map(()=>({
    x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4
  })); };
  const step=()=>{
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle='rgba(0,255,209,0.5)';
    pts.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>w) p.vx*=-1;
      if(p.y<0||p.y>h) p.vy*=-1;
      ctx.beginPath(); ctx.arc(p.x,p.y,1.2,0,Math.PI*2); ctx.fill();
    });
    requestAnimationFrame(step);
  };
  window.addEventListener('resize',resize); resize(); step();
})();

// testimonial slider
(function(){
  const vp = document.querySelector('.ts-viewport');
  if(!vp) return;
  const slides = [...vp.querySelectorAll('.ts-slide')];
  let i=0;
  const render=()=>{ vp.style.transform=`translateX(${-i*100}%)`; vp.style.display='grid'; vp.style.gridTemplateColumns = `repeat(${slides.length}, 1fr)`; };
  render();
  document.querySelector('[data-next]')?.addEventListener('click', ()=>{ i=(i+1)%slides.length; render(); });
  document.querySelector('[data-prev]')?.addEventListener('click', ()=>{ i=(i-1+slides.length)%slides.length; render(); });
})();

// portfolio filter
(function(){
  const bar = document.querySelector('.filter-bar');
  const cards = document.querySelectorAll('.case-card');
  if(!bar) return;
  bar.addEventListener('click', (e)=>{
    const btn = e.target.closest('.filter-btn');
    if(!btn) return;
    bar.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('is-active'));
    btn.classList.add('is-active');
    const f = btn.dataset.filter;
    cards.forEach(card=>{
      if(f==='all'){ card.style.display='block'; return; }
      const cats = (card.dataset.cat || '').split(/\s+/);
      card.style.display = cats.includes(f) ? 'block' : 'none';
    });
  });
})();

// contact success modal (front-end only)
(function(){
  const form = document.getElementById('contact-form');
  const modal = document.getElementById('success-modal');
  if(!form || !modal) return;
  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    // Optional: send to Formspree; fallback to immediate success
    try{
      const res = await fetch(form.action, { method:'POST', body:new FormData(form), headers: { 'Accept':'application/json' }});
      if(!res.ok) throw new Error('Network');
    }catch(_){}
    modal.setAttribute('aria-hidden','false');
  });
  modal.querySelector('[data-close-modal]')?.addEventListener('click', ()=> modal.setAttribute('aria-hidden','true'));
  modal.addEventListener('click', (e)=>{ if(e.target === modal) modal.setAttribute('aria-hidden','true'); });
})();

// hero video play/pause toggle
document.querySelectorAll('.video-toggle').forEach(btn=>{
  const id = btn.getAttribute('data-video-target');
  const vid = document.querySelector(id);
  if(!vid) return;
  const set = (playing)=>{ btn.textContent = playing ? 'Pause Video' : 'Play Video'; btn.setAttribute('aria-pressed', String(playing)); };
  set(true);
  btn.addEventListener('click', ()=>{
    if(vid.paused){ vid.play(); set(true); }
    else { vid.pause(); set(false); }
  });
});
