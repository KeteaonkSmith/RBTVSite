/* RBTV — shared interactions
   No frameworks. Just intersection observer, accordion, mobile nav, form. */

(function () {
  // --- Reveal on scroll ---
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  // --- Mobile nav toggle ---
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav__toggle');
  if (nav && toggle) {
    toggle.addEventListener('click', () => nav.classList.toggle('is-open'));
    nav.querySelectorAll('.links a').forEach((a) => {
      a.addEventListener('click', () => nav.classList.remove('is-open'));
    });
  }

  // --- Accordion (FAQ) ---
  document.querySelectorAll('[data-accordion] [data-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('[data-item]');
      const isOpen = item.classList.contains('is-open');
      item.parentElement.querySelectorAll('[data-item].is-open').forEach((o) => o.classList.remove('is-open'));
      if (!isOpen) item.classList.add('is-open');
    });
  });

  // --- Contact form ---
  const form = document.querySelector('[data-contact-form]');
  if (form) {
    const success = document.querySelector('[data-form-success]');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submit = form.querySelector('button[type=submit]');
      if (submit) {
        submit.disabled = true;
        submit.textContent = 'Sending…';
      }
      setTimeout(() => {
        form.style.display = 'none';
        if (success) success.classList.add('is-in');
        if (success) success.removeAttribute('hidden');
      }, 700);
    });
  }

  // --- Hero kinetic word cycle (homepage) ---
  const cycle = document.querySelector('[data-cycle]');
  if (cycle) {
    const words = JSON.parse(cycle.dataset.cycle);
    const line = cycle.closest('.line');
    let i = 0;

    // Reserve exact max height across all variants so layout below never shifts.
    const reserveLineHeight = () => {
      if (!line) return;
      const prev = cycle.textContent;
      line.style.minHeight = '';
      let max = 0;
      for (const w of words) {
        cycle.textContent = w;
        // force reflow
        void line.offsetHeight;
        if (line.offsetHeight > max) max = line.offsetHeight;
      }
      cycle.textContent = prev;
      line.style.minHeight = max + 'px';
    };
    reserveLineHeight();
    let resizeT;
    window.addEventListener('resize', () => {
      clearTimeout(resizeT);
      resizeT = setTimeout(reserveLineHeight, 150);
    });

    cycle.textContent = words[0];
    setInterval(() => {
      cycle.classList.add('is-out');
      setTimeout(() => {
        i = (i + 1) % words.length;
        cycle.textContent = words[i];
        cycle.classList.remove('is-out');
      }, 280);
    }, 2400);
  }

  // --- Live clock in nav (broadcast feel) ---
  const clock = document.querySelector('[data-clock]');
  if (clock) {
    const tick = () => {
      const d = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      clock.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())} CT`;
    };
    tick();
    setInterval(tick, 1000);
  }

  // --- Year in footer ---
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
