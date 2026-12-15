/* ===== v2: SMOOTH + INTERACTIVE ENHANCEMENTS ===== */
(function () {
  const ov = $('pmOverlay'), ct = $('pmContent'), pvTop = $('pvTop');
  if (pvTop) pvTop.addEventListener('click', () => ov.scrollTo({ top: 0, behavior: 'smooth' }));
  let lastRect = null, skipPop = false, pvIO = null, firstRender = true;

  // remember which card was clicked so the project page can grow out of it
  document.addEventListener('click', e => { const c = e.target.closest('.pr-row,.hw-card'); lastRect = c ? c.getBoundingClientRect() : null; }, true);
  const clip = r => r && r.bottom > 0 && r.top < innerHeight
    ? `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 10px)`
    : 'inset(46% 30% 46% 30% round 18px)';

  function build(p) {
    const kind = p.kind || 'project', sib = shown(kind), i = sib.findIndex(x => x.id === p.id), multi = sib.length > 1;
    const nx = sib[(i + 1) % sib.length], pv = sib[(i - 1 + sib.length) % sib.length];
    const imgs = p.images.map(s => `<img class="pv-r" src="${esc(s)}" alt="${esc(p.title)}" loading="lazy" onclick="openLightbox(this.src,this.alt)" />`).join('');
    const vid = videoEmbed(p.video), emb = vid ? `<div class="pm-embed pv-r">${vid}</div>` : '';
    const mdl = p.model ? `<div class="pm-embed pv-r"><model-viewer src="${esc(p.model)}" alt="3D model of ${esc(p.title)}" camera-controls auto-rotate shadow-intensity="1" environment-image="neutral"></model-viewer></div>` : '';
    const none = !imgs && !emb && !mdl ? `<div class="pm-noimg pv-r">${esc(p.icon || iconFor(p.cat))}</div>` : '';
    const cs = (p.caseStudy || []).filter(c => c.label && c.html).map(c => `<div class="pm-case-item"><b>${esc(c.label)}</b><p>${c.html}</p></div>`).join('');
    const link = safeUrl(p.link);
    const explore = p.explore ? `<a class="btn btn-outline-teal pf-sm" href="${esc(p.explore)}" target="_blank" rel="noopener">🧊 Explore in 3D</a>` : '';
    const meta = [p.client && [kind === 'certificate' ? 'Issuer' : 'Client', p.client], p.year && ['Year', p.year], p.cat && ['Category', p.cat]].filter(Boolean).map(m => `<div><span>${m[0]}</span>${esc(m[1])}</div>`).join('');
    const cta = isOwner() ? `<button class="btn btn-ghost pf-sm" onclick="closeProject();openEditor('${p.id}')">✎ Edit</button>` : (kind === 'certificate' ? '' : `<button class="btn btn-primary pf-sm" onclick="closeProject();showPage('contact')">Start a similar project</button>`);
    return `<div class="pv-in">
      <div class="pv-bar"><button type="button" onclick="closeProject()">← <span class="pv-back-t">Back</span></button><div class="pv-bt">${esc(p.title)}</div>
        <div class="pv-nav">${multi ? `<button type="button" title="Previous (←)" onclick="pvGo('${pv.id}')">←</button><button type="button" title="Next (→)" onclick="pvGo('${nx.id}')">→</button>` : ''}<button type="button" title="Close (Esc)" onclick="closeProject()">✕</button></div>
        </div>
      <div class="pv-hero"><div class="pv-cat">${esc(p.cat)}</div><h2 class="pv-title">${esc(p.title)}</h2><div class="pv-sub">${esc((p.sub || '').replace(/ · /g, ' • '))}</div></div>
      <div class="pv-stack">${imgs}${emb}${mdl}${none}</div>
      <div class="pv-main"><div><p class="pm-desc">${esc(p.desc)}</p>${p.result ? `<div class="pm-result">${esc(p.result)}</div>` : ''}${cs ? `<div class="pm-case">${cs}</div>` : ''}</div>
        <aside class="pv-side">${meta ? `<div class="pm-meta">${meta}</div>` : ''}<div class="project-tags">${p.tags.map(t => `<span class="project-tag">${esc(t)}</span>`).join('')}</div>
        <div class="pm-foot">${link ? `<a class="btn btn-outline-teal pf-sm" href="${esc(link)}" target="_blank" rel="noopener">${esc(p.linkLabel || 'View project')} ↗</a>` : ''}${explore}${cta}</div></aside></div>
      ${multi ? `<button type="button" class="pv-next" onclick="pvGo('${nx.id}')"><div><span>Next ${kind}</span><b>${esc(nx.title)}</b></div><i>→</i></button>` : ''}</div>`;
  }

  function watch() {
    // progress ring on the back-to-top button: fills as the project page scrolls, button shows after a short scroll
    const ring = pvTop && pvTop.querySelector('.btt-bar');
    const upd = () => {
      const pct = Math.min(1, Math.max(0, ov.scrollTop / Math.max(1, ov.scrollHeight - ov.clientHeight)));
      if (ring) ring.style.strokeDashoffset = 100 - pct * 100;
      if (pvTop) pvTop.classList.toggle('visible', ov.scrollTop > 400);
    };
    ov.onscroll = upd; upd();
    if (pvIO) pvIO.disconnect();
    pvIO = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); pvIO.unobserve(x.target); } }), { root: ov, threshold: .06, rootMargin: '0px 0px -5% 0px' });
    ct.querySelectorAll('.pv-r').forEach(el => pvIO.observe(el));
  }

  window.showModal = function (p) {
    if (window.__loadModelViewerLib) window.__loadModelViewerLib();
    const wasOpen = ov.classList.contains('open');
    ct.innerHTML = build(p); ov.style.scrollBehavior = 'auto'; ov.scrollTop = 0; ov.style.scrollBehavior = '';
    if (!wasOpen) {
      ov.style.transition = 'none'; ov.style.clipPath = clip(lastRect); void ov.offsetWidth; ov.style.transition = '';
      ov.classList.add('open'); ov.style.clipPath = 'inset(0px round 0px)';
      document.body.style.overflow = 'hidden';
      try { history.pushState({ pv: p.id }, '', '#project-' + p.id); } catch (e) {}
    } else { try { history.replaceState({ pv: p.id }, '', '#project-' + p.id); } catch (e) {} }
    watch();
  };
  function hide() {
    if (!ov.classList.contains('open')) return;
    ov.classList.remove('open'); ov.onscroll = null; if (pvTop) pvTop.classList.remove('visible'); ov.style.clipPath = clip(lastRect);
    document.body.style.overflow = '';
    setTimeout(() => { if (!ov.classList.contains('open')) ct.innerHTML = ''; }, 750);
  }
  window.closeProject = function () {
    if (!ov.classList.contains('open')) return;
    hide();
    try { if (history.state && history.state.pv) { skipPop = true; history.back(); } } catch (e) {}
  };
  window.pvGo = id => { const p = list().find(x => x.id === id); if (p) showModal(p); };
  addEventListener('popstate', () => { if (skipPop) { skipPop = false; return; } hide(); });
  document.addEventListener('keydown', e => {
    if (!ov.classList.contains('open') || $('imgLightbox').classList.contains('active') || $('edOverlay').classList.contains('open')) return;
    const cur = (history.state && history.state.pv) || '', k = e.key;
    if (k !== 'ArrowRight' && k !== 'ArrowLeft') return;
    const nav = ct.querySelectorAll('.pv-nav button[onclick^="pvGo"]'); if (nav.length === 2) nav[k === 'ArrowRight' ? 1 : 0].click();
  });

  // ----- scroll reveal + cursor spotlight, re-applied after every render -----
  const rvIO = new IntersectionObserver(es => es.forEach((x, i) => {
    if (!x.isIntersecting) return; x.target.style.setProperty('--d', (i % 4) * .08 + 's'); x.target.classList.add('in'); rvIO.unobserve(x.target);
  }), { threshold: .08, rootMargin: '0px 0px -6% 0px' });
  function tag() {
    document.querySelectorAll('.pr-row,.hw-card,.section-label,.section-title,.section-desc,.pj-hero,.pj-foot,.cta-inner').forEach(el => { if (!el.classList.contains('rv')) { el.classList.add('rv'); rvIO.observe(el); } });
    document.querySelectorAll('.pr-row,.hw-card,.why-card,.highlight-item,.skills-card,.exp-alt-card,.edu-alt-card').forEach(el => el.classList.add('spot'));
  }
  const _rk = renderKind, _ra = renderAll;
  window.renderKind = function (k) { _rk(k); tag(); };
  window.renderAll = function () {
    _ra(); tag();
    if (firstRender) { firstRender = false; const m = location.hash.match(/^#project-(.+)$/); if (m) { lastRect = null; const p = list().find(x => x.id === m[1]); if (p) { try { history.replaceState({ pv: p.id }, '', location.hash); } catch (e) {} showModal(p); } } }
  };
  tag();

  document.addEventListener('pointermove', e => {
    const c = e.target.closest && e.target.closest('.spot');
    if (c) { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); }
    const b = matchMedia('(hover:hover)').matches && e.target.closest && e.target.closest('.btn-primary');
    if (b) { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .15}px,${(e.clientY - r.top - r.height / 2) * .25 - 2}px)`; }
  }, { passive: true });
  document.addEventListener('pointerout', e => { const b = e.target.closest && e.target.closest('.btn-primary'); if (b && !b.contains(e.relatedTarget)) b.style.transform = ''; });

  // hero portrait follows the cursor
  const hero = document.querySelector('.hero'), ring = document.querySelector('.hero-avatar-ring');
  if (hero && ring && matchMedia('(hover:hover)').matches) {
    hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); ring.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 14 + 'deg'); ring.style.setProperty('--rx', -((e.clientY - r.top) / r.height - .5) * 14 + 'deg'); }, { passive: true });
    hero.addEventListener('pointerleave', () => { ring.style.setProperty('--rx', '0deg'); ring.style.setProperty('--ry', '0deg'); });
  }

  // animated counters
  window.animateCounters = els => els.forEach(el => {
    if (el.dataset.counted) return; el.dataset.counted = '1';
    const t = parseFloat(el.dataset.target), s = el.dataset.suffix || '', d = parseInt(el.dataset.decimals || '0', 10), t0 = performance.now();
    (function f(n) { const k = Math.min(1, (n - t0) / 1400); el.textContent = (t * (1 - Math.pow(1 - k, 3))).toFixed(d) + s; if (k < 1) requestAnimationFrame(f); })(t0);
  });
})();
