/* ==========================================================================
   main.js — Huella Canina
   Menú móvil, header, reveal, filtros, acordeón, lightbox, blog y newsletter.
   Sin dependencias. Tolerante a elementos ausentes.
   ========================================================================== */
(function () {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     Header sticky
  ------------------------------------------------------------------ */
  const header = $('[data-header]');
  const backTop = $('[data-back-top]');

  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 12);
    if (backTop) backTop.classList.toggle('is-visible', y > 560);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backTop) {
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------------
     Año dinámico
  ------------------------------------------------------------------ */
  $$('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  /* ------------------------------------------------------------------
     Menú móvil (off-canvas + focus trap)
  ------------------------------------------------------------------ */
  const nav = $('[data-mobile-nav]');
  const navToggle = $('[data-nav-toggle]');
  const navBackdrop = $('[data-nav-backdrop]');
  const navClose = $('[data-nav-close]');
  let lastFocused = null;

  const focusablesIn = (root) =>
    $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', root)
      .filter((el) => el.offsetParent !== null);

  function openNav() {
    if (!nav || !navToggle) return;
    lastFocused = document.activeElement;
    nav.classList.add('is-open');
    nav.setAttribute('aria-hidden', 'false');
    navToggle.setAttribute('aria-expanded', 'true');
    if (navBackdrop) {
      navBackdrop.classList.add('is-open');
      navBackdrop.setAttribute('aria-hidden', 'false');
    }
    document.body.classList.add('nav-open');
    const first = focusablesIn(nav)[0];
    if (first) window.setTimeout(() => first.focus(), 80);
  }

  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove('is-open');
    nav.setAttribute('aria-hidden', 'true');
    navToggle.setAttribute('aria-expanded', 'false');
    if (navBackdrop) {
      navBackdrop.classList.remove('is-open');
      navBackdrop.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('nav-open');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      if (nav && nav.classList.contains('is-open')) closeNav();
      else openNav();
    });
  }
  if (navClose) navClose.addEventListener('click', closeNav);
  if (navBackdrop) navBackdrop.addEventListener('click', closeNav);
  $$('a', nav || document.createElement('div')).forEach((link) => {
    link.addEventListener('click', closeNav);
  });

  document.addEventListener('keydown', (event) => {
    if (!nav || !nav.classList.contains('is-open')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeNav();
      return;
    }
    if (event.key !== 'Tab') return;
    const items = focusablesIn(nav);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  /* ------------------------------------------------------------------
     Reveal on scroll
  ------------------------------------------------------------------ */
  const revealItems = $$('[data-reveal]');
  if (revealItems.length) {
    if (!('IntersectionObserver' in window) || reduceMotion) {
      revealItems.forEach((el) => el.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      revealItems.forEach((el) => observer.observe(el));
    }
  }

  /* ------------------------------------------------------------------
     Filtros genéricos (servicios, instalaciones)
     Estructura: [data-filter-scope] > [data-filter-bar] button[data-filter]
                 + [data-filter-item][data-category]
  ------------------------------------------------------------------ */
  $$('[data-filter-scope]').forEach((scope) => {
    const buttons = $$('[data-filter]', scope);
    const items = $$('[data-filter-item]', scope);
    if (!buttons.length || !items.length) return;

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const filter = button.dataset.filter;
        buttons.forEach((btn) => btn.setAttribute('aria-pressed', String(btn === button)));
        items.forEach((item) => {
          const categories = (item.dataset.category || '').split(/\s+/);
          const show = filter === 'todos' || categories.includes(filter);
          item.classList.toggle('is-hidden', !show);
        });
      });
    });
  });

  /* ------------------------------------------------------------------
     Acordeón FAQ
  ------------------------------------------------------------------ */
  $$('[data-accordion]').forEach((accordion) => {
    const items = $$('.accordion__item', accordion);
    items.forEach((item) => {
      const trigger = $('.accordion__trigger', item);
      const panel = $('.accordion__panel', item);
      if (!trigger || !panel) return;
      panel.setAttribute('aria-hidden', 'true');
      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');
        items.forEach((other) => {
          other.classList.remove('is-open');
          const t = $('.accordion__trigger', other);
          const p = $('.accordion__panel', other);
          if (t) t.setAttribute('aria-expanded', 'false');
          if (p) p.setAttribute('aria-hidden', 'true');
        });
        if (!isOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
          panel.setAttribute('aria-hidden', 'false');
        }
      });
    });
  });

  /* ------------------------------------------------------------------
     Lightbox (galería)
  ------------------------------------------------------------------ */
  const triggers = $$('[data-lightbox]');
  if (triggers.length) {
    const dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.setAttribute('aria-label', 'Galería de imágenes');
    dialog.innerHTML =
      '<div class="lightbox__inner">' +
      '<button class="lightbox__close" type="button" data-lb-close aria-label="Cerrar galería">' +
      '<svg aria-hidden="true"><use href="#i-close"></use></svg></button>' +
      '<img class="lightbox__img" alt="" src="assets/img/placeholder.svg" data-lb-img>' +
      '<p class="lightbox__cap" data-lb-cap></p>' +
      '<button class="lightbox__nav lightbox__nav--prev" type="button" data-lb-prev aria-label="Imagen anterior">' +
      '<svg aria-hidden="true"><use href="#i-chevron-left"></use></svg></button>' +
      '<button class="lightbox__nav lightbox__nav--next" type="button" data-lb-next aria-label="Imagen siguiente">' +
      '<svg aria-hidden="true"><use href="#i-chevron-right"></use></svg></button>' +
      '</div>';
    document.body.appendChild(dialog);

    const lbImg = $('[data-lb-img]', dialog);
    const lbCap = $('[data-lb-cap]', dialog);
    let current = 0;
    let opener = null;

    const show = (index) => {
      current = (index + triggers.length) % triggers.length;
      const trigger = triggers[current];
      const img = $('img', trigger);
      if (!img) return;
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt || '';
      lbCap.textContent = trigger.dataset.caption || img.alt || '';
    };

    const open = (index, trigger) => {
      opener = trigger;
      show(index);
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
      document.body.classList.add('lightbox-open');
      const close = $('[data-lb-close]', dialog);
      if (close) close.focus();
    };

    const close = () => {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
      document.body.classList.remove('lightbox-open');
      if (opener) opener.focus();
    };

    triggers.forEach((trigger, index) => {
      trigger.addEventListener('click', () => open(index, trigger));
    });

    $('[data-lb-close]', dialog).addEventListener('click', close);
    $('[data-lb-prev]', dialog).addEventListener('click', () => show(current - 1));
    $('[data-lb-next]', dialog).addEventListener('click', () => show(current + 1));

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) close();
    });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('lightbox-open');
      if (opener) opener.focus();
    });
    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        show(current - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        show(current + 1);
      }
    });
  }

  /* ------------------------------------------------------------------
     Blog: búsqueda + filtro por categoría
  ------------------------------------------------------------------ */
  const blogItems = $$('[data-blog-item]');
  if (blogItems.length) {
    const search = $('[data-blog-search]');
    const chips = $$('[data-blog-cat]');
    const count = $('[data-blog-count]');
    const empty = $('[data-blog-empty]');
    let activeCat = 'todas';

    const initialTerm = new URLSearchParams(window.location.search).get('q');
    if (initialTerm && search) search.value = initialTerm;

    const apply = () => {
      const term = (search ? search.value : '').trim().toLowerCase();
      let visible = 0;
      blogItems.forEach((item) => {
        const text = (item.dataset.title || '') + ' ' + item.textContent.toLowerCase();
        const cat = item.dataset.category || '';
        const matchesTerm = !term || text.includes(term);
        const matchesCat = activeCat === 'todas' || cat === activeCat;
        const show = matchesTerm && matchesCat;
        item.hidden = !show;
        if (show) visible += 1;
      });
      if (count) {
        count.textContent = visible === 1 ? '1 artículo' : visible + ' artículos';
      }
      if (empty) empty.classList.toggle('is-visible', visible === 0);
    };

    if (search) search.addEventListener('input', apply);
    const searchForm = $('[data-blog-search-form]');
    if (searchForm) {
      searchForm.addEventListener('submit', (event) => {
        event.preventDefault();
        apply();
      });
    }
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        activeCat = chip.dataset.blogCat;
        chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
        apply();
      });
    });
    apply();
  }

  /* ------------------------------------------------------------------
     Newsletter (validación local + respaldo)
  ------------------------------------------------------------------ */
  $$('[data-newsletter]').forEach((form) => {
    const input = $('input[type="email"]', form);
    const msg = $('[data-newsletter-msg]', form.parentElement || form);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!input) return;
      const value = input.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(value);
      if (!valid) {
        if (msg) {
          msg.textContent = 'Introduce un correo electrónico válido.';
          msg.style.color = '#F8C8B9';
        }
        input.focus();
        return;
      }
      try {
        const list = JSON.parse(localStorage.getItem('huellacanina_newsletter') || '[]');
        list.unshift({ email: value, fecha: new Date().toISOString() });
        localStorage.setItem('huellacanina_newsletter', JSON.stringify(list.slice(0, 50)));
      } catch (error) {
        /* localStorage puede estar bloqueado; la suscripción visual sigue funcionando. */
      }
      form.reset();
      if (msg) {
        msg.textContent = '¡Gracias! Te hemos apuntado a los consejos caninos.';
        msg.style.color = '';
      }
    });
  });

  /* ------------------------------------------------------------------
     Fallback de imágenes remotas
  ------------------------------------------------------------------ */
  const placeholder = 'assets/img/placeholder.svg';
  $$('img').forEach((img) => {
    img.addEventListener('error', () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = 'true';
      img.src = placeholder;
    });
  });
})();
