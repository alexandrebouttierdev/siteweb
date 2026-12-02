'use client';

import { useEffect } from 'react';

/**
 * Animations d'apparition et de décor (terminal, LED, flux réseau).
 * Purement progressives : sans JavaScript ou avec « mouvement réduit », tout reste visible.
 */
export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    // Lève le masquage initial (globals.css), une fois les animations lancées ou impossibles.
    const ready = () => root.setAttribute('data-motion', '');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window) || !Element.prototype.animate) return ready();

    const E = 'cubic-bezier(.2,.7,.2,1)';
    const animations: Animation[] = [];
    const added: HTMLElement[] = [];
    const run = (el: Element, k: Keyframe[], o: KeyframeAnimationOptions) => animations.push(el.animate(k, o));

    const hero = document.querySelector('[data-anim="hero"]');
    if (hero) [...hero.children].forEach((el, i) => run(el, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: 60 + i * 70, easing: E, fill: 'backwards' }));

    const term = document.querySelector('[data-anim="term"]');
    if (term)
      [...term.children].forEach((el, i) => {
        const cmd = !!el.querySelector('span');
        run(el, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: cmd ? 650 : 1, delay: 700 + i * 380, easing: cmd ? 'steps(28, end)' : 'linear', fill: 'backwards' });
      });

    // Les animations d'entrée ci-dessus tiennent déjà leur état de départ (fill: backwards).
    ready();

    document.querySelectorAll('[data-anim="led"]').forEach((el, i) =>
      run(el, [{ opacity: 1 }, { opacity: 0.3 }, { opacity: 1 }], { duration: 1400 + ((i * 523) % 1800), delay: (i * 337) % 1200, iterations: Infinity, easing: 'ease-in-out' }),
    );

    const pk = document.querySelector('[data-anim="packet"]');
    if (pk)
      run(pk, [{ left: 'calc(100% - 7px)', opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.88 }, { left: '0%', opacity: 0 }], { duration: 2800, iterations: Infinity, easing: 'ease-in-out' });

    document.querySelectorAll<HTMLElement>('[data-anim="flow"]').forEach((el, i) => {
      const dot = document.createElement('span');
      const vertical = el.offsetHeight > el.offsetWidth;
      dot.style.cssText =
        'position:absolute;width:5px;height:5px;border-radius:50%;background:#69a8ff;box-shadow:0 0 8px #69a8ff;' + (vertical ? 'left:-2px;top:0' : 'top:-2px;left:0');
      el.appendChild(dot);
      added.push(dot);
      run(
        dot,
        vertical
          ? [{ top: '0%', opacity: 0 }, { opacity: 1, offset: 0.2 }, { top: 'calc(100% - 5px)', opacity: 0 }]
          : [{ left: '0%', opacity: 0 }, { opacity: 1, offset: 0.2 }, { left: 'calc(100% - 5px)', opacity: 0 }],
        { duration: 1800, delay: i * 600, iterations: Infinity, easing: 'ease-in-out' },
      );
    });

    const drawTimeline = (ol: Element) =>
      ol.querySelectorAll<HTMLElement>('[data-anim="tl-line"]').forEach((el, i) => {
        el.style.transformOrigin = 'left center';
        run(el, [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: 700, delay: 250 + i * 220, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'backwards' });
      });

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          const siblings = el.parentElement ? [...el.parentElement.children].filter((c) => c.hasAttribute('data-reveal')) : [el];
          const d = Math.min(siblings.indexOf(el), 5) * 90;
          el.style.transitionDelay = d + 'ms';
          el.style.opacity = '1';
          el.style.translate = '0 0';
          setTimeout(() => (el.style.transitionDelay = '0ms'), d + 800);
          if (el.dataset.anim === 'timeline') drawTimeline(el);
          io.unobserve(el);
        }),
      { threshold: 0.08 },
    );

    const t = setTimeout(
      () =>
        document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
          if (el.getBoundingClientRect().top < window.innerHeight) return;
          el.style.opacity = '0';
          el.style.translate = '0 16px';
          el.style.transition = `opacity .7s ${E}, translate .7s ${E}, border-color .25s, transform .25s`;
          io.observe(el);
        }),
      50,
    );

    return () => {
      clearTimeout(t);
      io.disconnect();
      animations.forEach((a) => a.cancel());
      added.forEach((n) => n.remove());
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        el.style.opacity = '';
        el.style.translate = '';
      });
    };
  }, []);

  return null;
}
