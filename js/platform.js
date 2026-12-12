/* Platform pages (ClassFolio / iMedia Genius / PRIMMcode) — driven by <body data-platform="…"> */
document.addEventListener('DOMContentLoaded', () => {
  const { $, esc, SVG, tile, allApps, cardHTML, bindCards, wireIcons, reveal, platforms } = window.GHCore;
  const p = platforms[document.body.dataset.platform];
  if (!p) return;

  document.documentElement.style.setProperty('--c1', p.c1);
  document.documentElement.style.setProperty('--c2', p.c2);
  document.title = `${p.name} — GeniusHub`;

  const buttons = [`<a class="btn btn-primary" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">Open ${esc(p.name)} ${SVG.arrow}</a>`];
  if (p.android) buttons.push(`<a class="btn btn-ghost" href="${esc(p.android)}" target="_blank" rel="noopener noreferrer">Get it on Google Play</a>`);
  buttons.push('<a class="btn btn-ghost" href="apps.html">All apps</a>');

  $('#hero').innerHTML = `
    <div>${tile({ name: p.name, url: p.url, icon: p.icon, light: p.light }, 'lg')}</div>
    <div>
      <div class="crumbs"><a href="index.html">GeniusHub</a> / ${esc(p.name)}</div>
      <h1><span class="grad-text">${esc(p.name)}</span></h1>
      <p class="tagline">${esc(p.tagline)}</p>
      <div class="p-actions">${buttons.join('')}</div>
    </div>`;

  $('#stats').innerHTML = p.stats.map(([n, l]) => `<div class="stat"><b data-count="${parseInt(n, 10)}">0</b><span>${esc(l)}</span></div>`).join('');
  $('#about').innerHTML = `
    <div class="card panel reveal"><h3>About ${esc(p.name)}</h3><p>${esc(p.about)}</p></div>
    <div class="card panel reveal" style="--d:90ms"><h3>What's inside</h3><ul class="checks">${p.highlights.map(h => `<li>${esc(h)}</li>`).join('')}</ul></div>`;

  const mine = allApps().filter(a => a.platform === p.id && a.kind !== 'Platform');
  if (mine.length) {
    $('#appsTitle').textContent = `Apps & tools in ${p.name}`;
    $('#appsGrid').innerHTML = mine.map(cardHTML).join('');
    bindCards($('#appsGrid'));
  } else {
    $('#appsSection').hidden = true;
  }

  const others = Object.values(platforms).filter(x => x.id !== p.id);
  $('#switcher').innerHTML = others.map(o => `
    <a class="card switch-card reveal" href="${o.page}" style="--c1:${o.c1};--c2:${o.c2}">
      ${tile({ name: o.name, url: o.url, icon: o.icon, light: o.light })}
      <div><small>Also on GeniusHub</small><b>${esc(o.name)}</b></div><span class="arrow">${SVG.right}</span>
    </a>`).join('');

  wireIcons(); reveal();
});
