/* ==========================================================================
   FITZONE GYM - SNIPPETS E3.3
   Cuatro componentes independientes. Cada uno va en su propia IIFE
   (sin variables globales) y se activa solo si su contenedor existe.
   Seguridad: no se usa innerHTML; todo texto se inserta con textContent.
   ========================================================================== */

/* SNIPPET 1 - Carrusel accesible de testimonios
   Generado con Google AI Studio (Gemini) e integrado desde su proyecto Vite.
   Se encapsula en su propia IIFE y se activa desde [data-lp-carousel]. */
(() => {
  'use strict';

  /* Inicializa el carrusel accesible de testimonios desde [data-lp-carousel] */
  function inicializarCarruselTestimonios() {
    const carousels = document.querySelectorAll('[data-lp-carousel]');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    carousels.forEach((track) => {
      if (!(track instanceof HTMLElement) || !track.parentNode) {
        return;
      }

      const cards = Array.from(track.querySelectorAll('.testimonial-card'));
      if (cards.length === 0) {
        return;
      }

      /* Crea un contenedor regional accesible sin alterar el HTML interno del carrusel */
      const wrapper = document.createElement('div');
      wrapper.className = 'lp-fitzone-carousel-wrapper';
      wrapper.setAttribute('role', 'region');
      wrapper.setAttribute('aria-roledescription', 'carrusel');
      wrapper.setAttribute('aria-label', 'Testimonios de miembros de FitZone Gym');

      track.parentNode.insertBefore(wrapper, track);
      wrapper.appendChild(track);

      track.setAttribute('tabindex', '0');
      track.setAttribute('aria-label', 'Lista desplazable de testimonios');

      /* Región viva para lectores de pantalla */
      const liveStatus = document.createElement('p');
      liveStatus.className = 'lp-fitzone-carousel-status';
      liveStatus.setAttribute('aria-live', 'polite');

      /* Barra de controles: botones circulares y puntos de paginación */
      const controls = document.createElement('div');
      controls.className = 'lp-fitzone-carousel-controls';

      const arrowsGroup = document.createElement('div');
      arrowsGroup.className = 'lp-fitzone-carousel-arrows';

      function crearIconoFlecha(direction) {
        const svgNS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('width', '18');
        svg.setAttribute('height', '18');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('fill', 'none');
        svg.setAttribute('stroke', 'currentColor');
        svg.setAttribute('stroke-width', '2.25');
        svg.setAttribute('stroke-linecap', 'round');
        svg.setAttribute('stroke-linejoin', 'round');
        svg.setAttribute('aria-hidden', 'true');

        const path = document.createElementNS(svgNS, 'path');
        path.setAttribute('d', direction === 'prev' ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6');
        svg.appendChild(path);
        return svg;
      }

      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'lp-fitzone-carousel-btn';
      prevBtn.setAttribute('aria-label', 'Testimonio anterior');
      prevBtn.appendChild(crearIconoFlecha('prev'));

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'lp-fitzone-carousel-btn';
      nextBtn.setAttribute('aria-label', 'Siguiente testimonio');
      nextBtn.appendChild(crearIconoFlecha('next'));

      arrowsGroup.appendChild(prevBtn);
      arrowsGroup.appendChild(nextBtn);

      const dotsNav = document.createElement('div');
      dotsNav.className = 'lp-fitzone-carousel-dots';
      dotsNav.setAttribute('role', 'group');
      dotsNav.setAttribute('aria-label', 'Seleccionar testimonio');

      const dots = cards.map((card, index) => {
        const authorEl = card.querySelector('.author-name');
        const authorName = authorEl && authorEl.textContent ? authorEl.textContent.trim() : `Testimonio ${index + 1}`;
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'lp-fitzone-carousel-dot';
        dot.setAttribute('aria-label', `Ir al testimonio ${index + 1} de ${cards.length}: ${authorName}`);
        dot.setAttribute('aria-current', index === 0 ? 'true' : 'false');
        dotsNav.appendChild(dot);
        return dot;
      });

      controls.appendChild(arrowsGroup);
      controls.appendChild(dotsNav);
      wrapper.appendChild(controls);
      wrapper.appendChild(liveStatus);

      let activeIndex = 0;
      let scrollTimer = 0;

      function getScrollBehavior() {
        return prefersReducedMotion.matches ? 'auto' : 'smooth';
      }

      function getCardOffset(card) {
        return card instanceof HTMLElement ? card.offsetLeft - track.offsetLeft : 0;
      }

      function getMaxScroll() {
        return Math.max(0, track.scrollWidth - track.clientWidth);
      }

      function actualizarUI(index, announce) {
        activeIndex = Math.max(0, Math.min(index, cards.length - 1));
        dots.forEach((dot, idx) => {
          dot.setAttribute('aria-current', idx === activeIndex ? 'true' : 'false');
        });

        const maxScroll = getMaxScroll();
        prevBtn.disabled = track.scrollLeft <= 2 && activeIndex === 0;
        nextBtn.disabled = maxScroll > 0 ? track.scrollLeft >= maxScroll - 2 : activeIndex === cards.length - 1;

        if (announce) {
          const authorEl = cards[activeIndex].querySelector('.author-name');
          const authorText = authorEl && authorEl.textContent ? authorEl.textContent.trim() : '';
          liveStatus.textContent = `Testimonio ${activeIndex + 1} de ${cards.length}${authorText ? `: ${authorText}` : ''}`;
        }
      }

      function irATarjeta(index, announce) {
        const clamped = Math.max(0, Math.min(index, cards.length - 1));
        const maxScroll = getMaxScroll();
        const targetLeft = Math.min(getCardOffset(cards[clamped]), maxScroll);

        track.scrollTo({
          left: targetLeft,
          behavior: getScrollBehavior(),
        });

        activeIndex = clamped;
        dots.forEach((dot, idx) => {
          dot.setAttribute('aria-current', idx === activeIndex ? 'true' : 'false');
        });
        prevBtn.disabled = targetLeft <= 2 && activeIndex === 0;
        nextBtn.disabled = maxScroll > 0 ? targetLeft >= maxScroll - 2 : activeIndex === cards.length - 1;

        if (announce) {
          const authorEl = cards[activeIndex].querySelector('.author-name');
          const authorText = authorEl && authorEl.textContent ? authorEl.textContent.trim() : '';
          liveStatus.textContent = `Testimonio ${activeIndex + 1} de ${cards.length}${authorText ? `: ${authorText}` : ''}`;
        }
      }

      prevBtn.addEventListener('click', () => {
        const currentLeft = track.scrollLeft;
        let targetIndex = activeIndex - 1;
        for (let i = cards.length - 1; i >= 0; i -= 1) {
          if (getCardOffset(cards[i]) < currentLeft - 4) {
            targetIndex = i;
            break;
          }
        }
        irATarjeta(Math.max(0, targetIndex), true);
      });

      nextBtn.addEventListener('click', () => {
        const currentLeft = track.scrollLeft;
        const maxScroll = getMaxScroll();
        let targetIndex = activeIndex + 1;
        for (let i = 0; i < cards.length; i += 1) {
          const offset = Math.min(getCardOffset(cards[i]), maxScroll);
          if (offset > currentLeft + 4) {
            targetIndex = i;
            break;
          }
        }
        irATarjeta(Math.min(cards.length - 1, targetIndex), true);
      });

      dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
          irATarjeta(idx, true);
        });
      });

      track.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          nextBtn.click();
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          prevBtn.click();
        } else if (event.key === 'Home') {
          event.preventDefault();
          irATarjeta(0, true);
        } else if (event.key === 'End') {
          event.preventDefault();
          irATarjeta(cards.length - 1, true);
        }
      });

      track.addEventListener('scroll', () => {
        window.clearTimeout(scrollTimer);
        scrollTimer = window.setTimeout(() => {
          const currentLeft = track.scrollLeft;
          const maxScroll = getMaxScroll();
          let closestIndex = 0;
          let smallestDiff = Infinity;

          cards.forEach((card, idx) => {
            const snapLeft = Math.min(getCardOffset(card), maxScroll);
            const diff = Math.abs(currentLeft - snapLeft);
            if (diff < smallestDiff) {
              smallestDiff = diff;
              closestIndex = idx;
            }
          });

          if (maxScroll > 0 && currentLeft >= maxScroll - 2 && activeIndex === cards.length - 1) {
            closestIndex = cards.length - 1;
          }

          actualizarUI(closestIndex, false);
        }, 80);
      });

      window.addEventListener('resize', () => {
        actualizarUI(activeIndex, false);
      });

      actualizarUI(0, false);
    });
  }

  inicializarCarruselTestimonios();
})();

/* SNIPPET 2 - FAQ accordion accesible
   Generado con Google AI Studio (Gemini): ARIA, un panel abierto a la vez y navegación con flechas. */
(function () {
  'use strict';

  // Sincroniza el estado ARIA del botón y la visibilidad del panel controlado
  function setPanelState(container, trigger, isOpen) {
    var panelId = trigger.getAttribute('aria-controls');
    if (!panelId) {
      return;
    }

    var panel = container.querySelector('#' + panelId);
    if (!panel) {
      return;
    }

    trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    panel.hidden = !isOpen;
  }

  // Cierra todos los paneles del acordeón excepto el botón opcional indicado
  function closeOtherPanels(container, triggers, activeTrigger) {
    triggers.forEach(function (trigger) {
      if (trigger !== activeTrigger) {
        setPanelState(container, trigger, false);
      }
    });
  }

  // Gestiona la navegación por teclado entre encabezados del acordeón
  function handleKeyNavigation(event, triggers, currentIndex) {
    var targetIndex = null;

    if (event.key === 'ArrowDown') {
      targetIndex = (currentIndex + 1) % triggers.length;
    } else if (event.key === 'ArrowUp') {
      targetIndex = (currentIndex - 1 + triggers.length) % triggers.length;
    } else if (event.key === 'Home') {
      targetIndex = 0;
    } else if (event.key === 'End') {
      targetIndex = triggers.length - 1;
    }

    if (targetIndex !== null) {
      event.preventDefault();
      triggers[targetIndex].focus();
    }
  }

  // Inicializa cada instancia del componente FAQ marcada con [data-lp-faq]
  function initFaqAccordion(container) {
    var triggers = Array.prototype.slice.call(
      container.querySelectorAll('.lp-fitzone-faq-trigger')
    );

    if (triggers.length === 0) {
      return;
    }

    triggers.forEach(function (trigger, index) {
      // Garantiza estado inicial coherente al cargar
      var initiallyExpanded = trigger.getAttribute('aria-expanded') === 'true';
      setPanelState(container, trigger, initiallyExpanded);

      // El evento click cubre activación por puntero, Enter y Espacio de forma nativa en <button>
      trigger.addEventListener('click', function () {
        var isCurrentlyOpen = trigger.getAttribute('aria-expanded') === 'true';
        closeOtherPanels(container, triggers, trigger);
        setPanelState(container, trigger, !isCurrentlyOpen);
      });

      // Soporte adicional de flechas, Inicio y Fin para accesibilidad por teclado
      trigger.addEventListener('keydown', function (event) {
        handleKeyNavigation(event, triggers, index);
      });
    });
  }

  // Arranca todos los acordeones FAQ presentes en el documento
  function initAllFaq() {
    var faqContainers = document.querySelectorAll('[data-lp-faq]');
    faqContainers.forEach(initFaqAccordion);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllFaq);
  } else {
    initAllFaq();
  }
})();

/* SNIPPET 3 - Barra de cupos accesible
   Generado con Google AI Studio (Gemini). Anima barra y contador al entrar en pantalla. */
(function () {
  'use strict';

  // Inicializa todos los bloques de cupos presentes en el documento
  function initCuposWidgets() {
    const widgets = document.querySelectorAll('[data-lp-cupos]');
    if (!widgets.length) {
      return;
    }

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    widgets.forEach(function (widget) {
      setupWidget(widget, prefersReducedMotion);
    });
  }

  // Configura los datos, atributos ARIA y disparo de animación de un bloque individual
  function setupWidget(widget, prefersReducedMotion) {
    const rawTotal = parseInt(widget.getAttribute('data-total') || '0', 10);
    const rawTaken = parseInt(widget.getAttribute('data-taken') || '0', 10);

    const total = Number.isFinite(rawTotal) && rawTotal > 0 ? rawTotal : 0;
    const taken = Number.isFinite(rawTaken)
      ? Math.min(Math.max(rawTaken, 0), total)
      : 0;
    const remaining = Math.max(0, total - taken);
    const percent = total > 0 ? Math.round((taken / total) * 100) : 0;

    const countEl = widget.querySelector('[data-lp-cupos-count]');
    const srEl = widget.querySelector('[data-lp-cupos-sr]');
    const ratioEl = widget.querySelector('[data-lp-cupos-ratio]');
    const barEl = widget.querySelector('[data-lp-cupos-bar]');
    const fillEl = widget.querySelector('[data-lp-cupos-fill]');

    if (!fillEl || !barEl) {
      return;
    }

    // Actualiza textos estáticos y atributos ARIA de forma segura sin innerHTML
    if (ratioEl) {
      ratioEl.textContent = taken + ' de ' + total + ' reservados';
    }
    if (srEl) {
      srEl.textContent = String(remaining);
    }

    barEl.setAttribute('aria-valuemin', '0');
    barEl.setAttribute('aria-valuemax', String(total));
    barEl.setAttribute('aria-valuenow', String(taken));
    barEl.setAttribute(
      'aria-valuetext',
      taken + ' de ' + total + ' pases reservados; quedan ' + remaining + ' disponibles'
    );

    // Si el usuario prefiere movimiento reducido, aplica el estado final de inmediato
    if (prefersReducedMotion) {
      if (countEl) {
        countEl.textContent = String(remaining);
      }
      fillEl.style.width = percent + '%';
      return;
    }

    // Prepara estado visual inicial antes de entrar en pantalla
    if (countEl) {
      countEl.textContent = '0';
    }
    fillEl.style.width = '0%';

    let hasAnimated = false;

    function triggerReveal() {
      if (hasAnimated) {
        return;
      }
      hasAnimated = true;

      // Fuerza un frame limpio para activar la transición CSS de la barra
      window.requestAnimationFrame(function () {
        fillEl.style.width = percent + '%';
      });

      if (countEl) {
        animateCounter(countEl, remaining, 550);
      }
    }

    // Observa la entrada en viewport con IntersectionObserver
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              triggerReveal();
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );

      observer.observe(widget);
      return;
    }

    // Plan B para navegadores sin IntersectionObserver: detección por scroll y viewport
    function checkVisibilityFallback() {
      const rect = widget.getBoundingClientRect();
      const viewportHeight =
        window.innerHeight || document.documentElement.clientHeight;

      if (rect.top <= viewportHeight * 0.9 && rect.bottom >= 0) {
        triggerReveal();
        window.removeEventListener('scroll', checkVisibilityFallback);
        window.removeEventListener('resize', checkVisibilityFallback);
      }
    }

    window.addEventListener('scroll', checkVisibilityFallback, { passive: true });
    window.addEventListener('resize', checkVisibilityFallback, { passive: true });
    checkVisibilityFallback();
  }

  // Anima el contador numérico con desaceleración suave mediante requestAnimationFrame
  function animateCounter(element, target, duration) {
    if (target <= 0) {
      element.textContent = '0';
      return;
    }

    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.round(easedProgress * target);

      element.textContent = String(currentValue);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        element.textContent = String(target);
      }
    }

    window.requestAnimationFrame(step);
  }

  // Ejecuta la inicialización cuando el DOM está listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCuposWidgets);
  } else {
    initCuposWidgets();
  }
})();

/* SNIPPET 4 - Botón "volver arriba" con anillo de progreso
   Generado con Google AI Studio (Gemini). */
(function () {
  'use strict';

  /* Selección del botón y verificación de existencia en el DOM */
  const backToTopButton = document.querySelector('.lp-fitzone-top');
  if (!backToTopButton) {
    return;
  }

  /* Constantes de configuración y detección de preferencia de movimiento reducido */
  const SCROLL_THRESHOLD_PX = 400;
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let animationFrameId = null;

  /* Calcula el porcentaje de avance y actualiza la visibilidad y el anillo de progreso */
  const updateScrollProgress = function () {
    animationFrameId = null;

    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progressPercent =
      maxScroll > 0
        ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100))
        : 0;

    backToTopButton.style.setProperty(
      '--lp-progress',
      progressPercent.toFixed(2) + '%'
    );

    const shouldHide = scrollTop <= SCROLL_THRESHOLD_PX;
    if (backToTopButton.hidden !== shouldHide) {
      backToTopButton.hidden = shouldHide;
    }
  };

  /* Programa la actualización visual en el siguiente frame disponible */
  const scheduleProgressUpdate = function () {
    if (animationFrameId !== null) {
      return;
    }
    animationFrameId = window.requestAnimationFrame(updateScrollProgress);
  };

  /* Desplaza la ventana al inicio respetando prefers-reduced-motion */
  const handleBackToTopClick = function () {
    const scrollBehavior = reducedMotionQuery.matches ? 'auto' : 'smooth';
    window.scrollTo({
      top: 0,
      behavior: scrollBehavior,
    });
  };

  /* Registro de eventos pasivos de scroll/redimensión y clic del botón */
  window.addEventListener('scroll', scheduleProgressUpdate, { passive: true });
  window.addEventListener('resize', scheduleProgressUpdate, { passive: true });
  backToTopButton.addEventListener('click', handleBackToTopClick);

  /* Sincronización inicial al cargar el script */
  updateScrollProgress();
})();
