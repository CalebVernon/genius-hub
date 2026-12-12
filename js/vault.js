/* PRIMMcode quick-save vault — stored in localStorage */
document.addEventListener('DOMContentLoaded', () => {
  const { $, esc, SVG, store, toast } = window.GHCore;
  $('#sIcon').innerHTML = SVG.search;

  let items = store.get('gh_preview_vault2', []);
  // carry over snippets saved by the older single-file version
  const old = store.get('gh_preview_vault', []);
  if (old.length && !items.length) { items = old.map(t => ({ id: Date.now() + Math.random(), title: 'Saved snippet', type: 'Note', body: String(t), pinned: false, at: Date.now() })); store.set('gh_preview_vault2', items); }

  const save = () => store.set('gh_preview_vault2', items);
  const ago = t => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' h ago' : new Date(t).toLocaleDateString(); };

  function render() {
    const q = $('#q').value.trim().toLowerCase(), f = $('#filter').value;
    const rows = items.filter(i => (!f || i.type === f) && (!q || (i.title + ' ' + i.body).toLowerCase().includes(q)))
      .sort((a, b) => (b.pinned - a.pinned) || (b.at - a.at));
    $('#count').textContent = `${rows.length} of ${items.length} saved`;
    $('#snips').innerHTML = rows.length ? rows.map(i => `
      <article class="card snip${i.pinned ? ' pinned' : ''}" data-id="${i.id}">
        <div class="snip-head"><span class="type-tag">${esc(i.type)}</span><h4>${esc(i.title)}</h4>
          <button class="mini-btn${i.pinned ? ' on' : ''}" data-act="pin" title="Pin" aria-label="Pin">${SVG.star}</button>
          <button class="btn btn-ghost btn-sm" data-act="copy">Copy</button>
          ${/^https?:\/\//i.test(i.body.trim()) ? `<a class="btn btn-ghost btn-sm" href="${esc(i.body.trim())}" target="_blank" rel="noopener noreferrer">Open</a>` : ''}
          <button class="mini-btn del" data-act="del" title="Delete" aria-label="Delete">${SVG.trash}</button></div>
        <pre>${esc(i.body)}</pre>
        <div class="meta">${i.body.length} chars · ${ago(i.at)}</div>
      </article>`).join('')
      : `<div class="empty"><b>${items.length ? 'No matches' : 'Your vault is empty'}</b>${items.length ? 'Try another search.' : 'Save your first snippet on the left.'}</div>`;
  }

  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    const body = $('#body').value.trim(); if (!body) return;
    items.unshift({ id: Date.now() + Math.random(), title: $('#title').value.trim() || 'Untitled', type: $('#type').value, body, pinned: false, at: Date.now() });
    save(); $('#title').value = ''; $('#body').value = ''; render(); toast('Saved to vault');
  });

  $('#snips').addEventListener('click', async e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const id = b.closest('.snip').dataset.id; const it = items.find(x => String(x.id) === id); if (!it) return;
    if (b.dataset.act === 'pin') { it.pinned = !it.pinned; save(); render(); }
    if (b.dataset.act === 'del') { items = items.filter(x => x !== it); save(); render(); toast('Deleted'); }
    if (b.dataset.act === 'copy') { try { await navigator.clipboard.writeText(it.body); toast('Copied'); } catch { toast('Copy isn’t available here'); } }
  });

  $('#q').addEventListener('input', render);
  $('#filter').addEventListener('change', render);

  $('#export').addEventListener('click', () => {
    if (!items.length) { toast('Nothing to export yet'); return; }
    const url = URL.createObjectURL(new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'geniushub-vault.json' });
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); toast('Vault exported');
  });
  $('#importBtn').addEventListener('click', () => $('#importFile').click());
  $('#importFile').addEventListener('change', async e => {
    const file = e.target.files[0]; if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!Array.isArray(data)) throw new Error();
      const clean = data.filter(d => d && typeof d.body === 'string').map(d => ({ id: Date.now() + Math.random(), title: String(d.title || 'Imported').slice(0, 60), type: String(d.type || 'Note'), body: d.body, pinned: !!d.pinned, at: +d.at || Date.now() }));
      items = [...clean, ...items]; save(); render(); toast(`Imported ${clean.length} snippets`);
    } catch { toast('That file isn’t a valid vault export'); }
    e.target.value = '';
  });

  render();
});
