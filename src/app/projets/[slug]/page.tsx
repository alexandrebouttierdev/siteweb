import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { CSSProperties } from 'react';
import { CopyButton } from '@/components/CopyButton';
import { Footer } from '@/components/Footer';
import { ProjectHeader } from '@/components/Header';
import { JsonLd } from '@/components/JsonLd';
import { ShotGallery } from '@/components/ShotGallery';
import { TechIcon } from '@/components/ui';
import { OG_SIZE } from '@/lib/og';
import { getProject, PROJECTS, projectPath } from '@/lib/projects';
import { absoluteAssetUrl, absoluteUrl, SITE, truncate } from '@/lib/site';

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const title = `${p.name} · ${p.kind}`;
  const description = truncate(p.summary);
  const path = projectPath(p.slug);
  const og = `${path}/og.png`;
  return {
    title,
    description,
    keywords: [p.name, ...p.keywords, 'Alexandre Bouttier', 'portfolio'],
    alternates: { canonical: path },
    openGraph: { type: 'article', url: path, title: `${title} — ${SITE.shortTitle}`, description, siteName: SITE.shortTitle, locale: SITE.locale, images: [{ url: og, ...OG_SIZE, alt: `${p.name} — ${SITE.shortTitle}`, type: 'image/png' }] },
    twitter: { card: 'summary_large_image', title: `${title} — ${SITE.shortTitle}`, description, images: [{ url: og, alt: `${p.name} — ${SITE.shortTitle}` }] },
  };
}

const MONO = 'var(--font-mono)';
const INSTALL = 'curl -fsSL https://raw.githubusercontent.com/alexandrebouttierdev/monoops/main/install.sh | sudo bash';

const btn = (primary: boolean): CSSProperties => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 9,
  minHeight: 44,
  borderRadius: 999,
  padding: '0 18px',
  fontSize: '.84rem',
  fontWeight: 700,
  whiteSpace: 'nowrap',
  border: '1px solid ' + (primary ? '#69a8ff' : '#252d3a'),
  background: primary ? '#69a8ff' : 'transparent',
  color: primary ? '#08111c' : '#edf2f8',
});

const eyebrow: CSSProperties = { margin: 0, color: '#66e0d1', font: `500 .72rem ${MONO}`, letterSpacing: '.12em', textTransform: 'uppercase' };

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const i = PROJECTS.findIndex((x) => x.slug === p.slug);
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const mark = (c: string): CSSProperties => ({ color: c, fontFamily: MONO, fontSize: '.8rem' });
  const columns = [
    { idx: '01', title: 'Fonctionnalités', items: p.features, glyph: '+', mark: mark('#66e0d1') },
    { idx: '02', title: 'Défis techniques', items: p.challenges, glyph: '›', mark: mark('#a68bfa') },
    { idx: '03', title: 'Résultats', items: p.results, glyph: '✓', mark: mark('#69a8ff') },
  ];

  const url = absoluteUrl(projectPath(p.slug));
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': url + '#app',
        name: p.name,
        description: p.summary,
        applicationCategory: p.category,
        operatingSystem: p.operatingSystem,
        url,
        sameAs: p.links.map((l) => l.href),
        image: (p.shots?.[0] ?? p.phones?.[0]) ? absoluteAssetUrl((p.shots?.[0] ?? p.phones![0]).src) : undefined,
        dateCreated: p.year,
        author: { '@type': 'Person', '@id': absoluteUrl('/#alexandre'), name: SITE.name, url: SITE.url },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
        inLanguage: 'fr',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE.url },
          { '@type': 'ListItem', position: 2, name: 'Projets', item: absoluteUrl('/#projets') },
          { '@type': 'ListItem', position: 3, name: p.name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={ld} />
      <div style={{ minHeight: '100vh' }}>
        <ProjectHeader />
        <main id="contenu" style={{ width: 'min(1160px,calc(100% - 40px))', margin: '0 auto' }}>
          <nav aria-label="Fil d'Ariane" style={{ paddingTop: 20, font: `.68rem ${MONO}`, color: '#71839b', letterSpacing: '.06em' }}>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <li>
                <Link href="/" className="h-link" style={{ color: '#9aa6b7' }}>
                  Accueil
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/#projets" className="h-link" style={{ color: '#9aa6b7' }}>
                  Projets
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" style={{ color: '#c4cedb' }}>
                {p.name}
              </li>
            </ol>
          </nav>

          <section
            style={{
              padding: 'clamp(28px,6vw,64px) 0 clamp(32px,5vw,48px)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,420px),1fr))',
              gap: 'clamp(28px,5vw,60px)',
              alignItems: 'end',
            }}
          >
            <div style={{ minWidth: 0 }}>
              <p style={{ ...eyebrow, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <span style={{ color: '#69a8ff', whiteSpace: 'nowrap' }}>{p.idx} / {String(PROJECTS.length).padStart(2, '0')}</span>
                <span style={{ whiteSpace: 'nowrap' }}>{p.platforms}</span>
              </p>
              <h1 style={{ fontSize: 'clamp(2.8rem,6vw,5rem)', lineHeight: 1, letterSpacing: '-.075em', margin: '16px 0 18px', fontWeight: 800 }}>
                {p.name}
                <span className="sr-only"> : {p.kind}</span>
              </h1>
              <p style={{ margin: 0, maxWidth: '30ch', fontSize: 'clamp(1.15rem,1.8vw,1.4rem)', lineHeight: 1.35, fontWeight: 600, letterSpacing: '-.03em', textWrap: 'pretty' }}>{p.tagline}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
                {p.links.map((l, k) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener" className={k === 0 ? 'h-primary' : 'h-lift'} style={btn(k === 0)}>
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
            <dl
              style={{ margin: 0, display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 1, background: '#252d3a', border: '1px solid #252d3a', borderRadius: 14, overflow: 'hidden' }}
            >
              {p.facts.map((f) => (
                <div key={f.k} style={{ background: '#11151d', padding: '16px 18px' }}>
                  <dt style={{ font: `.66rem ${MONO}`, color: '#71839b', letterSpacing: '.1em', textTransform: 'uppercase' }}>{f.k}</dt>
                  <dd style={{ margin: '6px 0 0', fontSize: '.9rem', fontWeight: 600 }}>{f.v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-label="Captures d'écran">
            {p.mobile && p.phones ? (
              <div
                className="phones-stage"
                style={{
                  position: 'relative',
                  border: '1px solid #252d3a',
                  borderRadius: 18,
                  overflow: 'hidden',
                  background: 'radial-gradient(ellipse at 50% 60%,rgba(55,122,198,.16),transparent 70%),linear-gradient(145deg,#121b2a,#0d1119 68%)',
                  padding: 'clamp(28px,5vw,56px) 20px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: 'clamp(12px,3vw,32px)',
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: 0.3,
                    backgroundImage: 'linear-gradient(rgba(124,166,218,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(124,166,218,.12) 1px,transparent 1px)',
                    backgroundSize: '34px 34px',
                  }}
                />
                {p.phones.map((ph, k) => (
                  <Image
                    key={ph.src}
                    src={ph.src}
                    width={ph.width}
                    height={ph.height}
                    alt={`${p.name} : capture ${k + 1}`}
                    priority={k === 1}
                    sizes="(max-width: 800px) 30vw, 240px"
                    style={{
                      position: 'relative',
                      width: k === 1 ? 'min(30%,240px)' : 'min(26%,210px)',
                      height: 'auto',
                      borderRadius: 22,
                      border: '1px solid ' + (k === 1 ? '#3d5a8a' : '#31445c'),
                      background: '#11151d',
                      boxShadow: '0 24px 60px rgba(0,0,0,.5)',
                      transform: k === 0 ? 'translateY(24px)' : k === 2 ? 'translateY(-24px)' : 'none',
                    }}
                  />
                ))}
              </div>
            ) : p.shots ? (
              <ShotGallery shots={p.shots} name={p.name} />
            ) : null}
          </section>

          <section
            style={{
              padding: 'clamp(48px,7vw,80px) 0',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,380px),1fr))',
              gap: 'clamp(28px,5vw,60px)',
              alignItems: 'start',
            }}
          >
            <div>
              <h2 style={eyebrow}>Le projet</h2>
              {p.about.map((para) => (
                <p key={para.slice(0, 24)} style={{ color: '#c4cedb', fontSize: '1rem', margin: '14px 0 0', maxWidth: '64ch', textWrap: 'pretty' }}>
                  {para}
                </p>
              ))}
            </div>
            <div style={{ border: '1px solid #252d3a', borderRadius: 14, background: '#11151d', padding: 22 }}>
              <h2 style={{ margin: '0 0 14px', font: `.66rem ${MONO}`, color: '#71839b', letterSpacing: '.1em', textTransform: 'uppercase' }}>Stack technique</h2>
              <ul style={{ display: 'flex', flexWrap: 'wrap', gap: 8, listStyle: 'none', margin: 0, padding: 0 }}>
                {p.stack.map((t) => (
                  <li
                    key={t.name}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '7px 11px', border: '1px solid #293445', borderRadius: 7, color: '#dbe3ee', font: `.74rem ${MONO}`, background: 'rgba(255,255,255,.018)', whiteSpace: 'nowrap' }}
                  >
                    {t.icon && <TechIcon src={t.icon} />}
                    {t.name}
                  </li>
                ))}
              </ul>
              {p.stats && (
                <dl style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', margin: '20px 0 0', borderTop: '1px solid #252d3a' }}>
                  {p.stats.map((s) => (
                    <div key={s.k} style={{ padding: '16px 0 0', display: 'flex', flexDirection: 'column-reverse' }}>
                      <dt style={{ margin: 0, fontSize: '.74rem', color: '#9aa6b7' }}>{s.k}</dt>
                      <dd style={{ margin: 0, fontSize: '1.6rem', fontWeight: 800, letterSpacing: '-.05em' }}>{s.v}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </section>

          {p.security && (
            <section style={{ padding: '0 0 clamp(48px,7vw,80px)' }}>
              <div
                style={{
                  border: '1px solid #252d3a',
                  borderRadius: 15,
                  background: 'linear-gradient(145deg,#131b28,#10141d)',
                  padding: 'clamp(22px,4vw,36px)',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))',
                  gap: 28,
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0 }}>
                  <p style={eyebrow}>Sécurité</p>
                  <h2 style={{ margin: 0, fontSize: 'clamp(1.6rem,2.6vw,2.2rem)', letterSpacing: '-.06em', lineHeight: 1.15, fontWeight: 800 }}>Sûr par conception, pas par option.</h2>
                  <p style={{ margin: 0, color: '#9aa6b7', fontSize: '.88rem' }}>Un outil d&apos;administration exposé sur le réseau est une cible. Chaque privilège passe par une porte étroite.</p>
                  <div style={{ marginTop: 'auto', paddingTop: 12 }}>
                    <p style={{ margin: '0 0 8px', font: `.64rem ${MONO}`, color: '#71839b', letterSpacing: '.1em' }}>INSTALLATION · DEBIAN 13 · AMD64 / ARM64</p>
                    <div style={{ display: 'flex', border: '1px solid #31445c', borderRadius: 9, overflow: 'hidden', background: '#080d15' }}>
                      <code style={{ flex: 1, minWidth: 0, padding: '12px 14px', font: `.7rem ${MONO}`, color: '#aebdd0', whiteSpace: 'nowrap', overflowX: 'auto' }}>
                        <span style={{ color: '#66e0d1' }}>$</span> {INSTALL}
                      </code>
                      <CopyButton
                        text={INSTALL}
                        ariaLabel="Copier la commande d'installation"
                        className="h-copy"
                        style={{ flex: 'none', minWidth: 80, minHeight: 44, border: 0, borderLeft: '1px solid #31445c', background: '#11151d', color: '#c4cedb', font: `.7rem ${MONO}`, cursor: 'pointer' }}
                      />
                    </div>
                  </div>
                </div>
                <ul
                  className="span-2 span-2-md"
                  style={{
                    listStyle: 'none',
                    margin: 0,
                    padding: 0,
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,200px),1fr))',
                    gap: 1,
                    background: '#263346',
                    border: '1px solid #263346',
                    borderRadius: 10,
                    overflow: 'hidden',
                    minWidth: 0,
                  }}
                >
                  {p.security.map((s) => (
                    <li key={s.t} style={{ background: '#0e131c', padding: '16px 18px' }}>
                      <h3 style={{ margin: 0, fontSize: '.9rem', fontWeight: 700 }}>{s.t}</h3>
                      <p style={{ margin: '4px 0 0', fontSize: '.8rem', color: '#9aa6b7', lineHeight: 1.5 }}>{s.d}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          <section style={{ padding: '0 0 clamp(56px,8vw,88px)', borderTop: '1px solid rgba(255,255,255,.07)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,250px),1fr))', gap: '0 clamp(24px,4vw,48px)' }}>
              {columns.map((c) => (
                <div key={c.idx} style={{ paddingTop: 36 }}>
                  <h2 style={{ margin: 0, display: 'flex', gap: 10, alignItems: 'baseline' }}>
                    <span style={{ font: `.7rem ${MONO}`, color: '#69a8ff' }}>{c.idx}</span>
                    <span style={{ fontSize: '1.1rem', fontWeight: 800, letterSpacing: '-.04em' }}>{c.title}</span>
                  </h2>
                  <ul style={{ listStyle: 'none', margin: '16px 0 0', padding: 0, borderTop: '1px solid #252d3a' }}>
                    {c.items.map((it) => (
                      <li
                        key={it}
                        style={{ display: 'grid', gridTemplateColumns: '18px minmax(0,1fr)', gap: 8, padding: '11px 0', borderBottom: '1px solid #1b212c', fontSize: '.86rem', color: '#c4cedb', lineHeight: 1.55 }}
                      >
                        <span aria-hidden="true" style={c.mark}>
                          {c.glyph}
                        </span>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <nav aria-label="Autres projets" style={{ padding: '0 0 clamp(56px,8vw,96px)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: 16 }}>
              <Link
                href={projectPath(prev.slug)}
                rel="prev"
                className="h-card-sm"
                style={{ display: 'flex', flexDirection: 'column', gap: 6, border: '1px solid #252d3a', borderRadius: 14, padding: '22px 24px', background: '#11151d', color: '#edf2f8' }}
              >
                <span style={{ font: `.68rem ${MONO}`, color: '#71839b' }}>← Projet précédent</span>
                <span style={{ fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-.05em' }}>{prev.name}</span>
                <span style={{ fontSize: '.8rem', color: '#9aa6b7' }}>{prev.kind}</span>
              </Link>
              <Link
                href={projectPath(next.slug)}
                rel="next"
                className="h-card-sm"
                style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end', textAlign: 'right', border: '1px solid #252d3a', borderRadius: 14, padding: '22px 24px', background: '#11151d', color: '#edf2f8' }}
              >
                <span style={{ font: `.68rem ${MONO}`, color: '#71839b' }}>Projet suivant →</span>
                <span style={{ fontSize: '1.4rem', fontWeight: 800, letterSpacing: '-.05em' }}>{next.name}</span>
                <span style={{ fontSize: '.8rem', color: '#9aa6b7' }}>{next.kind}</span>
              </Link>
            </div>
          </nav>
        </main>
        <Footer />
      </div>
    </>
  );
}
