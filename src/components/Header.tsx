'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { NAV_LINKS } from '@/lib/home-data';
import { LogoMark } from './Logo';

const WRAP = { width: 'min(1160px,calc(100% - 40px))', margin: '0 auto' } as const;

const headerStyle = {
  position: 'sticky',
  top: 0,
  zIndex: 20,
  backdropFilter: 'blur(18px)',
  WebkitBackdropFilter: 'blur(18px)',
  background: 'rgba(11,13,18,.82)',
  borderBottom: '1px solid rgba(255,255,255,.07)',
} as const;

/** En-tête de la page d'accueil : liens d'ancre, section active, menu mobile. */
export function HomeHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const onScroll = () => {
      let cur: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) cur = id;
      }
      setActive(cur);
    };
    const onResize = () => {
      if (window.innerWidth >= 1020) setOpen(false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header style={headerStyle}>
      <nav aria-label="Navigation principale" style={{ ...WRAP, minHeight: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
        <a href="#accueil" aria-label="Alexandre Bouttier, accueil" className="h-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 11, color: '#edf2f8' }}>
          <LogoMark />
        </a>
        <div className="nav-desktop">
          <ul style={{ display: 'flex', alignItems: 'center', gap: 26, fontSize: '.84rem', listStyle: 'none', margin: 0, padding: 0 }}>
            {NAV_LINKS.map((l) => {
              const on = active === l.href.slice(1);
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    aria-current={on ? 'true' : undefined}
                    className="h-nav"
                    style={{ color: on ? '#edf2f8' : '#c4cedb', whiteSpace: 'nowrap', boxShadow: on ? '0 1px 0 #69a8ff' : 'none', paddingBottom: 2 }}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#contact"
            className="h-lift"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 9, border: '1px solid #252d3a', borderRadius: 999, padding: '10px 16px', color: '#edf2f8', fontSize: '.82rem', fontWeight: 700, whiteSpace: 'nowrap' }}
          >
            <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: '50%', background: '#63d6a1', boxShadow: '0 0 0 3px rgba(99,214,161,.18)' }} />
            Stage TSSR 2027 · Me contacter <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="nav-mobile">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            style={{ minHeight: 44, minWidth: 44, border: '1px solid #252d3a', color: '#edf2f8', background: 'transparent', borderRadius: 10, padding: '0 14px', font: '600 .85rem var(--font-sans)', cursor: 'pointer' }}
          >
            {open ? 'Fermer' : 'Menu'}
          </button>
        </div>
      </nav>
      <div
        id="menu-mobile"
        hidden={!open}
        style={{ flexDirection: 'column', padding: '6px 20px 22px', background: '#0e121a', borderTop: '1px solid #252d3a', display: open ? 'flex' : 'none', maxHeight: 'calc(100dvh - 72px)', overflowY: 'auto' }}
      >
        {NAV_LINKS.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', minHeight: 52, borderBottom: '1px solid #1b212c', color: '#edf2f8', fontSize: '1.1rem', fontWeight: 700, letterSpacing: '-.03em' }}
          >
            <span>{l.label}</span>
            <span aria-hidden="true" style={{ font: '.7rem var(--font-mono)', color: '#69a8ff' }}>
              0{i + 1}
            </span>
          </a>
        ))}
      </div>
    </header>
  );
}

/** En-tête des pages projet. */
export function ProjectHeader() {
  return (
    <header style={headerStyle}>
      <nav aria-label="Navigation" style={{ ...WRAP, minHeight: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
        <Link href="/" aria-label="Alexandre Bouttier, accueil" style={{ display: 'inline-flex' }}>
          <LogoMark />
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'clamp(12px,3vw,26px)', fontSize: '.84rem' }}>
          <Link href="/#projets" className="h-nav" style={{ color: '#c4cedb', whiteSpace: 'nowrap', minHeight: 44, display: 'inline-flex', alignItems: 'center' }}>
            ←&nbsp;<span className="hide-xs">Tous les projets</span>
            <span className="show-xs">Projets</span>
          </Link>
          <Link
            href="/#contact"
            className="h-lift"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 9, minHeight: 40, border: '1px solid #252d3a', borderRadius: 999, padding: '0 16px', color: '#edf2f8', fontSize: '.82rem', fontWeight: 700, whiteSpace: 'nowrap' }}
          >
            Me contacter ↗
          </Link>
        </div>
      </nav>
    </header>
  );
}
