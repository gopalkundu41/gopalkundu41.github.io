  // ===== PROJECT SHOWCASE (data-driven; owner can edit everything) =====
  // Visitors see the published list (data/projects.json, or SEED_PROJECTS if that file is absent).
  // Owner (open  yoursite/#manage  once) edits a private draft in this browser, then downloads projects.json to publish.
  const SEED_PROJECTS = [{"id": "seed-1", "title": "Complete Bicycle 3D Model in SolidWorks", "cat": "Bicycle & Frames", "client": "Global clients", "sub": "Full Assembly · Bicycle Design", "desc": "Full bike assembly from frame to finishing — frame, fork, drivetrain, wheels, and all hardware. Delivered with individual part files, BOM, and full 2D manufacturing documentation.", "result": "Factory-ready files; client returned for 3 further iterations", "tags": ["SolidWorks", "Full Assembly", "2D Drawings", "BOM"], "images": ["assets/images/projects/project-1.webp"], "badge": "Featured", "bg": "", "icon": "", "model": "", "explore": "model-viewer.html", "caseStudy": [{"label": "Problem", "html": "Client needed a complete, accurate bicycle frame model to pitch to manufacturers — existing sketches were inconsistent and not production-ready."}, {"label": "Solution", "html": "Delivered a fully parametric SolidWorks assembly with 2D manufacturing drawings, GD&amp;T, and BOM documentation."}, {"label": "Result", "html": "<strong>Factory accepted files directly.<\/strong> Client returned for 3 further iterations. Rated ★★★★★"}], "featured": true, "hidden": false, "year": "", "video": "assets/video/project-1-animation.mp4", "link": ""}, {"id": "seed-2", "title": "3D Bicycle Part Design in SolidWorks", "cat": "Components & Parts", "client": "Bike component supplier", "sub": "3D Modelling · Component Design", "desc": "Precision 3D part modelling for bicycle components — stems, forks, handlebars, derailleurs, hubs. Every part modelled to exact client specs with full parametric design for manufacturing handoff.", "result": "15 parts delivered in 5 days — zero revisions required", "tags": ["SolidWorks", "3D Parts", "Parametric", "Bicycle Components"], "images": [], "badge": "Popular", "bg": "linear-gradient(135deg,#070a12,#0d1220)", "icon": "⚙️", "model": "", "explore": "", "caseStudy": [{"label": "Problem", "html": "Bike component supplier needed individual part files for a complete component catalogue — modelled to exact dimensional specs."}, {"label": "Solution", "html": "Precision 3D part modelling for stems, forks, handlebars, derailleurs, and hubs — all parametric for easy customisation."}, {"label": "Result", "html": "<strong>15 part files delivered in 5 days.<\/strong> All accepted without revision. ★★★★★"}], "featured": true, "hidden": false, "year": "", "video": "assets/video/project-2-animation.mp4", "link": ""}, {"id": "seed-3", "title": "Full BMX Bike 3D Model in SolidWorks", "cat": "Bicycle & Frames", "client": "Canada", "sub": "Full Assembly · BMX Design", "desc": "Complete BMX bike assembly including frame, fork, wheels, drivetrain, and finishing components. Clients receive BOM-ready SolidWorks assembly + individual part files + photorealistic renders.", "result": "Renders used directly in client's crowdfunding pitch", "tags": ["SolidWorks", "BMX", "Rendering", "BOM"], "images": ["assets/images/projects/project-2.webp"], "badge": "", "bg": "", "icon": "", "model": "", "explore": "", "caseStudy": [{"label": "Problem", "html": "BMX brand needed a fully detailed 3D model for product visualisation, factory communication, and investor presentations."}, {"label": "Solution", "html": "Complete BMX assembly — frame, fork, wheels, drivetrain — with photorealistic renders and full BOM-ready structure."}, {"label": "Result", "html": "<strong>Renders used in crowdfunding pitch.<\/strong> Client became a repeat customer. ★★★★★"}], "featured": true, "hidden": false, "year": "", "video": "", "link": ""}, {"id": "seed-4", "title": "Custom Road Bicycle Frame — Multi-Iteration Project", "cat": "Bicycle & Frames", "client": "Sweden", "sub": "Client Project · Sweden", "desc": "Ongoing collaboration with a Swedish bicycle brand delivering iterative frame geometry updates — tube profiles, wall modifications, and re-drafted 2D manufacturing sheets across 6 project milestones.", "result": "6 iterations delivered on schedule; partnership ongoing", "tags": ["SolidWorks", "Frame Geometry", "Iterative Design", "2D Drawings"], "images": [], "badge": "Repeat Client", "bg": "linear-gradient(135deg,#1a1510,#2a2015)", "icon": "🏁", "model": "", "explore": "", "caseStudy": [{"label": "Problem", "html": "Swedish client needed iterative frame geometry updates across multiple milestones — previous designer produced files that required constant re-work."}, {"label": "Solution", "html": "Delivered fully parametric frames so geometry changes only required parameter inputs — no full remodel needed per iteration."}, {"label": "Result", "html": "<strong>6 design iterations delivered on schedule.<\/strong> Client partnership ongoing. ★★★★★"}], "featured": false, "hidden": false, "year": "", "video": "", "link": ""}, {"id": "seed-5", "title": "Full Custom Frame to Client Specs — Production Ready", "cat": "Bicycle & Frames", "client": "Slovakia", "sub": "Client Project · Slovakia", "desc": "Custom bicycle frame designed exactly to manufacturer specifications — delivered in 3 weeks with parametric SolidWorks model, complete 2D drawings, and manufacturing documentation for direct factory submission.", "result": "Delivered 2 days early; factory submitted files directly", "tags": ["SolidWorks", "Production Ready", "GD&T", "Fast Delivery"], "images": [], "badge": "", "bg": "linear-gradient(135deg,#100a1a,#1e1530)", "icon": "🔩", "model": "", "explore": "", "caseStudy": [{"label": "Problem", "html": "Slovakia-based manufacturer needed a custom frame built to exact specs in 3 weeks for a trade show deadline."}, {"label": "Solution", "html": "Full parametric SolidWorks model + complete 2D drawings + manufacturing documentation packaged for direct factory submission."}, {"label": "Result", "html": "<strong>Delivered 2 days early.<\/strong> Files submitted to factory without modification. ★★★★★"}], "featured": false, "hidden": false, "year": "", "video": "", "link": ""}, {"id": "seed-6", "title": "SolidWorks CAD Consulting & Design Support", "cat": "Consulting", "client": "Retainer clients", "sub": "Consultation & Retainer", "desc": "On-demand CAD engineering support — SolidWorks modelling, design troubleshooting, assembly review, and technical direction for clients developing their own projects. One-off or ongoing retainer.", "result": "3 clients on ongoing retainer; avg. 6+ month engagements", "tags": ["SolidWorks", "Consulting", "Retainer", "Hourly"], "images": [], "badge": "", "bg": "linear-gradient(135deg,#071428,#0d1c36)", "icon": "📐", "model": "", "explore": "", "caseStudy": [{"label": "Problem", "html": "Startup needed flexible CAD engineering support without committing to a full-time hire — complex SolidWorks work on-demand."}, {"label": "Solution", "html": "Hourly retainer for SolidWorks modelling, design troubleshooting, assembly review, and technical direction."}, {"label": "Result", "html": "<strong>3 clients on ongoing retainer.<\/strong> Average engagement: 6+ months. ★★★★★"}], "featured": false, "hidden": false, "year": "", "video": "", "link": ""}];
  const SEED_CERTS = [{"id": "cert-1", "kind": "certificate", "title": "SOLIDWORKS Certified Professional (CSWP)", "cat": "Professional", "client": "Dassault Systèmes", "year": "2022", "sub": "Dassault Systèmes · 2022", "desc": "SOLIDWORKS Certified Professional (CSWP) — verified credential issued by Dassault Systèmes in 2022.", "result": "", "tags": ["SOLIDWORKS", "Verified", "Dassault Systèmes"], "images": ["assets/images/certificates/cert-1.webp"], "badge": "✓ Verified", "bg": "", "icon": "🎓", "model": "", "explore": "", "video": "", "link": "", "caseStudy": [], "featured": false, "hidden": false}, {"id": "cert-2", "kind": "certificate", "title": "3DEXPERIENCE SOLIDWORKS Associate", "cat": "Associate", "client": "Dassault Systèmes", "year": "2022", "sub": "Dassault Systèmes · 2022", "desc": "3DEXPERIENCE SOLIDWORKS Associate — verified credential issued by Dassault Systèmes in 2022.", "result": "", "tags": ["3DEXPERIENCE", "Verified", "Dassault Systèmes"], "images": ["assets/images/certificates/cert-2.webp"], "badge": "✓ Verified", "bg": "", "icon": "🎓", "model": "", "explore": "", "video": "", "link": "", "caseStudy": [], "featured": false, "hidden": false}, {"id": "cert-3", "kind": "certificate", "title": "SOLIDWORKS Design Associate (CSWA)", "cat": "Associate", "client": "Dassault Systèmes", "year": "2022", "sub": "Dassault Systèmes · 2022", "desc": "SOLIDWORKS Design Associate (CSWA) — verified credential issued by Dassault Systèmes in 2022.", "result": "", "tags": ["SOLIDWORKS", "Verified", "Dassault Systèmes"], "images": ["assets/images/certificates/cert-3.webp"], "badge": "✓ Verified", "bg": "", "icon": "🎓", "model": "", "explore": "", "video": "", "link": "", "caseStudy": [], "featured": false, "hidden": false}, {"id": "cert-4", "kind": "certificate", "title": "SOLIDWORKS Sheet Metal Professional", "cat": "Professional", "client": "Dassault Systèmes", "year": "2022", "sub": "Dassault Systèmes · 2022", "desc": "SOLIDWORKS Sheet Metal Professional — verified credential issued by Dassault Systèmes in 2022.", "result": "", "tags": ["SOLIDWORKS", "Verified", "Dassault Systèmes"], "images": ["assets/images/certificates/cert-4.webp"], "badge": "✓ Verified", "bg": "", "icon": "🎓", "model": "", "explore": "", "video": "", "link": "", "caseStudy": [], "featured": false, "hidden": false}, {"id": "cert-5", "kind": "certificate", "title": "SOLIDWORKS Weldments Professional", "cat": "Professional", "client": "Dassault Systèmes", "year": "2025", "sub": "Dassault Systèmes · 2025", "desc": "SOLIDWORKS Weldments Professional — verified credential issued by Dassault Systèmes in 2025.", "result": "", "tags": ["SOLIDWORKS", "Verified", "Dassault Systèmes"], "images": ["assets/images/certificates/cert-5.webp"], "badge": "✓ Verified", "bg": "", "icon": "🎓", "model": "", "explore": "", "video": "", "link": "", "caseStudy": [], "featured": false, "hidden": false}, {"id": "cert-6", "kind": "certificate", "title": "SOLIDWORKS Surfacing Professional", "cat": "Professional", "client": "Dassault Systèmes", "year": "2022", "sub": "Dassault Systèmes · 2022", "desc": "SOLIDWORKS Surfacing Professional — verified credential issued by Dassault Systèmes in 2022.", "result": "", "tags": ["SOLIDWORKS", "Verified", "Dassault Systèmes"], "images": ["assets/images/certificates/cert-6.webp"], "badge": "✓ Verified", "bg": "", "icon": "🎓", "model": "", "explore": "", "video": "", "link": "", "caseStudy": [], "featured": false, "hidden": false}, {"id": "cert-7", "kind": "certificate", "title": "SOLIDWORKS Drawing Tools Professional", "cat": "Professional", "client": "Dassault Systèmes", "year": "2025", "sub": "Dassault Systèmes · 2025", "desc": "SOLIDWORKS Drawing Tools Professional — verified credential issued by Dassault Systèmes in 2025.", "result": "", "tags": ["SOLIDWORKS", "Verified", "Dassault Systèmes"], "images": ["assets/images/certificates/cert-7.webp"], "badge": "✓ Verified", "bg": "", "icon": "🎓", "model": "", "explore": "", "video": "", "link": "", "caseStudy": [], "featured": false, "hidden": false}];
  const $ = id => document.getElementById(id);
  const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const ICONS = {'Bicycle & Frames':'🚲','Components & Parts':'⚙️','Consulting':'📐'};
  const iconFor = c => ICONS[c] || '🛠️';
  const safeUrl = u => /^(https?:\/\/|mailto:)/i.test(u || '') ? u : '';
  const isOwner = () => { try { return localStorage.getItem('gk_owner') === '1'; } catch (e) { return false; } };
  const clone = o => JSON.parse(JSON.stringify(o));
  const idb = {
    db: null,
    open() { return this.db ? Promise.resolve(this.db) : new Promise((res, rej) => { const r = indexedDB.open('gk_portfolio', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => { this.db = r.result; res(r.result); }; r.onerror = () => rej(r.error); }); },
    async get(k) { try { const db = await this.open(); return await new Promise((res, rej) => { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); } catch (e) { return undefined; } },
    async set(k, v) { const db = await this.open(); return new Promise((res, rej) => { const t = db.transaction('kv', 'readwrite'); t.objectStore('kv').put(v, k); t.oncomplete = () => res(true); t.onerror = () => rej(t.error); }); },
    async del(k) { try { const db = await this.open(); db.transaction('kv', 'readwrite').objectStore('kv').delete(k); } catch (e) {} }
  };
  let published = clone(SEED_PROJECTS.concat(SEED_CERTS)), draft = null, activeCat = { project: 'All', certificate: 'All' }, edId = null, edKind = 'project', edImgs = [];
  const list = () => (isOwner() && draft) ? draft : published;
  const shown = k => list().filter(p => (p.kind || 'project') === (k || 'project') && (isOwner() || !p.hidden));
  const norm = p => { p.id = p.id || 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); p.tags = p.tags || []; p.images = p.images || []; p.caseStudy = p.caseStudy || []; p.cat = p.cat || 'Other'; p.kind = p.kind || 'project'; return p; };
  // Older projects.json / drafts have no 'kind' field: give them the certificate list too.
  const ensureCerts = a => { if (a && !a.some(p => p.kind)) a.push(...clone(SEED_CERTS)); return a; };

  // ---------- rendering ----------
  const CUBE = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.8l8 4.4v9.6l-8 4.4-8-4.4V7.2z"/><path d="M4 7.2l8 4.4 8-4.4M12 11.6v9.6"/></svg>';
  function adminHTML(p) { return isOwner() ? `<div class="card-admin"><button title="Edit" onclick="openEditor('${p.id}')">✎ Edit</button><button title="Move up" onclick="moveProject('${p.id}',-1)">▲</button><button title="Move down" onclick="moveProject('${p.id}',1)">▼</button><button title="Duplicate" onclick="dupProject('${p.id}')">⧉</button><button title="${p.hidden ? 'Show' : 'Hide'}" onclick="hideProject('${p.id}')">${p.hidden ? '🙈' : '👁'}</button><button class="del" title="Delete" onclick="deleteProject('${p.id}')">🗑</button></div>` : ''; }
  function isBicycleProject(p) {
    return p.kind !== 'certificate' && /\b(bicycle|bike|bmx|e-?bike)\b/i.test([p.title, p.sub, p.cat, ...(p.tags || [])].join(' '));
  }
  function tileHTML(p, i, arr) {
    const n = p.images.length, cover = p.images[0], pad = x => String(x).padStart(2, '0');
    const main = cover ? `<img class="pr-main-img" src="${esc(cover)}" alt="${esc(p.title)}" loading="lazy" />` : `<div class="pr-ph" style="background:${esc(p.bg || 'linear-gradient(135deg,#070a12,#0d1220)')}"><span>${esc(p.icon || iconFor(p.cat))}</span></div>`;
    const th = p.images.slice(0, 4).map((src, k) => `<button type="button" class="pr-thumb${k === 0 ? ' on' : ''}" onclick="prSwap(this)" onmouseenter="prSwap(this)" aria-label="Image ${k + 1}"><img src="${esc(src)}" alt="" loading="lazy" />${k === 3 && n > 4 ? `<span class="pr-more">+${n - 4}</span>` : ''}</button>`).join('');
    const admin = adminHTML(p);
    const tools = p.tags.slice(0, 3).map(t => `<span class="pr-tool">${CUBE}${esc(t)}</span>`).join('');
    return `<article class="pr-row${p.hidden ? ' is-hidden' : ''}${p.kind === 'certificate' ? ' is-cert' : ''}" data-id="${p.id}" data-cat="${esc(p.cat)}">${admin}
      <div class="pr-media${n > 1 ? '' : ' no-thumbs'}"><div class="pr-main">${main}<span class="pr-count">${pad(i + 1)} / ${pad(arr.length)}</span>${p.badge ? `<span class="pr-badge">${esc(p.badge)}</span>` : ''}${p.hidden ? '<span class="pr-badge hid">Hidden</span>' : ''}</div>${n > 1 ? `<div class="pr-thumbs">${th}</div>` : ''}</div>
      <div class="pr-info"><div class="pr-cat">${esc(p.cat)}</div><h3 class="pr-title">${esc(p.title)}</h3><div class="pr-sub">${esc((p.sub || p.client || '').replace(/ · /g, ' • '))}</div>
      <p class="pr-desc">${esc(p.desc)}</p><div class="pr-tools">${tools}</div><button type="button" class="pr-view">${p.kind === 'certificate' ? 'View Certificate' : 'View Project'} <span>→</span></button></div></article>`;
  }
  function prSwap(btn) {
    const row = btn.closest('.pr-row'), p = list().find(x => x.id === row.dataset.id), k = [...btn.parentNode.children].indexOf(btn);
    const img = row.querySelector('.pr-main-img'); if (img && p && p.images[k]) img.src = p.images[k];
    btn.parentNode.querySelectorAll('.pr-thumb').forEach(t => t.classList.toggle('on', t === btn));
  }
  // ---------- certificates: filters + cards (click opens the full certificate viewer) ----------
  // Official credential logos, embedded so they show wherever the page is opened (files live in assets/images/certificates/badges/)
  const CERT_LOGOS = [
    [/3DEXPERIENCE/i, 'assets/images/certificates/badges/3dexperience-associate.webp'],
    [/\(CSWP\)|Design Professional/i, 'assets/images/certificates/badges/cswp-design-professional.webp'],
    [/\(CSWA\)|Design Associate/i, 'assets/images/certificates/badges/cswa-design-associate.webp'],
    [/Sheet Metal/i, 'assets/images/certificates/badges/sheet-metal-professional.webp'],
    [/Weldments/i, 'assets/images/certificates/badges/weldments-professional.webp'],
    [/Surfacing/i, 'assets/images/certificates/badges/surfacing-professional.webp'],
    [/Drawing Tools/i, 'assets/images/certificates/badges/drawing-tools-professional.webp']
  ];
  const certLogo = p => { const m = CERT_LOGOS.find(([re]) => re.test(p.title || '')); return m ? m[1] : ''; };
  function badgeHTML(p, s) {
    const logo = p.badgeImg || certLogo(p);
    if (logo) return `<img class="cf-badge own" src="${esc(logo)}" alt="${esc(p.title)} badge" style="--s:${s}px" />`;
    const crop = p.images[0];
    return crop ? `<span class="cf-badge" style="--s:${s}px;--img:url('${esc(crop)}')"></span>` : `<span class="cf-badge ph" style="--s:${s}px">${esc(p.icon || '🎓')}</span>`;
  }
  const certSkills = p => (p.tags || []).filter(x => !/^verified$/i.test(x) && x !== p.client);
  function renderCerts() {
    const vis = shown('certificate');
    const cats = ['All', ...new Set(vis.map(p => p.cat).filter(Boolean))];
    if (!cats.includes(activeCat.certificate)) activeCat.certificate = 'All';
    $('cfChips').innerHTML = cats.map(c => { const n = c === 'All' ? vis.length : vis.filter(p => p.cat === c).length; return `<button type="button" class="pf-chip${c === activeCat.certificate ? ' active' : ''}" onclick="setCat('certificate',this.dataset.c)" data-c="${esc(c)}">${esc(c)} (${n})</button>`; }).join('');
    renderCertGrid();
  }
  function renderCertGrid() {
    const vis = shown('certificate'), q = ($('cfSearch').value || '').toLowerCase().trim(), cat = activeCat.certificate;
    const f = vis.filter(p => (cat === 'All' || p.cat === cat) && (!q || [p.title, p.cat, p.client, p.year, p.desc, (p.tags || []).join(' ')].join(' ').toLowerCase().includes(q)));
    $('certGrid').innerHTML = f.map(p => {
      const sk = certSkills(p).slice(0, 3);
      return `<article class="cf-card${p.hidden ? ' is-hidden' : ''}" data-id="${p.id}" tabindex="0">${adminHTML(p)}
        ${badgeHTML(p, 118)}
        <div class="cf-card-meta">${esc(p.cat)}${p.year ? ' • ' + esc(p.year) : ''}</div>
        <h4 class="cf-card-title">${esc(p.title)}</h4>
        <div class="cf-card-sub">${esc(p.client || '')}</div>
        ${sk.length ? `<div class="cf-chips">${sk.map(x => `<span>${esc(x)}</span>`).join('')}</div>` : ''}
        <div class="cf-card-foot"><span class="cf-ver">${esc(p.badge || '✓ Verified')}</span><span class="cf-open">View Certificate ↗</span></div></article>`;
    }).join('') || '<p class="pf-empty">No certificates match your search.</p>';
    $('cfCount').innerHTML = `<span>Active Certification Count</span><strong>${f.length} Verified Credential${f.length === 1 ? '' : 's'}</strong>`;
  }
  $('certGrid').addEventListener('click', e => {
    if (e.target.closest('.card-admin')) return;
    const c = e.target.closest('.cf-card'); if (c) openById(c.dataset.id);
  });
  $('certGrid').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList.contains('cf-card')) openById(e.target.dataset.id); });
  const KINDS = {
    project: { grid: 'projectsGrid', chips: 'pfChips', search: 'pfSearch', count: 'pfCount', noun: 'project', empty: 'No projects yet.' },
    certificate: { grid: 'certGrid', chips: 'cfChips', search: 'cfSearch', count: 'cfCount', noun: 'certificate', empty: 'No certificates yet.' }
  };
  function renderAll() {
    document.body.classList.toggle('owner', isOwner());
    Object.keys(KINDS).forEach(renderKind); renderHome(); renderOwnerBar();
  }
  function renderKind(kind) {
    if (kind === 'certificate') { renderCerts(); return; }
    const K = KINDS[kind], vis = shown(kind);
    $(K.grid).innerHTML = vis.map(tileHTML).join('') || `<p class="pf-empty">${K.empty}${isOwner() ? ' Use the “＋ New” button above.' : ''}</p>`;
    const cats = ['All', ...new Set(vis.map(p => p.cat).filter(Boolean))];
    if (!cats.includes(activeCat[kind])) activeCat[kind] = 'All';
    $(K.chips).innerHTML = cats.map(c => `<button type="button" class="pf-chip${c === activeCat[kind] ? ' active' : ''}" onclick="setCat('${kind}',this.dataset.c)" data-c="${esc(c)}">${esc(c)}</button>`).join('');
    applyFilters(kind);
  }
  function setCat(kind, c) { activeCat[kind] = c; renderKind(kind); }
  function applyFilters(kind) {
    if (!kind) { Object.keys(KINDS).forEach(applyFilters); return; }
    if (kind === 'certificate') { renderCertGrid(); return; }
    const K = KINDS[kind], q = ($(K.search).value || '').toLowerCase().trim(); let n = 0;
    document.querySelectorAll('#' + K.grid + ' .pr-row').forEach(c => {
      const p = list().find(x => x.id === c.dataset.id) || {};
      const hay = (c.textContent + ' ' + (p.tags || []).join(' ') + ' ' + (p.desc || '')).toLowerCase();
      const ok = (activeCat[kind] === 'All' || c.dataset.cat === activeCat[kind]) && (!q || hay.includes(q));
      c.style.display = ok ? '' : 'none'; if (ok) n++;
    });
    $(K.count).textContent = n + ' ' + K.noun + (n === 1 ? '' : 's');
  }
  function renderHome() {
    if (!$('homeWork')) return;
    const l = shown('project'), pick = [...l.filter(p => p.featured), ...l.filter(p => !p.featured)].slice(0, 3);
    $('homeWork').innerHTML = pick.map(p => `<button type="button" class="hw-card" onclick="openById('${p.id}')"><div class="hw-thumb">${p.images[0] ? `<img src="${esc(p.images[0])}" alt="${esc(p.title)}" loading="lazy" />` : esc(p.icon || iconFor(p.cat))}</div><div class="hw-body"><div class="hw-cat">${esc(p.cat)}</div><div class="hw-title">${esc(p.title)}</div></div></button>`).join('');
  }

  // ---------- project view ----------
  function videoEmbed(u) {
    let m;
    if ((m = (u || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/))) return `<iframe src="https://www.youtube.com/embed/${m[1]}" allowfullscreen loading="lazy" title="Project video"></iframe>`;
    if ((m = (u || '').match(/vimeo\.com\/(\d+)/))) return `<iframe src="https://player.vimeo.com/video/${m[1]}" allowfullscreen loading="lazy" title="Project video"></iframe>`;
    if (/\.(mp4|webm)(\?|$)/i.test(u || '')) return `<video src="${esc(u)}" controls></video>`;
    return '';
  }
  function openById(id) { const p = list().find(x => x.id === id); if (p) showModal(p); }
  function showModal(p) {
    if (window.__loadModelViewerLib) window.__loadModelViewerLib();
    const imgs = p.images.map(src => `<img src="${esc(src)}" alt="${esc(p.title)}" loading="lazy" onclick="openLightbox(this.src,this.alt)" />`).join('');
    const vid = videoEmbed(p.video) ? `<div class="pm-embed">${videoEmbed(p.video)}</div>` : '';
    const mdl = p.model ? `<div class="pm-embed"><model-viewer src="${esc(p.model)}" alt="3D model of ${esc(p.title)}" camera-controls auto-rotate shadow-intensity="1" environment-image="neutral"></model-viewer></div>` : '';
    const none = !imgs && !vid && !mdl ? `<div class="pm-noimg">${esc(p.icon || iconFor(p.cat))}</div>` : '';
    const cs = (p.caseStudy || []).filter(c => c.label && c.html).map(c => `<div class="pm-case-item"><b>${esc(c.label)}</b><p>${c.html}</p></div>`).join('');
    const link = safeUrl(p.link), explore = p.explore ? `<a class="btn btn-outline-teal pf-sm" href="${esc(p.explore)}" target="_blank" rel="noopener">🧊 Explore in 3D</a>` : '';
    const projectCta = p.kind === 'certificate' ? '' : isBicycleProject(p)
      ? '<button type="button" class="btn btn-primary pf-sm" onclick="window.location.assign(\'https://gopalkundu.com/bicycle-cad-design\')">Start a similar project</button>'
      : '<button class="btn btn-primary pf-sm" onclick="closeProject();showPage(\'contact\')">Start a similar project</button>';
    const meta = [p.client && [p.kind === 'certificate' ? 'Issuer' : 'Client', p.client], p.year && ['Year', p.year], p.cat && ['Category', p.cat]].filter(Boolean).map(m => `<div><span>${m[0]}</span>${esc(m[1])}</div>`).join('');
    $('pmContent').innerHTML = `
      <div class="pm-head"><h3 class="pm-title">${esc(p.title)}</h3>
        <div class="pm-owner"><span class="pm-avatar">GK</span><div><div class="pm-owner-name">Gopal Kundu</div><div class="pm-owner-sub">${esc(p.sub || p.cat)}</div></div>
        ${isOwner() ? `<button class="btn btn-ghost pf-sm pm-owner-cta" onclick="closeProject();openEditor('${p.id}')">✎ Edit</button>` : `<button class="btn btn-primary pf-sm pm-owner-cta" onclick="closeProject();showPage('contact')">Contact Me</button>`}</div></div>
      <div class="pm-stack">${imgs}${vid}${mdl}${none}</div>
      <div class="pm-body">${meta ? `<div class="pm-meta">${meta}</div>` : ''}<p class="pm-desc">${esc(p.desc)}</p>
        ${p.result ? `<div class="pm-result">${esc(p.result)}</div>` : ''}${cs ? `<div class="pm-case">${cs}</div>` : ''}
        <div class="project-tags">${p.tags.map(t => `<span class="project-tag">${esc(t)}</span>`).join('')}</div>
        <div class="pm-foot">${link ? `<a class="btn btn-outline-teal pf-sm" href="${esc(link)}" target="_blank" rel="noopener">${esc(p.linkLabel || 'View project')} ↗</a>` : ''}${explore}${projectCta}</div></div>`;
    $('pmOverlay').classList.add('open'); $('pmOverlay').scrollTop = 0; document.body.style.overflow = 'hidden';
  }
  function closeProject() { $('pmOverlay').classList.remove('open'); $('pmContent').innerHTML = ''; if (!$('edOverlay').classList.contains('open')) document.body.style.overflow = ''; }
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('pmOverlay').classList.contains('open') && !$('imgLightbox').classList.contains('active') && !$('edOverlay').classList.contains('open')) closeProject(); });
  ['projectsGrid', 'certGrid'].forEach(g => $(g).addEventListener('click', e => {
    if (e.target.closest('.card-admin,.pr-thumbs')) return;
    const c = e.target.closest('.pr-row'); if (c) openById(c.dataset.id);
  }));

  // ---------- owner: draft handling ----------
  async function mutate(fn) {
    if (!draft) draft = clone(published);
    fn(draft);
    try { await idb.set('draft', draft); } catch (e) { alert('Could not save the draft in this browser (storage full or blocked).'); }
    renderAll();
  }
  const idx = id => list().findIndex(p => p.id === id);
  const moveProject = (id, d) => mutate(a => { const i = a.findIndex(p => p.id === id), kd = a[i].kind || 'project'; let j = i + d; while (j >= 0 && j < a.length && (a[j].kind || 'project') !== kd) j += d; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; });
  const hideProject = id => mutate(a => { const p = a.find(x => x.id === id); if (p) p.hidden = !p.hidden; });
  const dupProject = id => mutate(a => { const i = a.findIndex(p => p.id === id); if (i < 0) return; const c = clone(a[i]); c.id = 'p' + Date.now().toString(36); c.title += ' (copy)'; a.splice(i + 1, 0, c); });
  function deleteProject(id) { const p = list().find(x => x.id === id); if (p && confirm('Delete “' + p.title + '”? You can undo this with “Discard changes” until you publish.')) mutate(a => { a.splice(a.findIndex(x => x.id === id), 1); }); }
  function renderOwnerBar() {
    const bar = $('pfOwnerBar'), cb = $('cfOwnerBar');
    cb.innerHTML = isOwner() ? `<div class="pf-ob-actions"><button class="btn btn-primary pf-sm" onclick="openEditor(null,'certificate')">＋ New certificate</button><button class="btn btn-ghost pf-sm" onclick="publishJSON()">⬇ Download projects.json to publish</button></div>` : '';
    if (!isOwner()) { bar.innerHTML = ''; return; }
    const dirty = !!draft && JSON.stringify(draft) !== JSON.stringify(published);
    bar.innerHTML = `<div class="pf-ob-top"><b>Owner mode</b><span class="pf-ob-status ${dirty ? 'dirty' : ''}">${dirty ? '● Unpublished changes (saved in this browser)' : '✓ Matches the published site'}</span></div>
      <div class="pf-ob-actions"><button class="btn btn-primary pf-sm" onclick="openEditor()">＋ New project</button>
      <button class="btn btn-ghost pf-sm" onclick="publishJSON()">⬇ Download projects.json to publish</button>
      <label class="btn btn-ghost pf-sm" style="cursor:pointer">Import JSON<input type="file" accept="application/json" hidden onchange="importJSON(this)"></label>
      ${dirty ? '<button class="btn btn-ghost pf-sm" onclick="discardDraft()">Discard changes</button>' : ''}
      <button class="btn btn-ghost pf-sm" onclick="exitOwner()">Exit owner mode</button></div>
      <div class="pf-ob-help">To publish: upload the downloaded <code>projects.json</code> to the <code>data/</code> folder of your GitHub repo (replace the existing file). Visitors then see your changes.</div>`;
  }
  function publishJSON() {
    const data = JSON.stringify(list(), null, 1);
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = 'projects.json'; a.click();
  }
  function importJSON(input) {
    const f = input.files[0]; if (!f) return; const r = new FileReader();
    r.onload = () => { try { const arr = JSON.parse(r.result); if (!Array.isArray(arr)) throw 0; mutate(a => { a.length = 0; arr.forEach(p => a.push(norm(p))); }); } catch (e) { alert('That is not a valid projects.json file.'); } };
    r.readAsText(f); input.value = '';
  }
  async function discardDraft() { if (!confirm('Throw away all unpublished changes?')) return; draft = null; await idb.del('draft'); renderAll(); }
  function exitOwner() { try { localStorage.removeItem('gk_owner'); } catch (e) {} renderAll(); }

  // ---------- owner: editor ----------
  const F = ['Title','Sub','Cat','Client','Year','Desc','Result','Tags','Video','Model','Explore','Link','LinkLabel','Badge','Problem','Solution','ResultCase'];
  function openEditor(id, kind) {
    if (!isOwner()) return;
    edKind = id ? (list().find(x => x.id === id).kind || 'project') : (kind || 'project');
    const p = id ? clone(list().find(x => x.id === id)) : { cat: activeCat[edKind] !== 'All' ? activeCat[edKind] : '', images: [], tags: [], caseStudy: [] };
    edId = id || null; edImgs = p.images.slice();
    const cs = l => ((p.caseStudy || []).find(c => c.label.toLowerCase() === l) || {}).html || '';
    const set = (k, v) => $('ed' + k).value = v || '';
    $('edHeading').textContent = (id ? 'Edit ' : 'New ') + (edKind === 'certificate' ? 'certificate' : 'project');
    set('Title', p.title); set('Sub', p.sub); set('Cat', p.cat); set('Client', p.client); set('Year', p.year); set('Desc', p.desc); set('Result', p.result);
    set('Tags', (p.tags || []).join(', ')); set('Video', p.video); set('Model', p.model); set('Explore', p.explore); set('Link', p.link); set('LinkLabel', p.linkLabel); set('Badge', p.badge);
    set('Problem', cs('problem')); set('Solution', cs('solution')); set('ResultCase', cs('result'));
    $('edFeatured').checked = !!p.featured; $('edHidden').checked = !!p.hidden; $('edUrls').value = '';
    $('edCatList').innerHTML = [...new Set([...(edKind === 'project' ? Object.keys(ICONS) : []), ...list().filter(x => (x.kind || 'project') === edKind).map(x => x.cat)])].map(c => `<option value="${esc(c)}">`).join('');
    drawEdImgs(); $('edOverlay').classList.add('open'); $('edOverlay').scrollTop = 0; document.body.style.overflow = 'hidden';
  }
  function closeEditor() { $('edOverlay').classList.remove('open'); document.body.style.overflow = ''; }
  function drawEdImgs() {
    $('edImgs').innerHTML = edImgs.map((s, i) => `<div class="ed-img${i === 0 ? ' cover' : ''}"><img src="${esc(s)}" alt=""><span class="ed-img-tag">${i === 0 ? 'Cover' : i + 1}</span>
      <div class="ed-img-btns"><button type="button" title="Move left" onclick="edMove(${i},-1)">◀</button><button type="button" title="Make cover" onclick="edMove(${i},-${i})">★</button><button type="button" title="Move right" onclick="edMove(${i},1)">▶</button><button type="button" class="del" title="Remove" onclick="edImgs.splice(${i},1);drawEdImgs()">✕</button></div></div>`).join('') || '<div class="ed-noimg">No images yet. Drop files here, or use the buttons below. The first image is the cover.</div>';
  }
  function edMove(i, d) { const j = i + d; if (j < 0 || j >= edImgs.length || !d) return; const [x] = edImgs.splice(i, 1); edImgs.splice(j, 0, x); drawEdImgs(); }
  function edAddFiles(files) {
    [...files].filter(f => f.type.startsWith('image/')).forEach(f => {
      const r = new FileReader();
      r.onload = () => { const im = new Image(); im.onload = () => {
        const k = Math.min(1, 1800 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
        const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
        edImgs.push(c.toDataURL('image/jpeg', 0.84)); drawEdImgs();
      }; im.src = r.result; };
      r.readAsDataURL(f);
    });
  }
  function edAddUrls() { $('edUrls').value.split('\n').map(x => x.trim()).filter(Boolean).forEach(u => edImgs.push(u)); $('edUrls').value = ''; drawEdImgs(); }
  async function saveEditor() {
    const v = k => $('ed' + k).value.trim();
    if (!v('Title') || !v('Desc')) { alert('Please add at least a title and a description.'); return; }
    edAddUrls();
    const cs = [['Problem', v('Problem')], ['Solution', v('Solution')], ['Result', v('ResultCase')]].filter(x => x[1]).map(x => ({ label: x[0], html: esc(x[1]) }));
    const data = { kind: edKind, title: v('Title'), sub: v('Sub'), cat: v('Cat') || 'Other', client: v('Client'), year: v('Year'), desc: v('Desc'), result: v('Result'),
      tags: v('Tags').split(',').map(x => x.trim()).filter(Boolean), video: v('Video'), model: v('Model'), explore: v('Explore'), link: v('Link'), linkLabel: v('LinkLabel'),
      badge: v('Badge'), images: edImgs.slice(), caseStudy: cs, featured: $('edFeatured').checked, hidden: $('edHidden').checked };
    await mutate(a => {
      const i = edId ? a.findIndex(p => p.id === edId) : -1;
      if (i >= 0) a[i] = norm({ ...a[i], ...data, id: edId }); else a.unshift(norm({ ...data, id: 'p' + Date.now().toString(36) }));
    });
    closeEditor();
  }
  (function () { const z = $('edDrop'); if (!z) return;
    ['dragenter', 'dragover'].forEach(ev => z.addEventListener(ev, e => { e.preventDefault(); z.classList.add('over'); }));
    ['dragleave', 'drop'].forEach(ev => z.addEventListener(ev, e => { e.preventDefault(); z.classList.remove('over'); }));
    z.addEventListener('drop', e => edAddFiles(e.dataTransfer.files)); })();

  // ---------- boot ----------
  async function bootProjects() {
    try {
      const r = await Promise.race([fetch('data/projects.json', { cache: 'no-store' }), new Promise((_, j) => setTimeout(j, 2500))]);
      if (r && r.ok) { const a = await r.json(); if (Array.isArray(a) && a.length) published = a; }
    } catch (e) {}
    ensureCerts(published); published.forEach(norm);
    if (location.hash === '#manage') { try { localStorage.setItem('gk_owner', '1'); } catch (e) {} }
    if (isOwner()) {
      draft = (await idb.get('draft')) || null; if (draft) { ensureCerts(draft); draft.forEach(norm); }
      try { const old = JSON.parse(localStorage.getItem('gk_portfolio_projects_v1') || '[]');
        if (old.length) { if (!draft) draft = clone(published); old.forEach(p => draft.unshift(norm(p))); await idb.set('draft', draft); localStorage.removeItem('gk_portfolio_projects_v1'); } } catch (e) {}
    }
    renderAll();
    if (location.hash === '#manage' && isOwner()) { showPage('projects'); }
  }
  document.addEventListener('DOMContentLoaded', bootProjects);

  // Resume: hide the download section if the PDF is not in the repo yet (so visitors never hit a broken link).
  (function () {
    const a = document.getElementById('resumeLink'); if (!a) return;
    fetch(a.getAttribute('href'), { method: 'HEAD', cache: 'no-store' }).then(r => { if (r.status === 404) a.style.display = 'none'; }).catch(() => {});
  })();

  // ===== IMAGE LIGHTBOX (click-to-zoom viewer) =====
  (function () {
    var overlay = document.getElementById('imgLightbox');
    var stage = document.getElementById('lightboxStage');
    var img = document.getElementById('lightboxImg');
    var scale = 1, minScale = 1, maxScale = 5;
    var tx = 0, ty = 0;
    var dragging = false, startX = 0, startY = 0, startTx = 0, startTy = 0;

    function applyTransform(withTransition) {
      img.style.transition = withTransition ? 'transform 0.2s ease' : 'none';
      img.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')';
      stage.style.cursor = scale > 1 ? 'grab' : 'zoom-in';
    }

    window.openLightbox = function (src, alt) {
      img.src = src;
      img.alt = alt || '';
      scale = 1; tx = 0; ty = 0;
      applyTransform(false);
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    };

    window.closeLightbox = function () {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
      setTimeout(function () { img.src = ''; }, 200);
    };

    window.lbZoom = function (delta) {
      scale = Math.min(maxScale, Math.max(minScale, scale + delta));
      if (scale === minScale) { tx = 0; ty = 0; }
      applyTransform(true);
    };

    window.lbReset = function () {
      scale = 1; tx = 0; ty = 0;
      applyTransform(true);
    };

    // Click image: toggle between 1x and 2.5x
    img.addEventListener('click', function (e) {
      e.stopPropagation();
      if (scale === 1) { scale = 2.5; }
      else { scale = 1; tx = 0; ty = 0; }
      applyTransform(true);
    });

    // Scroll wheel zoom
    stage.addEventListener('wheel', function (e) {
      e.preventDefault();
      var delta = e.deltaY < 0 ? 0.25 : -0.25;
      scale = Math.min(maxScale, Math.max(minScale, scale + delta));
      if (scale === minScale) { tx = 0; ty = 0; }
      applyTransform(false);
    }, { passive: false });

    // Drag to pan when zoomed in
    stage.addEventListener('mousedown', function (e) {
      if (scale <= 1) return;
      dragging = true;
      stage.classList.add('dragging');
      startX = e.clientX; startY = e.clientY;
      startTx = tx; startTy = ty;
      e.preventDefault();
    });
    window.addEventListener('mousemove', function (e) {
      if (!dragging) return;
      tx = startTx + (e.clientX - startX);
      ty = startTy + (e.clientY - startY);
      applyTransform(false);
    });
    window.addEventListener('mouseup', function () {
      dragging = false;
      stage.classList.remove('dragging');
    });

    // Touch: pinch zoom + drag
    var pinchStartDist = null, pinchStartScale = 1;
    stage.addEventListener('touchstart', function (e) {
      if (e.touches.length === 2) {
        pinchStartDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        pinchStartScale = scale;
      } else if (e.touches.length === 1 && scale > 1) {
        dragging = true;
        startX = e.touches[0].clientX; startY = e.touches[0].clientY;
        startTx = tx; startTy = ty;
      }
    }, { passive: true });
    stage.addEventListener('touchmove', function (e) {
      if (e.touches.length === 2 && pinchStartDist) {
        var dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        scale = Math.min(maxScale, Math.max(minScale, pinchStartScale * (dist / pinchStartDist)));
        if (scale === minScale) { tx = 0; ty = 0; }
        applyTransform(false);
      } else if (e.touches.length === 1 && dragging) {
        tx = startTx + (e.touches[0].clientX - startX);
        ty = startTy + (e.touches[0].clientY - startY);
        applyTransform(false);
      }
    }, { passive: true });
    stage.addEventListener('touchend', function () {
      dragging = false;
      pinchStartDist = null;
    });

    // Escape key closes
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('active')) closeLightbox();
    });
  })();

  // ===== PROJECT 3D TOGGLE =====
  function toggleProject3D(btn, containerId, modelSrc) {
    if (window.__loadModelViewerLib) window.__loadModelViewerLib();
    const container = document.getElementById(containerId);
    if (!container) return;
    const viewer = container.querySelector('model-viewer');
    const isActive = container.classList.toggle('active');
    if (isActive) {
      if (viewer && !viewer.getAttribute('src')) viewer.setAttribute('src', modelSrc);
      btn.innerHTML = '🖼 Photo';
    } else {
      btn.innerHTML = '🧊 3D View';
    }
  }

  // ===== THEME =====
  function toggleTheme() {
    const isLight = document.documentElement.classList.toggle('light');
    try { localStorage.setItem('theme', isLight ? 'light' : 'dark'); } catch (e) {}
    const thumb = document.getElementById('toggleThumb');
    if (thumb) thumb.textContent = isLight ? '☀️' : '🌙';
    syncViewerTheme();
  }

  function setThemeMode(isDark) {
    document.documentElement.classList.toggle('light', !isDark);
    const thumb = document.getElementById('toggleThumb');
    if (thumb) thumb.textContent = isDark ? '🌙' : '☀️';
    syncViewerTheme();
  }

  (function initTheme() {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const savedTheme = () => { try { return localStorage.getItem('theme'); } catch (e) { return null; } };
    const saved = savedTheme();
    setThemeMode(saved ? saved === 'dark' : mq.matches);
    // Follow the device automatically while the visitor hasn't picked a theme themselves
    const onChange = e => { if (!savedTheme()) setThemeMode(e.matches); };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  })();


  // ===== HOME VIEWER: follow the site's light / dark theme =====
  function syncViewerTheme() {
    const frame = document.getElementById('homeViewerFrame');
    if (!frame || !frame.contentWindow) return;
    const theme = document.documentElement.classList.contains('light') ? 'light' : 'dark';
    const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
    try { frame.contentWindow.postMessage(JSON.stringify({ type: 'theme', theme: String(theme), bg: String(bg) }), '*'); } catch (e) {}
    try { // works when model-viewer.html is on the same origin
      const doc = frame.contentDocument;
      if (!doc || !doc.head) return;
      let st = doc.getElementById('parent-theme');
      if (!st) { st = doc.createElement('style'); st.id = 'parent-theme'; doc.head.appendChild(st); }
      st.textContent = `html,body,model-viewer{background:${bg} !important;--poster-color:${bg};color-scheme:${theme}}`;
      doc.documentElement.setAttribute('data-theme', theme);
    } catch (e) {}
  }
  document.getElementById('homeViewerFrame')?.addEventListener('load', syncViewerTheme);

  // Pause the 3D viewer's rendering while it is scrolled out of view (keeps the rest of the page smooth)
  (function () {
    const frame = document.getElementById('homeViewerFrame');
    const sec = document.getElementById('homeViewer');
    if (!frame || !sec || !('IntersectionObserver' in window)) return;
    let last = true;
    const send = v => { last = v; try { frame.contentWindow.postMessage(JSON.stringify({ type: 'visibility', visible: v }), '*'); } catch (e) {} };
    new IntersectionObserver(es => send(es[0].isIntersecting), { threshold: 0.02 }).observe(sec);
    frame.addEventListener('load', () => send(last));
  })();
  window.addEventListener('message', e => {
    const f = document.getElementById('homeViewerFrame');
    if (!f || e.source !== f.contentWindow) return;
    let d = e.data;
    if (typeof d === 'string') { try { d = JSON.parse(d); } catch (_) { return; } }
    if (d && d.type === 'viewer-ready') syncViewerTheme();
    if (d && d.type === 'model-loaded' && window.__loadModelViewerLib) window.__loadModelViewerLib();
  });

  // ===== PAGE NAV =====
  function showPage(pageId) {
        document.querySelectorAll('.nav-links a').forEach(a => {
      a.classList.toggle('active', a.dataset.page === pageId);
    });
    const target = document.getElementById('page-' + pageId);
    if (target) {
      const top = pageId === 'home' ? 0 : target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: 'smooth' });
      closeMenu();
    }
  }

  // ===== MOBILE MENU =====
  function closeMenu() { document.getElementById('mobileMenu').classList.remove('open'); }
  function toggleMenu() { document.getElementById('mobileMenu').classList.toggle('open'); }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 900) closeMenu(); });

  // ===== STAT NUMBERS (static) =====
  function animateCounters(elements) {
    elements.forEach(el => {
      if (el.dataset.counted) return;
      el.dataset.counted = '1';
      const target = parseFloat(el.dataset.target);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const suffix = el.dataset.suffix || '';
      el.textContent = target.toFixed(decimals) + suffix;
    });
  }

  // ===== ANIMATIONS =====
  function triggerAnimations() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add('visible');
        if (e.target.classList.contains('testimonial-stars')) e.target.classList.add('filled');
        const counters = e.target.matches('[data-target]') ? [e.target] : e.target.querySelectorAll('[data-target]');
        if (counters.length) animateCounters(counters);
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.page .fade-in, #page-why .fade-in').forEach(el => observer.observe(el));
  }

  function animateBars() {
    document.querySelectorAll('.skill-bar-fill').forEach(bar => {
      const pct = bar.dataset.width;
      bar.style.width = pct + '%';

      const track = bar.parentElement;
      if (track && !track.querySelector('.skill-bar-tooltip')) {
        const tip = document.createElement('div');
        tip.className = 'skill-bar-tooltip';
        tip.textContent = pct + '%';
        tip.style.left = Math.min(Math.max(pct, 6), 94) + '%';
        track.appendChild(tip);
      }

      if (track && !track.querySelector('.skill-bar-bike')) {
        const bike = document.createElement('div');
        bike.className = 'skill-bar-bike';
        bike.innerHTML = `<svg viewBox="0 0 64 40" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="13" cy="30" r="9"/>
          <circle cx="51" cy="30" r="9"/>
          <path d="M13 30 L26 15 L42 13 L51 30 M26 15 L34 30 M42 13 L44 8"/>
          <circle cx="45" cy="6" r="3.4" fill="currentColor" stroke="none"/>
        </svg>`;
        bike.style.left = '0%';
        track.appendChild(bike);

        track.addEventListener('mouseenter', () => {
          bike.style.left = pct + '%';
        });
        track.addEventListener('mouseleave', () => {
          bike.style.left = '0%';
        });
      }
    });
  }

  // ===== SCROLL PROGRESS RING (on the back-to-top button) =====
  function updateScrollProgress() {
    const ring = document.querySelector('#backToTop .btt-bar');
    if (!ring) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    ring.style.strokeDashoffset = 100 - Math.min(100, Math.max(0, pct));
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  window.addEventListener('resize', updateScrollProgress);

  // ===== BACK TO TOP =====
  window.addEventListener('scroll', () => {
    const btn = document.getElementById('backToTop');
    if (btn) btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  // ===== HERO CURSOR-FOLLOW GLOW =====
  (function () {
    const hero = document.querySelector('.hero');
    const glow = document.querySelector('.hero-glow');
    if (!hero || !glow) return;
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const xPct = ((e.clientX - rect.left) / rect.width) * 100;
      const yPct = ((e.clientY - rect.top) / rect.height) * 100;
      glow.style.left = xPct + '%';
      glow.style.top = yPct + '%';
    });
  })();

  // ===== FORM =====
  // ===== CONTACT FORM =====
  // FormSubmit delivers submissions directly to the configured inbox.
  const CONTACT_ENDPOINT = 'https://formsubmit.co/ajax/gkundu41@gmail.com';
  const CONTACT_ACCESS_KEY = '';
  const CONTACT_EMAIL = 'gkundu41@gmail.com';

  async function handleFormSubmit(btn) {
    const v = id => (document.getElementById(id)?.value || '').trim();
    const status = document.getElementById('formStatus');
    const say = (msg, ok) => { status.textContent = msg; status.className = 'form-status ' + (ok ? 'ok' : 'err'); };
    const first = v('cfFirst'), last = v('cfLast'), email = v('cfEmail'), subject = v('cfSubject') || 'Project enquiry', message = v('cfMessage');
    if (v('cfWebsite')) return;                                   // spam trap
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say('Please enter a valid email address so I can reply.', false); document.getElementById('cfEmail').focus(); return; }
    if (message.length < 5) { say('Please tell me a little about your project.', false); document.getElementById('cfMessage').focus(); return; }

    const name = (first + ' ' + last).trim();
    const mailto = () => {
      const body = message + '\n\n— ' + (name || 'Sent from your portfolio') + '\n' + email;
      window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    };

    if (!CONTACT_ENDPOINT) {
      say('Opening your email app with the message ready. Just press Send. If nothing opens, email ' + CONTACT_EMAIL + '.', true);
      mailto();
      return;
    }

    const orig = btn.textContent;
    btn.disabled = true; btn.textContent = 'Sending…';
    try {
      const payload = { name, first_name: first, last_name: last, email, subject, message, _subject: subject, _template: 'table', _captcha: 'false', _honey: v('cfWebsite') };
      if (CONTACT_ACCESS_KEY) { payload.access_key = CONTACT_ACCESS_KEY; payload.from_name = 'Portfolio website'; }
      const r = await fetch(CONTACT_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      say('✓ Message sent. Thank you! I usually reply within 4 hours.', true);
      ['cfFirst', 'cfLast', 'cfEmail', 'cfSubject', 'cfMessage'].forEach(i => document.getElementById(i).value = '');
    } catch (e) {
      say('Sorry, that did not go through. Opening your email app instead.', false);
      mailto();
    } finally {
      btn.disabled = false; btn.textContent = orig;
    }
  }

  // ===== AUTO-UPDATED DATES (job durations + footer year) =====
  (function () {
    const now = new Date();
    document.querySelectorAll('.dur[data-from]').forEach(el => {
      const [fy, fm] = el.dataset.from.split('-').map(Number);
      let ty, tm;
      if (el.dataset.to === 'present') { ty = now.getFullYear(); tm = now.getMonth() + 1; }
      else { [ty, tm] = el.dataset.to.split('-').map(Number); }
      const months = (ty - fy) * 12 + (tm - fm) + 1;               // both end months counted, like LinkedIn
      const y = Math.floor(months / 12), m = months % 12, out = [];
      if (y) out.push(y + (y === 1 ? ' yr' : ' yrs'));
      if (m) out.push(m + (m === 1 ? ' mo' : ' mos'));
      if (out.length) el.textContent = out.join(' ');
    });
    const fy = document.getElementById('footYear'); if (fy) fy.textContent = now.getFullYear();
  })();

  // ===== STICKY CTA =====
  const stickyCta = document.getElementById('stickyCta');
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    nav.style.boxShadow = window.scrollY > 20 ? '0 2px 20px rgba(0,0,0,0.4)' : 'none';
    updateFloatingButtons();
  });
  // The floating "Contact Me" shows only once the hero's own Contact button has scrolled out of view
  // (so they never sit on top of each other); the back-to-top arrow drops down when it is hidden.
  let heroContactInView = true;
  const heroContactEl = document.getElementById('heroContact');
  function updateFloatingButtons() {
    const show = window.scrollY > 300 && !heroContactInView;
    stickyCta.classList.toggle('visible', show);
    document.body.classList.toggle('cta-on', show);
  }
  if (heroContactEl && 'IntersectionObserver' in window) {
    new IntersectionObserver(es => { heroContactInView = es[0].isIntersecting; updateFloatingButtons(); }).observe(heroContactEl);
  } else { heroContactInView = false; }
  updateFloatingButtons();

  // ===== HERO HEADLINE (static) =====
  function runTypewriter() {
    var el = document.getElementById('heroTypewriter');
    if (!el) return;
    el.innerHTML = 'I turn your CAD<br>vision into<br><span class="typewriter-teal">factory-ready</span> designs.';
  }

  // ===== INIT =====
  // ===== SCROLL-SPY: highlight the nav link of the section in view =====
  function spyNav() {
    const pages = [...document.querySelectorAll('.page')];
    const y = window.scrollY + window.innerHeight * 0.35;
    let cur = pages[0];
    pages.forEach(p => { if (p.offsetTop <= y) cur = p; });
    const id = cur.id.replace('page-', '');
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.toggle('active', a.dataset.page === id));
  }
  window.addEventListener('scroll', spyNav, { passive: true });
  const aboutObs = new IntersectionObserver(es => { if (es[0].isIntersecting) { animateBars(); aboutObs.disconnect(); } }, { threshold: 0.15 });
  document.addEventListener('DOMContentLoaded', () => {
    aboutObs.observe(document.getElementById('page-about'));
    spyNav();
    triggerAnimations();
    runTypewriter();
    updateScrollProgress();
    setTimeout(() => {
      document.querySelectorAll('#page-home .fade-in').forEach(el => el.classList.add('visible'));
      animateCounters(document.querySelectorAll('#page-home [data-target]'));
    }, 60);
  });
