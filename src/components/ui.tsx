import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { LEVELS, type Skill, type TimelineEntry } from '@/lib/home-data';
import { projectPath, type Project, type Tech } from '@/lib/projects';
import { asset } from '@/lib/site';

const MONO = 'var(--font-mono)';

export function TechIcon({ src }: { src: string }) {
  return (
    <span
      aria-hidden="true"
      style={{ display: 'inline-block', width: '1.15em', height: '1.15em', flex: 'none', background: `url(${src}) center / contain no-repeat` }}
    />
  );
}

/** Logo officiel de l'ENI École Informatique (texte gris foncé) : posé sur une pastille blanche pour rester lisible sur fond sombre. */
export function EniLogo({ height = 22, style }: { height?: number; style?: CSSProperties }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', flex: 'none', padding: `${Math.round(height * 0.2)}px ${Math.round(height * 0.38)}px`, borderRadius: 7, background: '#fff', ...style }}>
      <img src={asset('/icons/eni-ecole-informatique.png')} alt="ENI École Informatique" width={210} height={54} style={{ display: 'block', height, width: 'auto' }} />
    </span>
  );
}

export function StagePulse() {
  return (
    <span aria-hidden="true" style={{ position: 'relative', width: 12, height: 12, flex: 'none' }}>
      <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: '#63d6a1', animation: 'ping 1.8s cubic-bezier(0,0,.2,1) infinite' }} />
      <span style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: '#63d6a1' }} />
    </span>
  );
}

export function Cursor() {
  return (
    <span
      aria-hidden="true"
      style={{ display: 'inline-block', width: '.6em', height: '1.1em', verticalAlign: '-.2em', background: '#69a8ff', animation: 'blink 1.1s step-end infinite' }}
    />
  );
}

/** Pastille de techno (carte MonoOps). */
export function TechPill({ tech }: { tech: Tech }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 9px', border: '1px solid #293445', borderRadius: 7, color: '#c6d1df', font: `.7rem ${MONO}` }}>
      {tech.icon && <TechIcon src={tech.icon} />}
      {tech.name}
    </span>
  );
}

export function SkillCard({ skill }: { skill: Skill }) {
  return (
    <article
      data-reveal=""
      style={{ padding: '22px 20px', border: '1px solid #252d3a', borderRadius: 12, background: 'linear-gradient(145deg,rgba(20,27,38,.9),rgba(14,18,25,.8))', display: 'flex', flexDirection: 'column', gap: 10 }}
    >
      <span style={{ color: '#69a8ff', font: `.7rem ${MONO}` }}>{skill.idx}</span>
      <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>{skill.name}</h3>
      <p style={{ color: '#9aa6b7', fontSize: '.8rem', margin: 0, lineHeight: 1.6 }}>{skill.desc}</p>
      <ul style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6, padding: 0, marginBottom: 0, listStyle: 'none' }}>
        {skill.items.map((t) => {
          const [color, label] = LEVELS[t.level];
          const dot: CSSProperties =
            t.level === 'lab'
              ? { width: 6, height: 6, borderRadius: '50%', border: '1.5px solid #a68bfa', marginLeft: 2 }
              : { width: 6, height: 6, borderRadius: '50%', background: color, marginLeft: 2 };
          return (
            <li
              key={t.name}
              title={label}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '6px 10px', border: '1px solid #293445', borderRadius: 7, color: '#dbe3ee', font: `.72rem ${MONO}`, background: 'rgba(255,255,255,.018)' }}
            >
              {t.icon && <TechIcon src={t.icon} />}
              {t.mono && (
                <span aria-hidden="true" style={{ width: 14, height: 14, borderRadius: 3, background: '#edf2f8', color: '#0b0d12', fontSize: 9, display: 'grid', placeItems: 'center' }}>
                  {t.mono}
                </span>
              )}
              {t.name}
              <span style={dot} />
              <span className="sr-only"> ({label})</span>
            </li>
          );
        })}
      </ul>
    </article>
  );
}

export function ProjectCard({ project: p }: { project: Project }) {
  const phoneStyle = (i: number): CSSProperties => ({
    position: 'relative',
    height: i === 1 ? '118%' : '104%',
    width: 'auto',
    borderRadius: 14,
    border: '1px solid ' + (i === 1 ? '#3d5a8a' : '#31445c'),
    background: '#11151d',
    boxShadow: '0 16px 38px rgba(0,0,0,.45)',
    marginTop: i === 1 ? 0 : 18,
  });
  return (
    <Link
      href={projectPath(p.slug)}
      className="h-card"
      data-reveal=""
      style={{ display: 'flex', flexDirection: 'column', border: '1px solid #252d3a', borderRadius: 15, background: '#11151d', overflow: 'hidden', color: '#edf2f8', transition: 'border-color .25s,transform .25s' }}
    >
      <div
        style={{ aspectRatio: '16/9', position: 'relative', overflow: 'hidden', borderBottom: '1px solid #252d3a', background: 'radial-gradient(ellipse at 50% 60%,rgba(55,122,198,.14),transparent 70%),#0e131b' }}
      >
        {p.mobile && p.phones ? (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', justifyContent: 'center', alignItems: 'flex-start', gap: 12, paddingTop: 26 }}>
            {p.phones.map((ph, i) => (
              <Image
                key={ph.src}
                src={ph.src}
                width={ph.width}
                height={ph.height}
                alt={`${p.name} : capture ${i + 1}`}
                sizes="(max-width: 640px) 30vw, 160px"
                style={phoneStyle(i)}
              />
            ))}
          </div>
        ) : p.cover ? (
          <Image
            src={p.cover.src}
            width={p.cover.width}
            height={p.cover.height}
            alt={p.cover.alt}
            sizes="(max-width: 980px) 100vw, 560px"
            style={{ position: 'absolute', left: 24, top: 24, width: 'calc(100% - 24px)', height: 'auto', border: '1px solid #31445c', borderRadius: '9px 0 0 0', boxShadow: '0 16px 38px rgba(0,0,0,.4)' }}
          />
        ) : null}
      </div>
      <div style={{ padding: '24px 26px 26px', display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', font: `.68rem ${MONO}`, color: '#9aa6b7', letterSpacing: '.04em' }}>
          <span>
            <span style={{ color: '#69a8ff' }}>{p.idx}</span> · {p.platforms}
          </span>
          <span style={{ color: p.status === 'Production' ? '#63d6a1' : '#a68bfa' }}>● {p.status}</span>
        </div>
        <h3 style={{ fontSize: '1.55rem', letterSpacing: '-.05em', margin: 0, fontWeight: 800 }}>{p.name}</h3>
        <p style={{ color: '#9aa6b7', fontSize: '.86rem', margin: 0, textWrap: 'pretty' }}>{p.summary}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
          {p.cardStack.map((t) => (
            <span key={t} style={{ padding: '4px 9px', border: '1px solid #293445', borderRadius: 7, color: '#c6d1df', font: `.68rem ${MONO}` }}>
              {t}
            </span>
          ))}
        </div>
        <span style={{ marginTop: 'auto', paddingTop: 10, fontSize: '.84rem', fontWeight: 700, color: '#69a8ff' }}>
          Voir le projet <span aria-hidden="true">→</span>
          <span className="sr-only"> {p.name}</span>
        </span>
      </div>
    </Link>
  );
}

export function TimelineItem({ item: t, last }: { item: TimelineEntry; last: boolean }) {
  return (
    <li style={{ position: 'relative', paddingTop: 30 }}>
      <span
        aria-hidden="true"
        data-anim="tl-line"
        style={last ? { display: 'none' } : { position: 'absolute', top: 7, left: 20, right: -18, height: 1, background: '#355273' }}
      />
      <span aria-hidden="true" style={t.dot} />
      <p style={{ margin: 0, color: '#69a8ff', font: `.72rem ${MONO}` }}>{t.date}</p>
      <h3 style={{ fontSize: '.98rem', margin: '8px 0 4px', fontWeight: 700 }}>{t.title}</h3>
      <p style={{ color: '#9aa6b7', fontSize: '.8rem', margin: 0 }}>{t.place}</p>
      {t.eni && <EniLogo height={22} style={{ marginTop: 10 }} />}
      <p style={{ color: '#71839b', fontSize: '.76rem', margin: '6px 0 0' }}>{t.note}</p>
    </li>
  );
}
