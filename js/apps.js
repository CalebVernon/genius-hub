/* All-apps page: search · filter · sort · view · add */
document.addEventListener('DOMContentLoaded', () => {
  const { $, $$, esc, SVG, store, normUrl, domainOf, allApps, isFav, cardHTML, bindCards, wireIcons, reveal, toast, platforms } = window.GHCore;

  $('#sIcon').innerHTML = SVG.search;
  $('#vGrid').innerHTML = SVG.grid;
  $('#vList').innerHTML = SVG.list;

  const state = { q: '', chip: 'all', sort: 'featured', view: store.get('gh_preview_view', 'grid') };

  const CHIPS = [['all', 'All'], ['classfolio', 'ClassFolio'], ['imedia', 'iMedia Genius'], ['primmcode', 'PRIMMcode'], ['fav', '★ Favourites'], ['custom', 'My apps']];
  const inChip = (a, c) => c === 'all' || (c === 'fav' ? isFav(a.id) : a.platform === c);

  function renderChips(list) {
    $('#chips').innerHTML = CHIPS.map(([id, label]) =>
      `<button class="chip${state.chip === id ? ' active' : ''}" data-chip="${id}" aria-pressed="${state.chip === id}">${label}<span class="n">${list.filter(a => inChip(a, id)).length}</span></button>`).join('');
  }

  function render() {
    const list = allApps();
    const q = state.q.trim().toLowerCase();
    let rows = list.filter(a => inChip(a, state.chip) &&
      (!q || (a.name + ' ' + (a.desc || '') + ' ' + (a.kind || '') + ' ' + (platforms[a.platform] ? platforms[a.platform].name : 'my apps')).toLowerCase().includes(q)));

    const by = { az: (a, b) => a.name.localeCompare(b.name),
      platform: (a, b) => (a.platform + a.name).localeCompare(b.platform + b.name),
      fav: (a, b) => (isFav(b.id) - isFav(a.id)) || a.name.localeCompare(b.name),
      featured: (a, b) => (!!b.featured - !!a.featured) || 0 };
    rows = [...rows].sort(by[state.sort]);

    renderChips(list);
    $('#count').textContent = `${rows.length} of ${list.length} apps`;
    const g = $('#grid');
    g.classList.toggle('list', state.view === 'list');
    g.innerHTML = rows.length ? rows.map(cardHTML).join('')
      : `<div class="empty"><b>No apps found</b>Try a different word, or <a href="#add" id="emptyAdd" style="color:#818cf8;font-weight:700">add your own</a>.</div>`;
    wireIcons(g); reveal(g);
    $('#vGrid').classList.toggle('on', state.view === 'grid');
    $('#vList').classList.toggle('on', state.view === 'list');
  }

  $('#q').addEventListener('input', e => { state.q = e.target.value; render(); });
  $('#sort').addEventListener('change', e => { state.sort = e.target.value; render(); });
  $('#chips').addEventListener('click', e => { const b = e.target.closest('[data-chip]'); if (b) { state.chip = b.dataset.chip; render(); } });
  $('#vGrid').addEventListener('click', () => { state.view = 'grid'; store.set('gh_preview_view', 'grid'); render(); });
  $('#vList').addEventListener('click', () => { state.view = 'list'; store.set('gh_preview_view', 'list'); render(); });
  bindCards($('#grid'), { onChange: kind => { if (kind === 'del' || state.chip === 'fav') render(); else renderChips(allApps()); } });

  /* add-app modal */
  const ov = $('#addOv');
  const open = () => { ov.classList.add('open'); setTimeout(() => $('#fName').focus(), 30); };
  const close = () => { ov.classList.remove('open'); $('#addForm').reset(); if (location.hash === '#add') history.replaceState(null, '', location.pathname); };
  $('#addBtn').addEventListener('click', open);
  $('#addCancel').addEventListener('click', close);
  ov.addEventListener('click', e => { if (e.target === ov) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && ov.classList.contains('open')) close(); });
  $('#grid').addEventListener('click', e => { if (e.target.id === 'emptyAdd') { e.preventDefault(); open(); } });

  $('#addForm').addEventListener('submit', e => {
    e.preventDefault();
    const url = normUrl($('#fUrl').value.trim());
    if (!domainOf(url)) { toast('That website address looks off'); return; }
    const custom = store.get('gh_preview_custom', []);
    custom.push({ name: $('#fName').value.trim(), url, desc: $('#fDesc').value.trim() });
    store.set('gh_preview_custom', custom);
    close(); state.chip = 'custom'; render(); toast('App added');
  });

  if (location.hash === '#add') open();
  render();
});
