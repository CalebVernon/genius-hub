/* Home page */
document.addEventListener('DOMContentLoaded', () => {
  const { $, esc, SVG, tile, wireIcons, allApps, favs, recents, cardHTML, bindCards, reveal, platforms, colourVars } = window.GHCore;
  const apps = allApps();

  $('#heroArrow').innerHTML = SVG.right;
  $('#heroDownload').innerHTML = SVG.down;
  $('#coreLogo').innerHTML = SVG.gh;
  $('#heroSearch').addEventListener('click', () => $('#openPalette').click());

  /* floating icons around the hero */
  const picks = ['ClassFolio', 'iMedia Genius', 'PRIMMcode', 'PhotoCraft', 'WaveCraft', 'FilmCraft']
    .map(n => apps.find(a => a.name === n)).filter(Boolean);
  $('#floaters').innerHTML = picks.map(a => `<div class="float" style="${colourVars(a.platform)}">${tile(a)}</div>`).join('');

  /* platform cards */
  $('#platforms').innerHTML = Object.values(platforms).map((p, i) => `
    <a class="card plat-card reveal" href="${p.page}" style="--c1:${p.c1};--c2:${p.c2};--d:${i * 90}ms">
      ${tile({ name: p.name, url: p.url, icon: p.icon, light: p.light }, 'lg')}
      <div><h3>${esc(p.name)}</h3><p style="margin-top:.5rem">${esc(p.short)}</p></div>
      <div class="chips-row">${p.chips.map(c => `<span class="tag">${esc(c)}</span>`).join('')}</div>
      <span class="more">Explore ${esc(p.name)} ${SVG.right}</span>
    </a>`).join('');

  /* favourites first, then recents */
  const ids = [...new Set([...favs(), ...recents()])].slice(0, 6);
  const mine = ids.map(id => apps.find(a => a.id === id)).filter(Boolean);
  if (mine.length) {
    $('#personal').hidden = false;
    $('#personalTitle').textContent = favs().length ? 'Your favourites & recents' : 'Recently opened';
    $('#personalGrid').innerHTML = mine.map(cardHTML).join('');
    bindCards($('#personalGrid'));
  }

  /* marquee — the tools, duplicated so the loop is seamless */
  const tools = apps.filter(a => a.kind === 'Tool' && a.platform === 'imedia');
  const chip = a => `<a class="chip-app" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer" style="${colourVars(a.platform)}">${tile(a)}${esc(a.name)}</a>`;
  $('#marquee').innerHTML = [...tools, ...tools].map(chip).join('');

  wireIcons(); reveal();
});
