(() => {
  const $ = id => document.getElementById(id), query = new URLSearchParams(location.search);

  /* menu */
  const dd = $('dd'), ddb = $('ddb'), nav = $('nav'), burger = $('burger');
  const close = () => { dd.classList.remove('open'); ddb.setAttribute('aria-expanded', 'false'); };
  ddb.addEventListener('click', () => { dd.classList.remove('shut'); ddb.setAttribute('aria-expanded', dd.classList.toggle('open')); });
  dd.addEventListener('mouseleave', () => dd.classList.remove('shut'));
  ddb.addEventListener('focus', () => dd.classList.remove('shut'));
  burger.addEventListener('click', () => burger.setAttribute('aria-expanded', nav.classList.toggle('open')));
  document.addEventListener('click', e => { if (!e.target.closest('#dd')) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { close(); dd.classList.add('shut'); } });

  /* featured row */
  const rail = $('rail');
  if (rail) {
    const step = d => rail.firstElementChild && rail.scrollBy({ left: d * (rail.firstElementChild.offsetWidth + 18), behavior: 'smooth' });
    $('rp').addEventListener('click', () => step(-1));
    $('rn').addEventListener('click', () => step(1));
  }

  /* product filters */
  const grid = $('pgrid');
  if (grid) {
    const cards = [...grid.children], col = $('fCol'), ht = $('fH'), sort = $('fSort');
    let shown = 24;
    const h = c => c.dataset.h === '' ? null : +c.dataset.h;
    const bucket = v => v === null ? 'x' : v < 20 ? 's' : v < 30 ? 'm' : 'l';
    const draw = () => {
      const l = cards.filter(c => (col.value === 'all' || c.dataset.col === col.value) && (ht.value === 'all' || bucket(h(c)) === ht.value));
      if (sort.value === 'hd') l.sort((a, b) => (h(b) ?? -1) - (h(a) ?? -1));
      if (sort.value === 'ha') l.sort((a, b) => (h(a) ?? 999) - (h(b) ?? 999));
      cards.forEach(c => { c.hidden = true; });
      l.forEach((c, i) => { c.hidden = i >= shown; grid.append(c); });
      $('count').textContent = l.length + (l.length === 1 ? ' product' : ' products');
      $('none').hidden = l.length > 0;
      $('more').hidden = l.length <= shown;
    };
    if ([...col.options].some(o => o.value === query.get('col'))) col.value = query.get('col');
    [col, ht, sort].forEach(s => s.addEventListener('change', () => { shown = 24; draw(); }));
    $('moreB').addEventListener('click', () => { shown += 24; draw(); });
    draw();
  }

  /* gallery */
  const gal = $('gal');
  if (gal) {
    const items = [...gal.children], lb = $('lb');
    let list = items, i = 0;
    $('gtabs').addEventListener('click', e => {
      const b = e.target.closest('[data-g]');
      if (!b) return;
      [...$('gtabs').children].forEach(t => { t.classList.toggle('on', t === b); t.setAttribute('aria-pressed', t === b); });
      list = items.filter(x => b.dataset.g === 'all' || x.dataset.sp.split(' ').includes(b.dataset.g));
      items.forEach(x => { x.hidden = true; });
      list.forEach((x, n) => { x.hidden = false; x.className = n % 7 === 0 ? 'w' : n % 3 === 1 ? 't' : ''; });
    });
    const show = d => {
      i = (i + d + list.length) % list.length;
      const m = list[i].querySelector('img');
      $('lbi').src = m.src; $('lbi').alt = m.alt; $('lbt').textContent = list[i].dataset.t;
    };
    gal.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { i = list.indexOf(b); show(0); lb.showModal(); } });
    $('lp').addEventListener('click', () => show(-1));
    $('ln').addEventListener('click', () => show(1));
    $('lx').addEventListener('click', () => lb.close());
    lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(-1); if (e.key === 'ArrowRight') show(1); });
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  }

  /* forms */
  const codes = $('codes');
  if (codes && !codes.value && query.get('code')) codes.value = query.get('code').slice(0, 20);
  document.querySelectorAll('form[data-preview]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    if (!f.querySelector('.flash')) f.insertAdjacentHTML('beforeend', '<div class="flash" role="status">This is a design preview, so nothing was sent.</div>');
  }));
})();
