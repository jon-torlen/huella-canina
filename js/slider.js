/* ==========================================================================
   slider.js — Huella Canina
   Carrusel de testimonios accesible: flechas, dots, swipe, teclado y autoplay.
   Sin dependencias.
   ========================================================================== */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initSlider(slider) {
    const track = slider.querySelector('[data-slider-track]');
    if (!track) return;
    const slides = Array.from(track.children);
    if (slides.length < 2) return;

    const prevButton = slider.querySelector('[data-slider-prev]');
    const nextButton = slider.querySelector('[data-slider-next]');
    const dotsContainer = slider.querySelector('[data-slider-dots]');
    const viewport = slider.querySelector('.slider__viewport');

    let index = 0;
    let timer = null;
    let paused = false;
    let pointerStartX = null;

    const dots = [];
    if (dotsContainer) {
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'slider__dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', 'Ir al testimonio ' + (i + 1));
        dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
        dot.setAttribute('aria-current', i === 0 ? 'true' : 'false');
        dot.addEventListener('click', () => {
          goTo(i, true);
        });
        dotsContainer.appendChild(dot);
        dots.push(dot);
      });
    }

    function update() {
      track.style.transform = 'translate3d(-' + index * 100 + '%, 0, 0)';
      slides.forEach((slide, i) => {
        const active = i === index;
        slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      });
      dots.forEach((dot, i) => {
        const active = i === index;
        dot.setAttribute('aria-selected', active ? 'true' : 'false');
        dot.setAttribute('aria-current', active ? 'true' : 'false');
      });
    }

    function goTo(nextIndex, fromUser) {
      index = (nextIndex + slides.length) % slides.length;
      update();
      if (fromUser) restartAutoplay();
    }

    function startAutoplay() {
      if (reduceMotion || timer) return;
      timer = window.setInterval(() => {
        if (!paused && !document.hidden) goTo(index + 1, false);
      }, 6500);
    }

    function stopAutoplay() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    function restartAutoplay() {
      stopAutoplay();
      startAutoplay();
    }

    if (prevButton) prevButton.addEventListener('click', () => goTo(index - 1, true));
    if (nextButton) nextButton.addEventListener('click', () => goTo(index + 1, true));

    slider.addEventListener('mouseenter', () => {
      paused = true;
    });
    slider.addEventListener('mouseleave', () => {
      paused = false;
    });
    slider.addEventListener('focusin', () => {
      paused = true;
    });
    slider.addEventListener('focusout', (event) => {
      if (!slider.contains(event.relatedTarget)) paused = false;
    });

    slider.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goTo(index - 1, true);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goTo(index + 1, true);
      }
    });

    if (viewport) {
      viewport.addEventListener(
        'pointerdown',
        (event) => {
          if (event.pointerType === 'mouse') return;
          pointerStartX = event.clientX;
        },
        { passive: true }
      );
      viewport.addEventListener(
        'pointerup',
        (event) => {
          if (pointerStartX === null) return;
          const delta = event.clientX - pointerStartX;
          pointerStartX = null;
          if (Math.abs(delta) < 42) return;
          goTo(delta < 0 ? index + 1 : index - 1, true);
        },
        { passive: true }
      );
      viewport.addEventListener('pointercancel', () => {
        pointerStartX = null;
      });
    }

    document.addEventListener('visibilitychange', () => {
      paused = document.hidden;
    });

    update();
    startAutoplay();
  }

  const sliders = Array.from(document.querySelectorAll('[data-slider]'));
  sliders.forEach(initSlider);
})();
