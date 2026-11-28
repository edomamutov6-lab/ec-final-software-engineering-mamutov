(function () {
  // Mobile menu
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('nav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  });
  nav.querySelectorAll('a').forEach((link) =>
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Открыть меню');
    })
  );

  // Program tabs
  const tabs = Array.from(document.querySelectorAll('.tab'));
  function activate(tab) {
    tabs.forEach((t) => {
      const selected = t === tab;
      t.classList.toggle('is-active', selected);
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      panel.hidden = !selected;
      panel.classList.toggle('is-active', selected);
    });
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (next) { e.preventDefault(); activate(next); next.focus(); }
    });
  });

  // Application form (client-side only, no data is sent anywhere)
  const form = document.getElementById('apply-form');
  const status = form.querySelector('.form__status');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('[required]').forEach((field) => {
      const empty = !field.value.trim();
      field.classList.toggle('is-invalid', empty);
      if (empty) valid = false;
    });
    if (!valid) {
      status.textContent = 'Пожалуйста, заполните имя и контакт.';
      status.className = 'form__status err';
      return;
    }
    const name = form.elements.name.value.trim();
    status.textContent = `Спасибо, ${name}! Ваша заявка принята. Мы свяжемся с вами.`;
    status.className = 'form__status ok';
    form.reset();
  });

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();
})();
