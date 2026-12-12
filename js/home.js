document.addEventListener('DOMContentLoaded', () => {
  const { $, SVG, tile, allApps, favs, recents, cardHTML, bindCards, reveal, platforms } = GHCore;
  const apps = allApps();
  $('#heroSearch').insertAdjacentHTML('afterbegin', SVG.search);
  $('#heroSearch').onclick = () => $('#openPalette').click();
  const descriptions = ['Lessons, assignments and feedback', 'Creative iMedia revision and games', 'Python courses and coding challenges'];
  $('#platforms').innerHTML = Object.values(platforms).map((p,i) => `
    <article class="launch">
      <a href="${p.url}" target="_blank" rel="noopener noreferrer" data-open="${apps[i].id}">
        ${tile(p)} ${SVG.arrow}
        <h3>${p.name}</h3><p>${descriptions[i]}</p>
      </a>
      <a href="${p.page}">Explore ${p.name} ${SVG.right}</a>
    </article>`).join('');
  bindCards($('#platforms'));
  const labels = ['Photo editor','Vector drawing','Website builder','Video editor','Animation','Comic maker','Audio editor','Project planning','Interactive stories','Text to speech','File conversion','DJ mixer'];
  $('#studio').innerHTML = apps.filter(a=>a.kind==='Tool' && a.platform==='imedia').map((a,i)=>`
    <a href="${a.url}" data-open="${a.id}" target="_blank" rel="noopener noreferrer">
      ${tile(a)}<div>${a.name}<small>${labels[i]}</small></div>${SVG.arrow}
    </a>`).join('');
  bindCards($('#studio'));
  function refresh(){
    const mine = [...new Set([...favs(), ...recents()])].map(id => apps.find(a => a.id === id)).filter(Boolean).slice(0,6);
    $('#personal').hidden = !mine.length;
    $('#personalTitle').textContent = favs().length ? 'Favourites & recent apps' : 'Recently opened';
    $('#personalGrid').innerHTML = mine.map(cardHTML).join('');
    reveal();
  }
  bindCards($('#personalGrid'), {onChange:refresh});
  window.addEventListener('focus',refresh);
  refresh();
});
