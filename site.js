{
  const page = document.body.dataset.page;
  const nav = [
    ['suspenders.html', 'Pitter Suspenders', 'Can’t fall off'],
    ['stubby-boot.html', 'Stubby Boot', 'Dry, cool paws'],
    ['puddle-guard.html', 'Puddle Guard', 'Dry belly'],
    ['fit.html', 'Fit', 'On your dog']
  ];
  const logo = '<svg viewBox="0 0 44 28" aria-hidden="true"><rect x="3" y="5" width="36" height="12" fill="#fff"/><rect x="8" y="17" width="4" height="8" fill="#d6ff3d"/><rect x="15" y="17" width="4" height="8" fill="#d6ff3d"/><rect x="24" y="17" width="4" height="8" fill="#d6ff3d"/><rect x="31" y="17" width="4" height="8" fill="#d6ff3d"/></svg>';
  const top = document.createElement('header');
  top.className = 'top' + (document.body.dataset.solid ? ' always' : '');
  top.innerHTML = '<a class="logo" href="/">' + logo + 'Short Pitters</a>' +
    '<nav id="nav">' + nav.map(([h, t, s]) => '<a href="' + h + '"' + (page === h ? ' aria-current="page"' : '') + '><b>' + t + '</b><span>' + s + '</span></a>').join('') + '</nav>';
  document.body.prepend(top);

  const foot = document.createElement('footer');
  foot.innerHTML = '<div class="wrap"><div class="mark">Short Pitters</div><div class="fnav">' +
    nav.map(([h, t]) => '<a href="' + h + '">' + t + '</a>').join('') +
    '</div><span>Rain. Snow. Heat. Brooklyn, NY</span></div>';
  document.body.append(foot);


  const solid = () => top.classList.toggle('solid', scrollY > innerHeight * 0.6);
  addEventListener('scroll', solid, { passive: true }); solid();

  // videos play only on screen
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const vids = [...document.querySelectorAll('video')];
  vids.forEach(v => { v.muted = true; v.loop = true; v.playsInline = true; });
  if (!still) {
    const vo = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause();
    }), { threshold: 0.15 });
    vids.forEach(v => vo.observe(v));
  }

  // breed picker (fit page)
  const out = document.getElementById('pick');
  const chips = [...document.querySelectorAll('.chip')];
  chips.forEach(c => c.addEventListener('click', () => {
    chips.forEach(x => x.setAttribute('aria-pressed', 'false'));
    c.setAttribute('aria-pressed', 'true');
    if (out) out.innerHTML = c.dataset.boot + ' boots · ' + c.dataset.strap + ' harness<small>Typical ' + c.textContent.trim().toLowerCase() + '. Measure paw width to confirm.</small>';
  }));

  const sel = document.getElementById('breed');
  if (sel && out) sel.addEventListener('change', () => {
    const o = sel.selectedOptions[0];
    if (!o || !o.dataset.f) { out.textContent = ''; return; }
    const d = o.dataset;
    out.innerHTML = '';
    out.append(d.f === d.r ? (d.f === 'over P4' ? 'Over P4' : d.f + ' all round') : 'Front ' + d.f + ' · Rear ' + d.r);
    const sm = document.createElement('small');
    sm.textContent = [d.h ? 'Harness ' + d.h : '', d.n ? d.n.charAt(0).toUpperCase() + d.n.slice(1) + '.' : '', 'Measure to confirm.'].filter(Boolean).join(' · ');
    out.append(sm);
  });
}
