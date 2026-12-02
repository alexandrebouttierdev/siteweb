'use client';

import Image from 'next/image';
import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import type { Shot } from '@/lib/projects';

const MONO = 'var(--font-mono)';

export function ShotGallery({ shots, name }: { shots: Shot[]; name: string }) {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = shots[i] ?? shots[0];

  const select = (k: number) => {
    const n = (k + shots.length) % shots.length;
    setI(n);
    tabs.current[n]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') select(i + 1);
    else if (e.key === 'ArrowLeft') select(i - 1);
    else if (e.key === 'Home') select(0);
    else if (e.key === 'End') select(shots.length - 1);
    else return;
    e.preventDefault();
  };

  const thumbBase: CSSProperties = { flex: 'none', width: 132, height: 82, padding: 0, borderRadius: 8, overflow: 'hidden', cursor: 'pointer', background: '#0b111b', transition: 'opacity .2s, border-color .2s' };

  return (
    <>
      <figure
        id="capture"
        role="tabpanel"
        aria-label={cur.caption}
        style={{ margin: 0, border: '1px solid #31445c', borderRadius: 14, overflow: 'hidden', background: '#0b111b', boxShadow: '0 24px 80px rgba(0,0,0,.35)' }}
      >
        <div
          aria-hidden="true"
          style={{ height: 36, borderBottom: '1px solid #263346', display: 'flex', alignItems: 'center', gap: 6, padding: '0 14px', font: `.66rem ${MONO}`, color: '#8394aa', background: '#0e1520' }}
        >
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#516174' }} />
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#516174' }} />
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#516174' }} />
          <span style={{ flex: 1, textAlign: 'center', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{cur.bar}</span>
        </div>
        <Image
          key={cur.src}
          src={cur.src}
          width={cur.width}
          height={cur.height}
          alt={`${name} : ${cur.caption}`}
          priority={i === 0}
          sizes="(max-width: 1200px) 100vw, 1160px"
          style={{ display: 'block', width: '100%', height: 'auto', background: 'repeating-linear-gradient(135deg,#0f141d 0 10px,#111722 10px 20px)' }}
        />
      </figure>
      {shots.length > 1 && (
        <div role="tablist" aria-label="Choisir une capture" className="thumbs" onKeyDown={onKey} style={{ marginTop: 14, display: 'flex', gap: 10, overflowX: 'auto', padding: '2px 2px 6px' }}>
          {shots.map((s, k) => {
            const on = k === i;
            return (
              <button
                key={s.src}
                ref={(el) => {
                  tabs.current[k] = el;
                }}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="capture"
                tabIndex={on ? 0 : -1}
                aria-label={s.caption}
                onClick={() => setI(k)}
                style={on ? { ...thumbBase, border: '1px solid #69a8ff', boxShadow: '0 0 0 3px rgba(105,168,255,.15)' } : { ...thumbBase, border: '1px solid #252d3a', opacity: 0.6 }}
              >
                <Image src={s.src} width={s.width} height={s.height} alt="" sizes="132px" style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top left' }} />
              </button>
            );
          })}
        </div>
      )}
      <p aria-live="polite" style={{ margin: '6px 0 0', font: `.7rem ${MONO}`, color: '#71839b' }}>
        {cur.caption}
      </p>
    </>
  );
}
