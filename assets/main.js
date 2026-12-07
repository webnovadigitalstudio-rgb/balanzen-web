/* Balanzen · interaccions (sense dependències) */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* Barra de navegació opaca quan es deixa el capdamunt */
  const nav = $('[data-nav]');
  const sentinel = $('.sentinel');
  if (nav && sentinel && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => nav.classList.toggle('is-solid', !e.isIntersecting)).observe(sentinel);
  }

  /* Menú del mòbil */
  const burger = $('[data-burger]');
  const menu = $('[data-menu]');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    nav.classList.toggle('is-solid', open || window.scrollY > 40);
  };
  if (burger && menu) {
    burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); burger.focus(); } });
  }

  /* Cafè o matcha: la balança */
  const duo = $('[data-duo]');
  if (duo) {
    const pick = (side) => {
      duo.dataset.side = side;
      $$('[data-pick]', duo).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pick === side)));
      $$('[data-panel]', duo).forEach((p) => {
        const on = p.dataset.panel === side;
        p.classList.toggle('is-on', on);
        p.setAttribute('aria-hidden', String(!on));
      });
    };
    $$('[data-pick]', duo).forEach((b) => b.addEventListener('click', () => pick(b.dataset.pick)));
    pick(duo.dataset.side || 'cafe');
  }

  /* Pilates: cada classe té la seva llum */
  const pil = $('#pilates');
  if (pil) {
    const btns = $$('[data-class]', pil);
    const light = (n) => {
      pil.dataset.light = n;
      btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.class === n)));
    };
    btns.forEach((b) => {
      b.addEventListener('click', () => light(b.dataset.class));
      b.addEventListener('pointerenter', () => light(b.dataset.class));
      b.addEventListener('focus', () => light(b.dataset.class));
    });
  }

  /* Aparició dels blocs en entrar a la pantalla */
  const items = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach((el) => {
      const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
      el.style.setProperty('--rd', `${Math.min(sibs.indexOf(el), 5) * 80}ms`);
      io.observe(el);
    });
  } else {
    items.forEach((el) => el.classList.add('is-in'));
  }

  /* Obert ara? (hora d'Andorra) */
  const now = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Andorra', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date());
  const mins = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  $$('[data-hours]').forEach((el) => {
    const n = mins(now);
    const open = el.dataset.hours.split(',').some((r) => { const [a, b] = r.split('-'); return n >= mins(a) && n < mins(b); });
    el.textContent = open ? el.dataset.open : el.dataset.closed;
    el.classList.add(open ? 'is-open' : 'is-closed');
  });

  const y = $('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
