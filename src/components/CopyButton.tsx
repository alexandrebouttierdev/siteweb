'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';

type Props = { text: string; label?: string; style?: CSSProperties; className?: string; ariaLabel?: string };

const DEFAULT_STYLE: CSSProperties = {
  minHeight: 40,
  padding: '0 14px',
  border: '1px solid #293445',
  borderRadius: 999,
  background: 'transparent',
  color: '#c4cedb',
  font: '600 .76rem var(--font-sans)',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
};

export function CopyButton({ text, label = 'Copier', style, className = 'h-copy', ariaLabel }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* presse-papiers indisponible : on affiche quand même le retour */
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button type="button" onClick={copy} className={className} aria-label={ariaLabel} style={style ?? DEFAULT_STYLE}>
      <span aria-live="polite">{copied ? 'Copié ✓' : label}</span>
    </button>
  );
}
