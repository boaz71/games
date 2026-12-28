{
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;

  // Quiet clips: load and play only while on screen
  if (!calm) {
    const seen = new IntersectionObserver(list => list.forEach(({ target: v, isIntersecting }) => {
      if (!isIntersecting) return v.pause();
      if (!v.src) { v.src = v.dataset.src; v.addEventListener('playing', () => v.classList.add('on'), { once: true }); }
      v.play().catch(() => {});
    }), { threshold: .25 });
    document.querySelectorAll('video[data-src]').forEach(v => seen.observe(v));
  }

  // The line on the home page: every stop shows its world
  const hero = document.querySelector('.hero');
  if (hero) {
    const stops = [...hero.querySelectorAll('.board li')], pics = [...hero.querySelectorAll('.show img')], clip = hero.querySelector('.show video'), tag = hero.querySelector('.tag');
    let now = -1, touched = false, wait;
    const go = i => {
      if (i === now) return;
      now = i;
      const s = stops[i].dataset, set = (k, v) => hero.style.setProperty(k, v);
      set('--bg', s.bg); set('--ink', s.ink); set('--accent', s.accent); set('--on', s.on);
      set('--hero-bg', s.bg); set('--hero-accent', s.accent); set('--hero-on', s.on);
      const sw = stops[i].style.getPropertyValue('--sw'); set('--sw', sw); set('--hero-sw', sw);
      tag.querySelector('bdi').textContent = s.name; tag.querySelector('span').textContent = s.kind;
      stops.forEach((e, k) => e.classList.toggle('on', k === i));
      pics.forEach((p, k) => { if (k === i && !p.src) p.src = p.dataset.src; p.classList.toggle('on', k === i); });
      clip.classList.remove('on'); clip.pause(); clearTimeout(wait);
      if (s.loop && !calm) wait = setTimeout(() => { clip.src = `media/${s.id}/loop.mp4`; clip.play().catch(() => {}); }, 500);
    };
    clip.addEventListener('playing', () => clip.classList.add('on'));
    stops.forEach((e, i) => {
      const pick = () => { touched = true; go(i); };
      e.addEventListener('pointerenter', ev => ev.pointerType === 'mouse' && pick());
      e.addEventListener('focusin', pick);
    });
    go(0);
    if (!calm) setInterval(() => { if (!touched && !document.hidden && scrollY < innerHeight / 2) go((now + 1) % stops.length); }, 8000);
  }

  // Trailers and pictures open over the page
  const box = document.getElementById('film'), stage = document.getElementById('stage');
  const open = el => { stage.replaceChildren(el); box.showModal(); };
  document.addEventListener('click', e => {
    const film = e.target.closest('[data-film]'), shot = e.target.closest('[data-shot]');
    if (!(film || shot) || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    if (film) open(Object.assign(document.createElement('video'), { src: film.dataset.film, controls: true, autoplay: true, playsInline: true, ariaLabel: film.dataset.name }));
    else { const im = shot.querySelector('img'); open(Object.assign(document.createElement('img'), { src: shot.href, alt: im.alt })); }
  });
  box.addEventListener('click', e => { if (e.target === box || e.target.closest('.close')) box.close(); });
  box.addEventListener('close', () => stage.replaceChildren());
}
