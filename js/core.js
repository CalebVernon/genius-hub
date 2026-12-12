/* =========================================================
   GeniusHub — shared behaviour (every page loads this)
   theme · nav · footer · toast · icons · cards · palette · reveal
   ========================================================= */
(() => {
  const { platforms, apps: BUILTIN } = window.GH;

  /* ---------- tiny helpers ---------- */
  const $  = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const domainOf = u => { try { return new URL(u).hostname; } catch { return ''; } };
  const normUrl = u => (/^https?:\/\//i.test(u) ? u : 'https://' + u);

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } }
  };

  /* ---------- icons ---------- */
  const SVG = {
    star:   '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
    arrow:  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    right:  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    search: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    trash:  '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    sun:    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon:   '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    menu:   '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    bulb:   '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0-3.6 10.8c.4.4.6.9.6 1.4V16h6v-.8c0-.5.2-1 .6-1.4A6 6 0 0 0 12 3z"/><path d="M9.5 19h5M10.5 21.5h3"/><path d="M12 7v3.5l2 1.2" stroke-width="1.6"/></svg>',
    page:   '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg>',
    down:   '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
    act:    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    gh:     '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%"><defs><linearGradient id="ghmark" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4f46e5"/><stop offset="55%" stop-color="#7c3aed"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs><rect width="32" height="32" rx="8" fill="url(#ghmark)"/><circle cx="16" cy="16" r="4" fill="#ffffff"/><circle cx="11" cy="11" r="2.4" fill="#ffffff" opacity="0.85"/><circle cx="21" cy="11" r="2.4" fill="#ffffff" opacity="0.85"/><circle cx="11" cy="21" r="2.4" fill="#ffffff" opacity="0.85"/><circle cx="21" cy="21" r="2.4" fill="#ffffff" opacity="0.85"/><path d="M13.2 13.2 14.6 14.6 M19.4 13.2 18.0 14.6 M13.2 18.8 14.6 17.4 M19.4 18.8 18.0 17.4" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity="0.5"/></svg>',
    grid:   '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>',
    list:   '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>'
  };

  /* Where to look for an icon, in order, if the first one fails */
  const localIcon = u => { try { const x = new URL(u); return 'icons/' + x.hostname.split('.')[0] + '-' + x.pathname.split('/').pop(); } catch { return ''; } };
  function iconChain(app) {
    const out = [];
    if (app.icon) out.push(localIcon(app.icon));
    let host = domainOf(app.url);
    if (host.endsWith('github.io')) host = 'imediagenius.co.uk';
    if (host) {
      out.push(`https://${host}/favicon.ico`);
      out.push(`https://www.google.com/s2/favicons?domain=${host}&sz=128`);
      out.push(`https://icons.duckduckgo.com/ip3/${host}.ico`);
      out.push(`https://icon.horse/icon/${host}`);
    }
    return out.filter(Boolean);
  }
  const firstIcon = app => app.icon || `https://www.google.com/s2/favicons?domain=${domainOf(app.url)}&sz=128`;

  function tile(app, extra = '') {
    return `<span class="tile${app.light ? ' light' : ''} ${extra}">` +
      `<img src="${esc(firstIcon(app))}" data-chain="${esc(JSON.stringify(iconChain(app)))}" alt="" referrerpolicy="no-referrer">` +
      `<span class="letter">${esc((app.name || '?').charAt(0).toUpperCase())}</span></span>`;
  }

  /* Walks the chain each time an <img> fails, finishing on a letter tile */
  function wireIcons(root = document) {
    $$('.tile img:not([data-wired])', root).forEach(img => {
      img.dataset.wired = '1';
      const fail = () => {
        const chain = JSON.parse(img.dataset.chain || '[]');
        const next = chain.shift();
        img.dataset.chain = JSON.stringify(chain);
        if (next) img.src = next; else img.parentElement.classList.add('no-img');
      };
      img.addEventListener('error', fail);
      if (img.complete && img.naturalWidth === 0) fail();
    });
  }

  /* ---------- apps (built-in + the visitor's own) ---------- */
  const withIds = list => list.map(a => ({ ...a, id: a.id || slug(a.name) }));
  const getCustom = () => store.get('gh_custom', []).map(a => ({ ...a, platform: a.platform || 'custom', kind: a.kind || 'Custom', custom: true }));
  const allApps = () => withIds([...BUILTIN, ...getCustom()]);
  const favs = () => store.get('gh_fav', []);
  const recents = () => store.get('gh_recent', []);
  const isFav = id => favs().includes(id);
  function toggleFav(id) {
    const f = favs(); const i = f.indexOf(id);
    if (i >= 0) f.splice(i, 1); else f.unshift(id);
    store.set('gh_fav', f); return i < 0;
  }
  function pushRecent(id) {
    const r = recents().filter(x => x !== id); r.unshift(id); store.set('gh_recent', r.slice(0, 8));
  }
  const platLabel = p => (platforms[p] ? platforms[p].name : 'My apps');
  const colourVars = p => (platforms[p] ? `--c1:${platforms[p].c1};--c2:${platforms[p].c2}` : '--c1:#6366f1;--c2:#ec4899');

  function cardHTML(a, i = 0) {
    const fav = isFav(a.id);
    return `
    <article class="card app-card reveal${a.featured ? ' featured' : ''}" style="${colourVars(a.platform)};--d:${Math.min(i, 10) * 35}ms" data-id="${esc(a.id)}">
      <a class="card-main" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer" data-open="${esc(a.id)}">
        <div class="card-top">${tile(a)}<div><h3>${esc(a.name)}</h3><div class="sub">${esc(domainOf(a.url).replace(/^www\./, ''))}</div></div></div>
        <p class="card-desc">${esc(a.desc || 'Open ' + a.name)}</p>
        <div class="card-foot"><span class="tag plat">${esc(platLabel(a.platform))}</span><span class="tag">${esc(a.kind || 'App')}</span><span class="go">${SVG.arrow}</span></div>
      </a>
      <div class="card-actions">
        ${a.custom ? `<button class="mini-btn del" data-del="${esc(a.id)}" title="Remove" aria-label="Remove ${esc(a.name)}">${SVG.trash}</button>` : ''}
        <button class="mini-btn${fav ? ' on' : ''}" data-fav="${esc(a.id)}" title="${fav ? 'Unfavourite' : 'Favourite'}" aria-label="Favourite ${esc(a.name)}" aria-pressed="${fav}">${SVG.star}</button>
      </div>
    </article>`;
  }

  /* One delegated listener handles open-tracking + favourites on any grid */
  function bindCards(root, { onChange } = {}) {
    root.addEventListener('click', e => {
      const f = e.target.closest('[data-fav]');
      if (f) {
        e.preventDefault();
        const on = toggleFav(f.dataset.fav);
        f.classList.toggle('on', on); f.setAttribute('aria-pressed', on);
        toast(on ? 'Added to favourites' : 'Removed from favourites');
        if (onChange) onChange('fav');
        return;
      }
      const d = e.target.closest('[data-del]');
      if (d) {
        const keep = store.get('gh_custom', []).filter(a => slug(a.name) !== d.dataset.del);
        store.set('gh_custom', keep); toast('App removed');
        if (onChange) onChange('del');
        return;
      }
      const o = e.target.closest('[data-open]');
      if (o) pushRecent(o.dataset.open);
    });
  }

  /* ---------- theme ---------- */
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    const b = $('#themeBtn'); if (b) b.innerHTML = t === 'dark' ? SVG.sun : SVG.moon;
  }
  const initialTheme = store.get('gh_theme', (window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark');
  document.documentElement.dataset.theme = initialTheme;

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg) {
    let t = $('#toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 1900);
  }

  /* ---------- page chrome ---------- */
  const NAV = [
    ['index.html', 'Home'], ['apps.html', 'All apps'],
    ['classfolio.html', 'ClassFolio'], ['imedia.html', 'iMedia Genius'], ['primmcode.html', 'PRIMMcode'], ['vault.html', 'Vault']
  ];
  const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  function buildChrome() {
    const bg = document.createElement('div');
    bg.className = 'aurora'; bg.setAttribute('aria-hidden', 'true');
    bg.innerHTML = '<div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>';
    document.body.prepend(bg);

    const bar = document.createElement('div'); bar.className = 'progress'; bar.id = 'progress'; document.body.prepend(bar);

    const nav = document.createElement('header');
    nav.className = 'nav';
    nav.innerHTML = `
      <div class="wrap nav-inner">
        <a class="brand" href="index.html" aria-label="GeniusHub home">
          <span class="logo" style="width:40px;height:40px">${SVG.gh}</span>
          <span class="brand-name">GeniusHub<small>Creative &amp; Computing</small></span>
        </a>
        <nav class="nav-links" id="navLinks" aria-label="Main">
          ${NAV.map(([h, l]) => `<a href="${h}"${h === here || (here === '' && h === 'index.html') ? ' class="active" aria-current="page"' : ''}>${l}</a>`).join('')}
        </nav>
        <div class="nav-tools">
          <button class="icon-btn kbd-btn" id="openPalette" aria-label="Search everything">${SVG.search}<span>Search</span><span class="kbd">Ctrl K</span></button>
          <button class="icon-btn" id="themeBtn" aria-label="Toggle light or dark theme"></button>
          <button class="icon-btn burger" id="burger" aria-label="Menu" aria-expanded="false">${SVG.menu}</button>
        </div>
      </div>`;
    document.body.insertBefore(nav, $('main'));

    const foot = document.createElement('footer');
    foot.className = 'footer';
    foot.innerHTML = `
      <div class="wrap footer-inner">
        <div><a class="brand" href="index.html"><span class="logo" style="width:34px;height:34px">${SVG.gh}</span><span class="brand-name">GeniusHub</span></a>
          <p>One launchpad for ClassFolio, iMedia Genius and PRIMMcode — lessons, revision, creative tools and Python practice.</p></div>
        <div class="footer-links">
          <div><h5>Explore</h5><a href="apps.html">All apps</a><a href="vault.html">Quick-save vault</a><a href="index.html">Home</a></div>
          <div><h5>Platforms</h5><a href="classfolio.html">ClassFolio</a><a href="imedia.html">iMedia Genius</a><a href="primmcode.html">PRIMMcode</a></div>
        </div>
      </div>`;
    document.body.appendChild(foot);

    applyTheme(initialTheme);
    $('#themeBtn').addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next); store.set('gh_theme', next);
    });
    $('#burger').addEventListener('click', e => {
      const open = $('#navLinks').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', open);
    });

    const onScroll = () => {
      const h = document.documentElement; const max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* ---------- reveal + spotlight + counters ---------- */
  let io;
  function reveal(root = document) {
    if (!('IntersectionObserver' in window)) { $$('.reveal', root).forEach(n => n.classList.add('in')); return; }
    io = io || new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      if (e.target.dataset.count) countUp(e.target);
    }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal:not(.in), [data-count]:not([data-seen])', root).forEach(n => { n.dataset.seen = '1'; io.observe(n); });
  }
  function countUp(el) {
    const to = +el.dataset.count, dur = 1100, t0 = performance.now();
    const step = t => { const p = Math.min(1, (t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  document.addEventListener('pointermove', e => {
    const c = e.target.closest && e.target.closest('.card');
    if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  /* ---------- command palette (Ctrl/⌘ K or /) ---------- */
  function buildPalette() {
    const ov = document.createElement('div');
    ov.className = 'overlay'; ov.id = 'paletteOv';
    ov.innerHTML = `
      <div class="palette" role="dialog" aria-modal="true" aria-label="Search">
        <div class="palette-input">${SVG.search}<input id="pInput" placeholder="Search apps, pages and actions…" autocomplete="off" spellcheck="false"><span class="kbd">Esc</span></div>
        <div class="palette-list" id="pList"></div>
        <div class="palette-foot"><span>↑↓ navigate</span><span>↵ open</span><span>Esc close</span></div>
      </div>`;
    document.body.appendChild(ov);

    let items = [], sel = 0;
    const pages = NAV.map(([h, l]) => ({ type: 'Pages', title: l, sub: h, ico: SVG.page, run: () => (location.href = h) }));
    const actions = [
      { type: 'Actions', title: 'Toggle light / dark theme', sub: 'Switch the look of GeniusHub', ico: SVG.act, run: () => $('#themeBtn').click() },
      { type: 'Actions', title: 'Add an app', sub: 'Put your own app on the hub', ico: SVG.act, run: () => (location.href = 'apps.html#add') }
    ];
    const build = q => {
      q = q.trim().toLowerCase();
      const a = allApps().map(x => ({ type: 'Apps', title: x.name, sub: x.desc || x.url, app: x, run: () => { pushRecent(x.id); window.open(x.url, '_blank', 'noopener'); } }));
      const all = [...a, ...pages, ...actions];
      items = q ? all.filter(i => (i.title + ' ' + (i.sub || '') + ' ' + (i.app ? platLabel(i.app.platform) : '')).toLowerCase().includes(q)) : [...a.slice(0, 5), ...pages, ...actions];
      items = items.slice(0, 12); sel = 0; paint();
    };
    const paint = () => {
      const list = $('#pList'); let last = ''; let html = '';
      if (!items.length) { list.innerHTML = '<div class="palette-group" style="padding:1.5rem .8rem">Nothing found — try another word.</div>'; return; }
      items.forEach((it, i) => {
        if (it.type !== last) { html += `<div class="palette-group">${it.type}</div>`; last = it.type; }
        html += `<div class="p-item${i === sel ? ' sel' : ''}" data-i="${i}" style="${it.app ? colourVars(it.app.platform) : ''}">` +
          (it.app ? tile(it.app) : `<span class="ico">${it.ico}</span>`) +
          `<div><b>${esc(it.title)}</b><small>${esc(it.sub || '')}</small></div><span class="hint">${it.app ? 'open ↗' : ''}</span></div>`;
      });
      list.innerHTML = html; wireIcons(list);
      const s = $('.p-item.sel', list); if (s) s.scrollIntoView({ block: 'nearest' });
    };
    const open = () => { ov.classList.add('open'); const i = $('#pInput'); i.value = ''; build(''); i.focus(); };
    const close = () => ov.classList.remove('open');
    const run = i => { const it = items[i]; if (it) { close(); it.run(); } };

    $('#pInput').addEventListener('input', e => build(e.target.value));
    $('#pList').addEventListener('click', e => { const p = e.target.closest('.p-item'); if (p) run(+p.dataset.i); });
    $('#pList').addEventListener('pointermove', e => { const p = e.target.closest('.p-item'); if (p && +p.dataset.i !== sel) { sel = +p.dataset.i; $$('.p-item').forEach((n, i) => n.classList.toggle('sel', i === sel)); } });
    ov.addEventListener('click', e => { if (e.target === ov) close(); });
    $('#openPalette').addEventListener('click', open);

    document.addEventListener('keydown', e => {
      const typing = /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '');
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); ov.classList.contains('open') ? close() : open(); return; }
      if (e.key === '/' && !typing && !ov.classList.contains('open')) { e.preventDefault(); open(); return; }
      if (!ov.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(items.length - 1, sel + 1); paint(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); paint(); }
      else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
    });
  }

  /* ---------- boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    buildChrome(); buildPalette(); wireIcons(); reveal();
  });

  window.GHCore = { $, $$, esc, slug, domainOf, normUrl, store, SVG, tile, wireIcons, allApps, favs, recents, isFav, cardHTML, bindCards, toast, reveal, platforms, platLabel, colourVars };
})();
