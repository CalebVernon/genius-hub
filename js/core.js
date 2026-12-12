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
    gh: "<img src=icons/geniushub-logo.svg alt>",
    grid:   '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>',
    list:   '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>'
  };


  const symbols = [
  "<svg class=\"lucide lucide-book-open\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 5v16\" /> <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" /> </svg> ",
  "<svg class=\"lucide lucide-layers\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" /> <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" /> <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" /> </svg> ",
  "<svg class=\"lucide lucide-terminal\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 19h8\" /> <path d=\"m4 17 6-6-6-6\" /> </svg> ",
  "<svg class=\"lucide lucide-smartphone\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\" ry=\"2\" /> <path d=\"M12 18h.01\" /> </svg> ",
  "<svg class=\"lucide lucide-image\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" /> <circle cx=\"9\" cy=\"9\" r=\"2\" /> <path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" /> </svg> ",
  "<svg class=\"lucide lucide-pen-tool\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"m18 13-.654-4.736a4 4 0 0 0-2.756-3.266l-9.163-2.9a2 2 0 0 0-2.017.493l-.82.819a2 2 0 0 0-.492 2.017l2.9 9.163a4 4 0 0 0 3.266 2.756L13 18\" /> <path d=\"M18.648 12.352a1.205 1.205 0 0 1 1.704 0l1.296 1.296a1.205 1.205 0 0 1 0 1.704l-6.296 6.296a1.205 1.205 0 0 1-1.704 0l-1.296-1.296a1.205 1.205 0 0 1 0-1.704z\" /> <path d=\"m3 3 6.586 6.586\" /> <circle cx=\"11\" cy=\"11\" r=\"2\" /> </svg> ",
  "<svg class=\"lucide lucide-code-xml\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"m18 16 4-4-4-4\" /> <path d=\"m6 8-4 4 4 4\" /> <path d=\"m14.5 4-5 16\" /> </svg> ",
  "<svg class=\"lucide lucide-film\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M7 3v18\" /> <path d=\"M3 7.5h4\" /> <path d=\"M3 12h18\" /> <path d=\"M3 16.5h4\" /> <path d=\"M17 3v18\" /> <path d=\"M17 7.5h4\" /> <path d=\"M17 16.5h4\" /> </svg> ",
  "<svg class=\"lucide lucide-clapperboard\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"m12.296 3.464 3.02 3.956\" /> <path d=\"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z\" /> <path d=\"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" /> <path d=\"m6.18 5.276 3.1 3.899\" /> </svg> ",
  "<svg class=\"lucide lucide-messages-square\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z\" /> <path d=\"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1\" /> </svg> ",
  "<svg class=\"lucide lucide-audio-lines\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M2 10v3\" /> <path d=\"M6 6v11\" /> <path d=\"M10 3v18\" /> <path d=\"M14 8v7\" /> <path d=\"M18 5v13\" /> <path d=\"M22 10v3\" /> </svg> ",
  "<svg class=\"lucide lucide-panels-top-left\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M3 9h18\" /> <path d=\"M9 21V9\" /> </svg> ",
  "<svg class=\"lucide lucide-gallery-horizontal-end\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M2 7v10\" /> <path d=\"M6 5v14\" /> <rect width=\"12\" height=\"18\" x=\"10\" y=\"3\" rx=\"2\" /> </svg> ",
  "<svg class=\"lucide lucide-mic\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 19v3\" /> <path d=\"M19 10v2a7 7 0 0 1-14 0v-2\" /> <rect x=\"9\" y=\"2\" width=\"6\" height=\"13\" rx=\"3\" /> </svg> ",
  "<svg class=\"lucide lucide-repeat\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"m17 2 4 4-4 4\" /> <path d=\"M3 11v-1a4 4 0 0 1 4-4h14\" /> <path d=\"m7 22-4-4 4-4\" /> <path d=\"M21 13v1a4 4 0 0 1-4 4H3\" /> </svg> ",
  "<svg class=\"lucide lucide-disc-3\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M6 12c0-1.7.7-3.2 1.8-4.2\" /> <circle cx=\"12\" cy=\"12\" r=\"2\" /> <path d=\"M18 12c0 1.7-.7 3.2-1.8 4.2\" /> </svg> ",
  "<svg class=\"lucide lucide-wrench\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\" /> </svg> ",
  "<svg class=\"lucide lucide-users\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" /> </svg> ",
  "<svg class=\"lucide lucide-play\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" /> </svg> ",
  "<svg class=\"lucide lucide-presentation\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M2 3h20\" /> <path d=\"M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3\" /> <path d=\"m7 21 5-5 5 5\" /> </svg> ",
  "<svg class=\"lucide lucide-circle-help\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\" /> <path d=\"M12 17h.01\" /> </svg> ",
  "<svg class=\"lucide lucide-link\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13\" /> <path d=\"m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11\" /> <path d=\"m9 15 6-6\" /> </svg> "
];
  const index = new Map(Object.entries({"ClassFolio":0,"iMedia Genius":1,"PRIMMcode":2,"iMedia Genius for Android":3,"PhotoCraft":4,"VectorCraft":5,"WebCraft":6,"FilmCraft":7,"AniCraft":8,"KapowCraft":9,"WaveCraft":10,"PlanCraft":11,"StoryCraft":12,"Voice Studio":13,"Converter":14,"Seamless DJ":15,"Primm Tools":16,"Student Join":17,"Resume Progress":18,"Teacher Login":19,"PRIMMcode Help":20}));
  const pictures=["cf.png","im.png","pr.svg",null,"photocraft.png","vectorcraft.png","webcraft.png","filmcraft.png","anicraft.png","kapowcraft.png","wavecraft.png","plancraft.png","storycraft.png","voice-studio.svg","convert.svg","seamless.svg"];
  function tile(app,extra='') {
    const i=index.get(app.name) ?? symbols.length-1;
    if(pictures[i]) return '<span class="tile picture '+extra+'"><img alt="" src="icons/'+pictures[i]+'"></span>';
    return '<span aria-hidden="true" class="tile ink'+(i%6)+' '+extra+'">'+symbols[i]+'</span>';
  }
  function wireIcons() {}

  /* ---------- apps (built-in + the visitor's own) ---------- */
  const withIds = list => list.map(a => ({ ...a, id: a.id || slug(a.name) }));
  const getCustom = () => store.get('gh_preview_custom', []).map(a => ({ ...a, platform: a.platform || 'custom', kind: a.kind || 'Custom', custom: true }));
  const allApps = () => withIds([...BUILTIN, ...getCustom()]);
  const favs = () => store.get('gh_preview_fav', []);
  const recents = () => store.get('gh_preview_recent', []);
  const isFav = id => favs().includes(id);
  function toggleFav(id) {
    const f = favs(); const i = f.indexOf(id);
    if (i >= 0) f.splice(i, 1); else f.unshift(id);
    store.set('gh_preview_fav', f); return i < 0;
  }
  function pushRecent(id) {
    const r = recents().filter(x => x !== id); r.unshift(id); store.set('gh_preview_recent', r.slice(0, 8));
  }
  const platLabel = p => (platforms[p] ? platforms[p].name : 'My apps');
  const colourVars = p => (platforms[p] ? `--c1:${platforms[p].c1};--c2:${platforms[p].c2}` : '--c1:#6366f1;--c2:#294ad6');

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
        const keep = store.get('gh_preview_custom', []).filter(a => slug(a.name) !== d.dataset.del);
        store.set('gh_preview_custom', keep); toast('App removed');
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
    const b = $('#themeBtn'); if (b) { b.innerHTML = t === 'dark' ? SVG.sun : SVG.moon; b.setAttribute('aria-label', t === 'dark' ? 'Light mode' : 'Dark mode'); }
  }
  const initialTheme = store.get('gh_preview_theme', (window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark');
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
  const navIcons = [
  "<svg aria-hidden=\"true\" class=\"lucide lucide-house\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" /> </svg>",
  "<svg aria-hidden=\"true\" class=\"lucide lucide-layout-grid\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" /> <rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" /> </svg>",
  "<img src=\"icons/cf.png\" alt=\"\">",
  "<img src=\"icons/im.png\" alt=\"\">",
  "<img src=\"icons/pr.svg\" alt=\"\">",
  "<svg class=\"safe\" aria-hidden=\"true\" viewBox=\"0 0 28 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><rect x=\"3\" y=\"3\" width=\"22\" height=\"21\" rx=\"4\" fill=\"currentColor\" fill-opacity=\".08\"/><path d=\"M7 24v1.5M21 24v1.5M3 9h2M3 18h2M21 11v5\"/><circle cx=\"12.5\" cy=\"13.5\" r=\"5.3\"/><path d=\"M12.5 8.2v2.2M12.5 13.5h.01\" stroke-width=\"2.4\"/></svg>"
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
          <span class="brand-name">Genius<b>Hub</b></span>
        </a>
        <nav class="nav-links" id="navLinks" aria-label="Main">
          ${NAV.map(([h, l], i) => `<a href="${h}" aria-label="${l}"${h === here ? ' aria-current="page"' : ''}>${navIcons[i]}</a>`).join('')}
        </nav>
        <div class="nav-tools">
          <button class="icon-btn" id="openPalette" aria-label="Search (Ctrl K)">${SVG.search}</button>
          <button class="icon-btn" id="themeBtn" aria-label="Toggle light or dark theme"></button>

        </div>
      </div>`;
    document.body.insertBefore(nav, $('main'));

    const foot = document.createElement('footer');
    foot.className = 'footer';
    foot.innerHTML = `
      <div class="wrap footer-inner">
        <div><a class="brand" href="index.html"><span class="logo" style="width:34px;height:34px">${SVG.gh}</span><span class="brand-name">Genius<b>Hub</b></span></a>
          <p>Unofficial design preview of <a href="https://appgeniushub.co.uk"><u>Caleb’s GeniusHub</u></a>. Independent of the linked platforms.</p><a href="https://github.com/calebvernon/genius-hub">Original project &amp; desktop client ↗</a></div>
        <div class="footer-links">
          <div><h5>Explore</h5><a href="apps.html">All apps</a><a href="vault.html">Quick-save vault</a><a href="index.html">Home</a></div>
          <div><h5>Platforms</h5><a href="classfolio.html">ClassFolio</a><a href="imedia.html">iMedia Genius</a><a href="primmcode.html">PRIMMcode</a></div>
        </div>
      </div>`;
    document.body.appendChild(foot);

    applyTheme(initialTheme);
    $('#themeBtn').addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next); store.set('gh_preview_theme', next);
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
