import Image from 'next/image';
import Link from 'next/link';
import { CopyButton } from '@/components/CopyButton';
import { Footer } from '@/components/Footer';
import { HomeHeader } from '@/components/Header';
import { JsonLd } from '@/components/JsonLd';
import { Motion } from '@/components/Motion';
import { Cursor, EniLogo, ProjectCard, SkillCard, StagePulse, TechPill, TimelineItem } from '@/components/ui';
import { MONO_STACK, SKILLS, TIMELINE } from '@/lib/home-data';
import { img } from '@/lib/images';
import { PROJECTS, projectPath } from '@/lib/projects';
import { absoluteUrl, asset, SITE } from '@/lib/site';

const MONO_COVER = img('monoops/overview.webp');
const CARDS = PROJECTS.filter((p) => p.slug !== 'monoops');

const personLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': absoluteUrl('/#alexandre'),
      name: SITE.name,
      givenName: 'Alexandre',
      familyName: 'Bouttier',
      url: SITE.url,
      email: `mailto:${SITE.email}`,
      jobTitle: SITE.jobTitle,
      description: SITE.description,
      address: { '@type': 'PostalAddress', addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: SITE.country },
      sameAs: [SITE.linkedin, SITE.github],
      alumniOf: [{ '@type': 'EducationalOrganization', name: 'La Code Académie (AFPA)', address: 'Rennes' }],
      affiliation: { '@type': 'EducationalOrganization', name: 'ENI École Informatique', address: 'Rennes' },
      knowsAbout: ['Linux', 'Debian', 'systemd', 'Réseaux TCP/IP', 'VLAN', 'OPNsense', 'Docker', 'Ansible', 'Cloudflare Tunnel', 'Traefik', 'CI/CD', 'DevSecOps', 'Supervision', 'DevOps', 'React', 'React Native', 'Node.js', 'NestJS', 'PostgreSQL', 'TypeScript', 'Go', 'Rust'],
      seeks: {
        '@type': 'Demand',
        name: 'Stage Technicien Supérieur Systèmes et Réseaux (TSSR) du 30 mars au 21 mai 2027',
        availabilityStarts: '2027-03-30',
        availabilityEnds: '2027-05-21',
        areaServed: SITE.city,
      },
    },
    {
      '@type': 'WebSite',
      '@id': absoluteUrl('/#site'),
      url: SITE.url,
      name: SITE.title,
      inLanguage: 'fr-FR',
      author: { '@id': absoluteUrl('/#alexandre') },
    },
    {
      '@type': 'ProfilePage',
      '@id': absoluteUrl('/#page'),
      url: SITE.url,
      name: SITE.title,
      inLanguage: 'fr-FR',
      isPartOf: { '@id': absoluteUrl('/#site') },
      mainEntity: { '@id': absoluteUrl('/#alexandre') },
    },
    {
      '@type': 'ItemList',
      name: 'Projets',
      itemListElement: PROJECTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: absoluteUrl(projectPath(p.slug)), name: p.name })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={personLd} />
      <div style={{ minHeight: '100vh' }}>
        <HomeHeader />
        <main id="contenu" style={{ width: 'min(1160px,calc(100% - 40px))', margin: '0 auto' }}>
        <section id="accueil" style={{ padding: "clamp(56px,9vw,96px) 0 clamp(48px,7vw,76px)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,440px),1fr))", gap: "clamp(36px,5vw,60px)", alignItems: "center" }}>
          <div data-anim="hero" style={{ minWidth: "0" }}>
            <a className="h-stage" href="#contact" aria-label="Recherche de stage TSSR du 30 mars au 21 mai 2027, me contacter" style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "12px 16px", maxWidth: "580px", marginBottom: "32px", padding: "12px 12px 12px 16px", border: "1px solid rgba(99,214,161,.5)", borderRadius: "14px", background: "linear-gradient(90deg,rgba(99,214,161,.13),rgba(99,214,161,.03))", color: "#edf2f8", transition: "border-color .2s,transform .2s" }}>
              <StagePulse />
              <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.3", flex: "1", minWidth: "180px" }}>
                <span style={{ font: "500 .66rem var(--font-mono)", color: "#63d6a1", letterSpacing: ".12em" }}>RECHERCHE DE STAGE TSSR</span>
                <span style={{ fontSize: "1.08rem", fontWeight: "800", letterSpacing: "-.03em" }}>30 mars <span style={{ color: "#63d6a1" }}>→</span> 21 mai 2027</span>
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "40px", padding: "0 16px", borderRadius: "999px", background: "#63d6a1", color: "#06140d", fontSize: ".8rem", fontWeight: "800", whiteSpace: "nowrap" }}>Me proposer un stage →</span>
            </a>
            <p style={{ margin: "0", color: "#66e0d1", font: "500 .72rem var(--font-mono)", letterSpacing: ".12em", textTransform: "uppercase" }}>DevOps · Infrastructure · Cloud</p>
            <h1 style={{ fontSize: "clamp(2.65rem,5.4vw,5rem)", lineHeight: "1.04", letterSpacing: "-.075em", margin: "18px 0 22px", fontWeight: "800", textWrap: "balance" }}>Du code à <span style={{ color: "#69a8ff" }}>l'infrastructure.</span></h1>
            <p style={{ fontSize: "1.05rem", fontWeight: "800", margin: "0 0 2px" }}>Alexandre Bouttier</p>
            <p style={{ color: "#c4cedb", fontSize: ".95rem", margin: "0 0 20px" }}>Technicien Systèmes & Réseaux · Rennes, France</p>
            <p style={{ margin: "0 0 12px", maxWidth: "34ch", fontSize: "1.15rem", lineHeight: "1.45", fontWeight: "600", letterSpacing: "-.02em", color: "#edf2f8", textWrap: "pretty" }}>Du développement logiciel à l'automatisation des infrastructures.</p>
            <p style={{ margin: "0", maxWidth: "570px", color: "#9aa6b7", fontSize: "1rem", textWrap: "pretty" }}>Développeur web et mobile de métier, je développe aujourd'hui mes compétences en administration systèmes et réseaux, Linux, conteneurisation et automatisation. Mon objectif : construire des infrastructures fiables, maintenables et évolutives.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", marginTop: "28px" }}>
              <a className="h-primary" href="#projets" style={{ display: "inline-flex", alignItems: "center", gap: "9px", minHeight: "44px", border: "1px solid #69a8ff", borderRadius: "999px", padding: "0 18px", color: "#08111c", background: "#69a8ff", fontSize: ".84rem", fontWeight: "700", transition: ".2s" }}>Voir mes projets <span aria-hidden="true">→</span></a>
              <a className="h-lift" href={SITE.cv} download style={{ display: "inline-flex", alignItems: "center", gap: "9px", minHeight: "44px", border: "1px solid #252d3a", borderRadius: "999px", padding: "0 18px", color: "#edf2f8", fontSize: ".84rem", fontWeight: "700", transition: ".2s" }}>Télécharger mon CV <span aria-hidden="true" style={{ font: ".65rem var(--font-mono)", color: "#9aa6b7" }}>PDF</span></a>
              <a className="h-lift" href="#contact" style={{ display: "inline-flex", alignItems: "center", gap: "9px", minHeight: "44px", border: "1px solid #252d3a", borderRadius: "999px", padding: "0 18px", color: "#edf2f8", fontSize: ".84rem", fontWeight: "700", transition: ".2s" }}>Me contacter</a>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px 22px", marginTop: "24px", color: "#9aa6b7", fontSize: ".78rem" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "9px" }}><span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#69a8ff" }}></span>Rennes, France</span>
              <span style={{ display: "flex", alignItems: "center", gap: "9px" }}>Formation TSSR à <EniLogo height={20} /></span>
            </div>
          </div>

          <div className="hero-visual" role="img" aria-label="Illustration : terminal Linux sur un serveur Debian 13 ex\u00e9cutant des services Docker" style={{ minHeight: "430px", position: "relative", border: "1px solid #252d3a", borderRadius: "18px", overflow: "hidden", background: "linear-gradient(145deg,#121b2a,#0d1119 68%)", boxShadow: "0 24px 80px rgba(0,0,0,.24)" }}>
            <div aria-hidden="true" style={{ position: "absolute", inset: "0", opacity: ".34", backgroundImage: "linear-gradient(rgba(124,166,218,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(124,166,218,.12) 1px,transparent 1px)", backgroundSize: "34px 34px", WebkitMaskImage: "linear-gradient(135deg,#000,transparent 85%)", maskImage: "linear-gradient(135deg,#000,transparent 85%)" }}></div>
            <div style={{ position: "absolute", top: "20px", left: "22px", right: "22px", display: "flex", justifyContent: "space-between", color: "#9fb0c6", font: ".68rem var(--font-mono)", letterSpacing: ".08em" }}><span>PRODUCTION / SELF-HOSTED</span><span style={{ color: "#66e0d1" }}>● online</span></div>
            <div style={{ position: "absolute", zIndex: "2", right: "6%", top: "13%", width: "80%", maxWidth: "430px", border: "1px solid #34445a", borderRadius: "12px", overflow: "hidden", background: "rgba(8,13,21,.94)", boxShadow: "0 20px 55px rgba(0,0,0,.48)", transform: "rotate(-2deg)" }}>
              <div style={{ height: "36px", borderBottom: "1px solid #273344", display: "flex", alignItems: "center", gap: "6px", padding: "0 12px", color: "#8394aa", font: ".65rem var(--font-mono)" }}><span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#516174" }}></span><span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#516174" }}></span><span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#516174" }}></span><span style={{ marginLeft: "8px" }}>alex@debian: ~</span></div>
              <div data-anim="term" style={{ padding: "18px 20px 22px", font: ".74rem/1.95 var(--font-mono)", color: "#aebdd0", overflow: "hidden", whiteSpace: "nowrap" }}>
                <div><span style={{ color: "#66e0d1" }}>alex@debian:~$</span> hostnamectl | grep System</div>
                <div style={{ color: "#69a8ff" }}>Operating System: Debian GNU/Linux 13</div>
                <div><span style={{ color: "#66e0d1" }}>alex@debian:~$</span> systemctl is-active docker monoops</div>
                <div style={{ color: "#69a8ff" }}>active</div>
                <div style={{ color: "#69a8ff" }}>active</div>
                <div><span style={{ color: "#66e0d1" }}>alex@debian:~$</span> ansible-playbook site.yml --check</div>
                <div style={{ marginTop: "6px" }}><span style={{ color: "#66e0d1" }}>alex@debian:~$</span> <Cursor /></div>
              </div>
            </div>
            <div aria-hidden="true" style={{ position: "absolute", left: "8%", bottom: "11%", display: "flex", alignItems: "flex-end", gap: "12px", zIndex: "1" }}>
              <div style={{ width: "66px", height: "128px", padding: "10px 8px", border: "1px solid #355477", borderRadius: "8px", background: "linear-gradient(110deg,#1b2b40,#101a29)", display: "flex", flexDirection: "column", gap: "7px" }}><span style={{ height: "22px", border: "1px solid #2c4563", borderRadius: "4px", display: "flex", justifyContent: "flex-end", alignItems: "center", paddingRight: "6px" }}><span data-anim="led" style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#66e0d1", boxShadow: "0 0 9px #66e0d1" }}></span></span><span style={{ height: "22px", border: "1px solid #2c4563", borderRadius: "4px", display: "flex", justifyContent: "flex-end", alignItems: "center", paddingRight: "6px" }}><span data-anim="led" style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#66e0d1", boxShadow: "0 0 9px #66e0d1" }}></span></span><span style={{ height: "22px", border: "1px solid #2c4563", borderRadius: "4px", display: "flex", justifyContent: "flex-end", alignItems: "center", paddingRight: "6px" }}><span data-anim="led" style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#69a8ff" }}></span></span></div>
              <div style={{ width: "66px", height: "158px", padding: "10px 8px", border: "1px solid #355477", borderRadius: "8px", background: "linear-gradient(110deg,#1b2b40,#101a29)", display: "flex", flexDirection: "column", gap: "7px" }}><span style={{ height: "22px", border: "1px solid #2c4563", borderRadius: "4px", display: "flex", justifyContent: "flex-end", alignItems: "center", paddingRight: "6px" }}><span data-anim="led" style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#66e0d1", boxShadow: "0 0 9px #66e0d1" }}></span></span><span style={{ height: "22px", border: "1px solid #2c4563", borderRadius: "4px", display: "flex", justifyContent: "flex-end", alignItems: "center", paddingRight: "6px" }}><span data-anim="led" style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#66e0d1", boxShadow: "0 0 9px #66e0d1" }}></span></span><span style={{ height: "22px", border: "1px solid #2c4563", borderRadius: "4px", display: "flex", justifyContent: "flex-end", alignItems: "center", paddingRight: "6px" }}><span data-anim="led" style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#a68bfa" }}></span></span><span style={{ height: "22px", border: "1px solid #2c4563", borderRadius: "4px", display: "flex", justifyContent: "flex-end", alignItems: "center", paddingRight: "6px" }}><span data-anim="led" style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#66e0d1", boxShadow: "0 0 9px #66e0d1" }}></span></span></div>
              <div style={{ width: "66px", height: "105px", padding: "10px 8px", border: "1px solid #355477", borderRadius: "8px", background: "linear-gradient(110deg,#1b2b40,#101a29)", display: "flex", flexDirection: "column", gap: "7px" }}><span style={{ height: "22px", border: "1px solid #2c4563", borderRadius: "4px", display: "flex", justifyContent: "flex-end", alignItems: "center", paddingRight: "6px" }}><span data-anim="led" style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#66e0d1", boxShadow: "0 0 9px #66e0d1" }}></span></span><span style={{ height: "22px", border: "1px solid #2c4563", borderRadius: "4px", display: "flex", justifyContent: "flex-end", alignItems: "center", paddingRight: "6px" }}><span data-anim="led" style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#69a8ff" }}></span></span></div>
            </div>
            <div style={{ position: "absolute", bottom: "20px", right: "22px", display: "flex", alignItems: "center", gap: "10px", color: "#71839b", font: ".65rem var(--font-mono)" }}>
              <img src={asset("/icons/debian-D70A53.svg")} alt="" width="14" height="14" /><img src={asset("/icons/docker.svg")} alt="" width="14" height="14" /><img src={asset("/icons/ansible-c4cedb.svg")} alt="" width="14" height="14" />
              <span>LINUX · CONTAINERS · MONITORING</span>
            </div>
          </div>
        </section>



        <section id="apropos" style={{ padding: "clamp(56px,8vw,88px) 0", borderTop: "1px solid rgba(255,255,255,.07)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,400px),1fr))", gap: "clamp(30px,6vw,70px)", alignItems: "center" }}>
            <div data-reveal="">
              <p style={{ margin: "0", color: "#66e0d1", font: "500 .72rem var(--font-mono)", letterSpacing: ".12em", textTransform: "uppercase" }}>À propos</p>
              <h2 style={{ fontSize: "clamp(1.9rem,3.2vw,3rem)", lineHeight: "1.12", letterSpacing: "-.065em", margin: "12px 0 20px", fontWeight: "800", textWrap: "balance" }}>Une culture du développement, tournée vers <span style={{ color: "#69a8ff" }}>les systèmes.</span></h2>
              <p style={{ color: "#9aa6b7", maxWidth: "620px", margin: "0 0 14px" }}>J'ai commencé par le développement logiciel : environ six années d'expérience professionnelle sur des applications web et mobiles, de l'interface jusqu'à l'API et la base de données.</p>
              <p style={{ color: "#9aa6b7", maxWidth: "620px", margin: "0 0 14px" }}>Sur mes projets personnels, j'ai pris en charge la mise en production : conteneurs Docker, provisioning Ansible, sauvegardes, supervision. C'est ce qui m'a amené vers l'infrastructure.</p>
              <p style={{ color: "#9aa6b7", maxWidth: "620px", margin: "0" }}>Je suis aujourd'hui en formation Technicien Supérieur Systèmes et Réseaux à l'ENI, avec l'objectif d'évoluer vers le DevOps et le Cloud, idéalement en alternance après la formation.</p>
            </div>
            <div data-reveal="" style={{ border: "1px solid #252d3a", borderRadius: "14px", background: "#11151d", padding: "24px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "38px 1fr", gap: "14px", padding: "9px 0" }}><span style={{ width: "36px", height: "36px", display: "grid", placeItems: "center", borderRadius: "9px", color: "#69a8ff", background: "rgba(105,168,255,.1)", font: ".9rem var(--font-mono)" }}>&lt;/&gt;</span><div><strong style={{ display: "block", fontSize: ".9rem" }}>Développement logiciel</strong><small style={{ color: "#9aa6b7", fontSize: ".78rem" }}>Environ 6 ans · JavaScript, TypeScript, React, React Native, Node.js, NestJS, PostgreSQL</small></div></div>
              <div style={{ display: "grid", gridTemplateColumns: "38px 1fr", gap: "14px", borderTop: "1px solid #252d3a", marginTop: "10px", padding: "20px 0 9px" }}><span style={{ width: "36px", height: "36px", display: "grid", placeItems: "center", borderRadius: "9px", color: "#66e0d1", background: "rgba(102,224,209,.1)", font: ".9rem var(--font-mono)" }}>$_</span><div><strong style={{ display: "block", fontSize: ".9rem" }}>Systèmes & réseaux</strong><small style={{ color: "#9aa6b7", fontSize: ".78rem" }}>Technicien Supérieur Systèmes et Réseaux · oct. 2026 – mai 2027</small><span style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "12px", padding: "10px 12px", border: "1px solid #252d3a", borderRadius: "9px", background: "#0d1118" }}><EniLogo height={26} /><span style={{ font: ".64rem var(--font-mono)", color: "#71839b", letterSpacing: ".06em" }}>CAMPUS DE RENNES</span></span></div></div>
              <div style={{ display: "grid", gridTemplateColumns: "38px 1fr", gap: "14px", borderTop: "1px solid #252d3a", marginTop: "10px", padding: "20px 0 9px" }}><span style={{ width: "36px", height: "36px", display: "grid", placeItems: "center", borderRadius: "9px", color: "#a68bfa", background: "rgba(166,139,250,.1)", font: ".9rem var(--font-mono)" }}>↗</span><div><strong style={{ display: "block", fontSize: ".9rem" }}>Prochaine étape</strong><small style={{ color: "#9aa6b7", fontSize: ".78rem" }}>Automatisation, conteneurs, observabilité et Cloud, en alternance</small></div></div>
            </div>
          </div>
        </section>

        <section id="competences" style={{ padding: "clamp(56px,8vw,76px) 0", borderTop: "1px solid rgba(255,255,255,.07)" }}>
          <div data-reveal="" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: "20px 28px", marginBottom: "34px" }}>
            <div><p style={{ margin: "0", color: "#66e0d1", font: "500 .72rem var(--font-mono)", letterSpacing: ".12em", textTransform: "uppercase" }}>Stack technique</p><h2 style={{ fontSize: "clamp(1.8rem,3vw,2.7rem)", letterSpacing: "-.06em", lineHeight: "1.15", margin: "9px 0 0", fontWeight: "800", maxWidth: "17ch", textWrap: "balance" }}>Ce que je pratique, et à quel niveau.</h2></div>
            <div style={{ display: "flex", flexDirection: "column", gap: "7px", color: "#9aa6b7", fontSize: ".8rem" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "9px" }}><span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#69a8ff" }}></span>Expérience professionnelle</span>
              <span style={{ display: "flex", alignItems: "center", gap: "9px" }}><span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#66e0d1" }}></span>Mis en production sur mes projets</span>
              <span style={{ display: "flex", alignItems: "center", gap: "9px" }}><span style={{ width: "7px", height: "7px", borderRadius: "50%", border: "1.5px solid #a68bfa" }}></span>Formation, en apprentissage</span>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: "12px" }}>
        {SKILLS.map((s) => (<SkillCard key={s.idx} skill={s} />))}
          </div>
        </section>

        <section id="projets" style={{ padding: "clamp(56px,8vw,76px) 0", borderTop: "1px solid rgba(255,255,255,.07)" }}>
          <div data-reveal="" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: "20px 28px", marginBottom: "34px" }}>
            <div><p style={{ margin: "0", color: "#66e0d1", font: "500 .72rem var(--font-mono)", letterSpacing: ".12em", textTransform: "uppercase" }}>Réalisations</p><h2 style={{ fontSize: "clamp(1.8rem,3vw,2.7rem)", letterSpacing: "-.06em", lineHeight: "1.15", margin: "9px 0 0", fontWeight: "800", maxWidth: "17ch", textWrap: "balance" }}>Du concret, pas seulement des lignes sur un CV.</h2></div>
            <p style={{ maxWidth: "440px", margin: "0", color: "#9aa6b7", fontSize: ".9rem" }}>Six projets personnels menés de A à Z, du code jusqu'à la production. Chaque projet a sa page détaillée.</p>
          </div>

          <Link className="h-card" href="/projets/monoops" data-reveal="" aria-label="MonoOps, voir le projet" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,400px),1fr))", border: "1px solid #252d3a", borderRadius: "15px", background: "#11151d", overflow: "hidden", color: "#edf2f8", transition: "border-color .25s,transform .25s" }}>
            <div style={{ padding: "clamp(24px,3.5vw,36px)", display: "flex", flexDirection: "column", gap: "14px", minWidth: "0" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}><span style={{ color: "#66e0d1", font: "500 .7rem var(--font-mono)", letterSpacing: ".12em", textTransform: "uppercase" }}>01 · Projet phare · open source</span></div>
              <h3 style={{ fontSize: "clamp(2rem,3.4vw,2.6rem)", letterSpacing: "-.06em", margin: "0", lineHeight: "1.05", fontWeight: "800" }}>MonoOps</h3>
              <p style={{ margin: "0", fontSize: "1.05rem", lineHeight: "1.45", fontWeight: "600", letterSpacing: "-.02em", maxWidth: "32ch" }}>La supervision d'un serveur Linux de production, sans le superflu.</p>
              <p style={{ margin: "0", color: "#9aa6b7", fontSize: ".88rem", maxWidth: "52ch" }}>Métriques, conteneurs Docker, journaux systemd, alertes, sauvegardes restic et scans de vulnérabilités. Un binaire Go, un fichier SQLite, aucun cloud. Le service ne tourne jamais en root et n'expose aucun terminal.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {MONO_STACK.map((t) => (<TechPill key={t.name} tech={t} />))}
              </div>
              <div style={{ marginTop: "auto", paddingTop: "8px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "9px", minHeight: "40px", borderRadius: "999px", padding: "0 16px", color: "#08111c", background: "#69a8ff", fontSize: ".82rem", fontWeight: "700" }}>Voir le projet →</span>
                <span style={{ font: ".7rem var(--font-mono)", color: "#9aa6b7" }}>Linux · Web · 2026 · <span style={{ color: "#63d6a1" }}>Production</span></span>
              </div>
            </div>
            <div style={{ position: "relative", minHeight: "340px", background: "radial-gradient(ellipse at 60% 50%,rgba(55,122,198,.15),transparent 65%)", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: "28px", top: "32px", width: "calc(100% + 60px)", border: "1px solid #31445c", borderRadius: "10px 0 0 0", overflow: "hidden", background: "#0b111b", boxShadow: "0 16px 38px rgba(0,0,0,.4)" }}>
                <div style={{ height: "30px", borderBottom: "1px solid #263346", display: "flex", alignItems: "center", gap: "6px", padding: "0 12px", font: ".62rem var(--font-mono)", color: "#8394aa" }}><span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#516174" }}></span><span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#516174" }}></span><span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#516174" }}></span><span style={{ marginLeft: "10px" }}>https://monoops.lan:8080</span></div>
        <Image src={MONO_COVER.src} width={MONO_COVER.width} height={MONO_COVER.height} alt="MonoOps : vue d'ensemble du serveur, avec des données d'exemple" sizes="(max-width: 860px) 100vw, 640px" style={{ display: "block", width: "100%", height: "auto" }} />
              </div>
            </div>
          </Link>

          <div style={{ marginTop: "16px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,440px),1fr))", gap: "16px" }}>
        {CARDS.map((p) => (<ProjectCard key={p.slug} project={p} />))}
          </div>
        </section>

        <section id="homelab" style={{ padding: "clamp(56px,8vw,88px) 0", borderTop: "1px solid rgba(255,255,255,.07)" }}>
          <div data-reveal="" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: "20px clamp(28px,5vw,64px)", alignItems: "start", marginBottom: "32px" }}>
            <div>
              <p style={{ margin: "0", color: "#66e0d1", font: "500 .72rem var(--font-mono)", letterSpacing: ".12em", textTransform: "uppercase" }}>Infrastructure auto-hébergée · en production</p>
              <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.7rem)", letterSpacing: "-.06em", lineHeight: "1.15", margin: "9px 0 0", fontWeight: "800", textWrap: "balance" }}>Mon propre serveur de production, à la place d'un VPS.</h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <p style={{ margin: "0", color: "#9aa6b7", fontSize: ".9rem" }}>Ce n'est pas un homelab de test : ce serveur remplace mon VPS et fait tourner des API en production. Je l'administre de bout en bout : pare-feu périmétrique, sécurité de l'hôte, conteneurs, déploiement et supervision. Toute sa configuration est décrite en code avec Ansible, dans un dépôt public.</p>
              <div className="specs" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", border: "1px solid #252d3a", borderRadius: "12px", overflow: "hidden", background: "#11151d" }}>
                <div style={{ padding: "12px 14px" }}><span style={{ display: "block", font: ".6rem var(--font-mono)", color: "#71839b", letterSpacing: ".1em" }}>MACHINE</span><span style={{ fontSize: ".88rem", fontWeight: "700", whiteSpace: "nowrap" }}>Dell OptiPlex 3060</span></div>
                <div style={{ padding: "12px 14px", borderLeft: "1px solid #252d3a" }}><span style={{ display: "block", font: ".6rem var(--font-mono)", color: "#71839b", letterSpacing: ".1em" }}>CPU</span><span style={{ fontSize: ".88rem", fontWeight: "700", whiteSpace: "nowrap" }}>Intel Core i5-8500</span></div>
                <div style={{ padding: "12px 14px", borderTop: "1px solid #252d3a" }}><span style={{ display: "block", font: ".6rem var(--font-mono)", color: "#71839b", letterSpacing: ".1em" }}>MÉMOIRE</span><span style={{ fontSize: ".88rem", fontWeight: "700", whiteSpace: "nowrap" }}>16 Go</span></div>
                <div style={{ padding: "12px 14px", borderTop: "1px solid #252d3a", borderLeft: "1px solid #252d3a" }}><span style={{ display: "block", font: ".6rem var(--font-mono)", color: "#71839b", letterSpacing: ".1em" }}>STOCKAGE</span><span style={{ fontSize: ".88rem", fontWeight: "700", whiteSpace: "nowrap" }}>NVMe 256 Go · HDD 1 To</span></div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "6px 10px", border: "1px solid #293445", borderRadius: "7px", color: "#c6d1df", font: ".7rem var(--font-mono)", background: "rgba(255,255,255,.018)", whiteSpace: "nowrap" }}><img src={asset("/icons/debian-D70A53.svg")} alt="" width="13" height="13" />Debian 13</span><span style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "6px 10px", border: "1px solid #293445", borderRadius: "7px", color: "#c6d1df", font: ".7rem var(--font-mono)", background: "rgba(255,255,255,.018)", whiteSpace: "nowrap" }}><img src={asset("/icons/ansible-edf2f8.svg")} alt="" width="13" height="13" />Ansible</span><span style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "6px 10px", border: "1px solid #293445", borderRadius: "7px", color: "#c6d1df", font: ".7rem var(--font-mono)", background: "rgba(255,255,255,.018)", whiteSpace: "nowrap" }}><img src={asset("/icons/docker.svg")} alt="" width="13" height="13" />Docker Engine</span><span style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "6px 10px", border: "1px solid #293445", borderRadius: "7px", color: "#c6d1df", font: ".7rem var(--font-mono)", background: "rgba(255,255,255,.018)", whiteSpace: "nowrap" }}><img src={asset("/icons/deployops.svg")} alt="" width="13" height="13" />DeployOps</span><span style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "6px 10px", border: "1px solid #293445", borderRadius: "7px", color: "#c6d1df", font: ".7rem var(--font-mono)", background: "rgba(255,255,255,.018)", whiteSpace: "nowrap" }}><img src={asset("/icons/traefikproxy.svg")} alt="" width="13" height="13" />Traefik</span><span style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "6px 10px", border: "1px solid #293445", borderRadius: "7px", color: "#c6d1df", font: ".7rem var(--font-mono)", background: "rgba(255,255,255,.018)", whiteSpace: "nowrap" }}><img src={asset("/icons/opnsense.svg")} alt="" width="13" height="13" />OPNsense</span><span style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "6px 10px", border: "1px solid #293445", borderRadius: "7px", color: "#c6d1df", font: ".7rem var(--font-mono)", background: "rgba(255,255,255,.018)", whiteSpace: "nowrap" }}><img src={asset("/icons/ids.svg")} alt="" width="13" height="13" />Suricata</span><span style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "6px 10px", border: "1px solid #293445", borderRadius: "7px", color: "#c6d1df", font: ".7rem var(--font-mono)", background: "rgba(255,255,255,.018)", whiteSpace: "nowrap" }}><img src={asset("/icons/crowdsec.png")} alt="" width="13" height="13" />CrowdSec</span><span style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "6px 10px", border: "1px solid #293445", borderRadius: "7px", color: "#c6d1df", font: ".7rem var(--font-mono)", background: "rgba(255,255,255,.018)", whiteSpace: "nowrap" }}><img src={asset("/icons/cloudflare.svg")} alt="" width="13" height="13" />Cloudflare Tunnel</span><span style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "6px 10px", border: "1px solid #293445", borderRadius: "7px", color: "#c6d1df", font: ".7rem var(--font-mono)", background: "rgba(255,255,255,.018)", whiteSpace: "nowrap" }}><img src={asset("/icons/monoops.svg")} alt="" width="13" height="13" />MonoOps</span></div>
            </div>
          </div>

          <figure data-reveal="" style={{ margin: "0" }}>
            <div role="img" aria-label="Sch\u00e9ma de l'infrastructure : Internet et Cloudflare, pare-feu OPNsense avec Suricata et Unbound, puis le LAN avec un poste d'administration Ansible et un serveur Debian 13 ex\u00e9cutant Docker Engine, DeployOps et Traefik, les API NestJS avec PostgreSQL, cloudflared, CrowdSec, UFW, Fail2ban et MonoOps. Les services sont expos\u00e9s par Cloudflare Tunnel, connexion sortante depuis le serveur." style={{ border: "1px solid #252d3a", borderRadius: "18px", overflow: "hidden", background: "#0b0f16" }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "10px 20px", padding: "14px 20px", borderBottom: "1px solid #1d2532", background: "#0e131c", font: ".66rem var(--font-mono)", color: "#9fb0c6", letterSpacing: ".06em" }}>
                <span>TOPOLOGY / LOGICAL VIEW</span>
                <span style={{ display: "flex", flexWrap: "wrap", gap: "16px", color: "#71839b" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "7px" }}><span style={{ width: "22px", height: "0", borderTop: "1.5px solid #4f7bb5" }}></span>trafic</span>
                  <span style={{ display: "flex", alignItems: "center", gap: "7px" }}><span style={{ width: "22px", height: "0", borderTop: "1.5px dashed #F38020" }}></span>tunnel sortant</span>
                  <span style={{ display: "flex", alignItems: "center", gap: "7px" }}><span style={{ width: "14px", height: "10px", border: "1.5px dashed #a68bfa", borderRadius: "3px" }}></span>segment réseau</span>
                </span>
              </div>
              <div style={{ padding: "clamp(16px,3vw,28px)", backgroundImage: "radial-gradient(#1a2231 1px,transparent 1px)", backgroundSize: "18px 18px" }}>
                <div className="lab-row">
                  <div style={{ flex: "1 1 0", minWidth: "0", display: "flex", flexDirection: "column", gap: "0" }}>
                    <p style={{ margin: "0 0 10px", font: ".62rem var(--font-mono)", color: "#71839b", letterSpacing: ".1em" }}>01 · EDGE</p>
                    <div style={{ border: "1px solid #31465f", borderRadius: "10px", background: "#0f1824", padding: "13px 14px" }}><span style={{ display: "block", font: ".6rem var(--font-mono)", color: "#71839b", letterSpacing: ".1em" }}>WAN</span><span style={{ fontSize: ".92rem", fontWeight: "700" }}>Internet</span></div>
                    <div style={{ display: "flex", justifyContent: "center", height: "22px" }}><span style={{ width: "1.5px", background: "#4f7bb5" }}></span></div>
                    <div style={{ border: "1px solid #31465f", borderRadius: "10px", background: "#0f1824", padding: "13px 14px", borderColor: "rgba(243,128,32,.55)" }}><span style={{ display: "block", font: ".6rem var(--font-mono)", color: "#71839b", letterSpacing: ".1em" }}>EDGE</span><span style={{ fontSize: ".92rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "8px" }}><img src={asset("/icons/cloudflare.svg")} alt="" width="16" height="16" />Cloudflare</span><span style={{ display: "block", marginTop: "4px", fontSize: ".74rem", color: "#9aa6b7" }}>DNS, WAF et HTTPS : point d'entrée public</span></div>
                  </div>
                  <div className="lab-conn" aria-hidden="true"><span className="lab-line" data-anim="flow"></span><span style={{ font: ".58rem var(--font-mono)", color: "#71839b", background: "#0b0f16", padding: "2px 4px", position: "relative" }}>WAN</span></div>
                  <div style={{ flex: "1 1 0", minWidth: "0" }}>
                    <p style={{ margin: "0 0 10px", font: ".62rem var(--font-mono)", color: "#71839b", letterSpacing: ".1em" }}>02 · PÉRIMÈTRE</p>
                    <div style={{ border: "1px solid #31465f", borderRadius: "10px", background: "#0f1824", overflow: "hidden", borderColor: "rgba(217,79,0,.55)" }}>
                      <div style={{ padding: "13px 14px", borderBottom: "1px solid #263346" }}><span style={{ display: "block", font: ".6rem var(--font-mono)", color: "#71839b", letterSpacing: ".1em" }}>PARE-FEU · SOPHOS SG 135</span><span style={{ fontSize: ".92rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "8px" }}><img src={asset("/icons/opnsense.svg")} alt="" width="16" height="16" />OPNsense</span></div>
                      <ul style={{ listStyle: "none", margin: "0", padding: "6px 14px 10px", font: ".7rem var(--font-mono)", color: "#c4cedb", lineHeight: "2" }}>
                        <li><span style={{ color: "#66e0d1" }}>›</span> pare-feu, NAT, DHCP</li>
                        <li><span style={{ color: "#66e0d1" }}>›</span> Suricata · IDS</li>
                        <li><span style={{ color: "#66e0d1" }}>›</span> Unbound · DNS du LAN</li>
                        <li><span style={{ color: "#66e0d1" }}>›</span> derrière la box (DMZ)</li>
                      </ul>
                    </div>
                  </div>
                  <div className="lab-conn" aria-hidden="true"><span className="lab-line" data-anim="flow"></span><span style={{ font: ".58rem var(--font-mono)", color: "#71839b", background: "#0b0f16", padding: "2px 4px", position: "relative" }}>LAN</span></div>
                  <div style={{ flex: "2.2 1 0", minWidth: "0" }}>
                    <p style={{ margin: "0 0 10px", font: ".62rem var(--font-mono)", color: "#71839b", letterSpacing: ".1em" }}>03 · RÉSEAU INTERNE</p>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,190px),1fr))", gap: "12px" }}>
                      <div style={{ border: "1.5px dashed rgba(166,139,250,.55)", borderRadius: "12px", padding: "10px", display: "flex", flexDirection: "column", gap: "8px" }}>
                        <span style={{ font: ".6rem var(--font-mono)", color: "#a68bfa", letterSpacing: ".1em" }}>LAN · ADMINISTRATION</span>
                        <div style={{ border: "1px solid #31465f", borderRadius: "10px", background: "#0f1824", padding: "12px 13px", display: "flex", flexDirection: "column", gap: "6px", flex: "1" }}>
                          <span style={{ fontSize: ".88rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "8px" }}><img src={asset("/icons/ansible-edf2f8.svg")} alt="" width="14" height="14" />Poste d'admin</span>
                          <span style={{ fontSize: ".74rem", color: "#9aa6b7", lineHeight: "1.5" }}>Fedora · Ansible Core. Lance les playbooks, secrets chiffrés avec Ansible Vault.</span>
                          <span style={{ marginTop: "auto", font: ".64rem var(--font-mono)", color: "#69a8ff" }}>ssh → srv ›</span>
                        </div>
                      </div>
                      <div className="span-2 span-2-sm" style={{ border: "1.5px dashed rgba(166,139,250,.55)", borderRadius: "12px", padding: "10px", display: "flex", flexDirection: "column", gap: "8px", minWidth: "0" }}>
                        <span style={{ font: ".6rem var(--font-mono)", color: "#a68bfa", letterSpacing: ".1em" }}>LAN · SERVEUR</span>
                        <div style={{ border: "1px solid #31465f", borderRadius: "10px", background: "#0f1824", overflow: "hidden", borderColor: "#3d5a8a" }}>
                          <div style={{ padding: "12px 13px", borderBottom: "1px solid #263346", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}><span style={{ fontSize: ".88rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "8px" }}><img src={asset("/icons/debian-D70A53.svg")} alt="" width="14" height="14" />OptiPlex 3060 · Debian 13</span><span style={{ font: ".62rem var(--font-mono)", color: "#66e0d1", whiteSpace: "nowrap" }}>● production</span></div>
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: "1px", background: "#263346" }}>
                            <div style={{ background: "#0b111b", padding: "10px 12px", display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: ".8rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "7px" }}><img src={asset("/icons/docker.svg")} alt="" width="13" height="13" />Docker</span><span style={{ font: ".62rem var(--font-mono)", color: "#71839b" }}>Engine · DOCKER-USER</span></div><div style={{ background: "#0b111b", padding: "10px 12px", display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: ".8rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "7px" }}><img src={asset("/icons/deployops.svg")} alt="" width="13" height="13" />DeployOps</span><span style={{ font: ".62rem var(--font-mono)", color: "#71839b" }}>déploiements · Traefik</span></div><div style={{ background: "#0b111b", padding: "10px 12px", display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: ".8rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "7px" }}><img src={asset("/icons/nestjs.svg")} alt="" width="13" height="13" />API NestJS</span><span style={{ font: ".62rem var(--font-mono)", color: "#71839b" }}>PostgreSQL · en production</span></div><div style={{ background: "#0b111b", padding: "10px 12px", display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: ".8rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "7px" }}><img src={asset("/icons/cloudflare.svg")} alt="" width="13" height="13" />cloudflared</span><span style={{ font: ".62rem var(--font-mono)", color: "#71839b" }}>tunnel sortant</span></div><div style={{ background: "#0b111b", padding: "10px 12px", display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: ".8rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "7px" }}><img src={asset("/icons/crowdsec.png")} alt="" width="13" height="13" />CrowdSec</span><span style={{ font: ".62rem var(--font-mono)", color: "#71839b" }}>détection · SSH, Traefik</span></div><div style={{ background: "#0b111b", padding: "10px 12px", display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: ".8rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "7px" }}><img src={asset("/icons/shield.svg")} alt="" width="13" height="13" />UFW</span><span style={{ font: ".62rem var(--font-mono)", color: "#71839b" }}>Fail2ban · AppArmor</span></div><div style={{ background: "#0b111b", padding: "10px 12px", display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: ".8rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "7px" }}><img src={asset("/icons/systemd.svg")} alt="" width="13" height="13" />systemd</span><span style={{ font: ".62rem var(--font-mono)", color: "#71839b" }}>services · timers</span></div><div style={{ background: "#0b111b", padding: "10px 12px", display: "flex", flexDirection: "column", gap: "2px" }}><span style={{ fontSize: ".8rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "7px" }}><img src={asset("/icons/monoops.svg")} alt="" width="13" height="13" />MonoOps</span><span style={{ font: ".62rem var(--font-mono)", color: "#71839b" }}>supervision · restic</span></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: "22px", display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap", padding: "12px 14px", border: "1px solid rgba(243,128,32,.3)", borderRadius: "10px", background: "rgba(243,128,32,.05)" }}>
                  <span style={{ font: ".68rem var(--font-mono)", color: "#f6a462", display: "flex", alignItems: "center", gap: "6px" }}><img src={asset("/icons/cloudflare.svg")} alt="" width="13" height="13" />Cloudflare</span>
                  <span style={{ flex: "1", minWidth: "60px", height: "0", borderTop: "1.5px dashed #F38020", position: "relative" }}><span data-anim="packet" style={{ position: "absolute", left: "0", top: "-4px", width: "7px", height: "7px", borderRadius: "50%", background: "#F38020" }}></span></span>
                  <span style={{ font: ".68rem var(--font-mono)", color: "#f6a462" }}>cloudflared → Traefik</span>
                  <span style={{ flexBasis: "100%", fontSize: ".78rem", color: "#c4cedb" }}>Cloudflare Tunnel : c'est le serveur qui initie la connexion. Aucun port entrant n'est ouvert sur le pare-feu, et Traefik n'écoute que sur 127.0.0.1.</span>
                </div>
              </div>
            </div>
            <figcaption style={{ marginTop: "10px", fontSize: ".76rem", color: "#71839b" }}>Vue logique simplifiée, sans adressage. Le serveur est un Dell OptiPlex 3060 (Intel Core i5-8500, 16 Go de RAM, SSD NVMe 256 Go et HDD 1 To) sous Debian 13.</figcaption>
          </figure>

          <div style={{ marginTop: "20px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,250px),1fr))", gap: "14px" }}>
            <article data-reveal="" style={{ border: "1px solid #252d3a", borderRadius: "14px", background: "#11151d", padding: "22px 22px 12px" }}><p style={{ margin: "0", display: "flex", gap: "10px", alignItems: "baseline" }}><span style={{ font: ".7rem var(--font-mono)", color: "#69a8ff" }}>01</span><span style={{ fontSize: "1rem", fontWeight: "800", letterSpacing: "-.03em" }}>Réseau & sécurité</span></p><ul style={{ listStyle: "none", margin: "14px 0 0", padding: "0" }}><li style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "11px 0", borderTop: "1px solid #1d2532" }}><span style={{ font: ".74rem var(--font-mono)", color: "#edf2f8" }}>OPNsense</span><span style={{ fontSize: ".82rem", color: "#9aa6b7", lineHeight: "1.5" }}>Pare-feu, NAT et DHCP sur un Sophos SG 135, avec Suricata (IDS) et Unbound (DNS).</span></li><li style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "11px 0", borderTop: "1px solid #1d2532" }}><span style={{ font: ".74rem var(--font-mono)", color: "#edf2f8" }}>Défense en profondeur</span><span style={{ fontSize: ".82rem", color: "#9aa6b7", lineHeight: "1.5" }}>UFW, Fail2ban, AppArmor, filtre DOCKER-USER et CrowdSec en détection sur l’hôte.</span></li><li style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "11px 0", borderTop: "1px solid #1d2532" }}><span style={{ font: ".74rem var(--font-mono)", color: "#edf2f8" }}>Cloudflare Tunnel</span><span style={{ fontSize: ".82rem", color: "#9aa6b7", lineHeight: "1.5" }}>Publier les services sans ouvrir de port entrant ; DNS, WAF et HTTPS chez Cloudflare.</span></li></ul></article>
            <article data-reveal="" style={{ border: "1px solid #252d3a", borderRadius: "14px", background: "#11151d", padding: "22px 22px 12px" }}><p style={{ margin: "0", display: "flex", gap: "10px", alignItems: "baseline" }}><span style={{ font: ".7rem var(--font-mono)", color: "#66e0d1" }}>02</span><span style={{ fontSize: "1rem", fontWeight: "800", letterSpacing: "-.03em" }}>Système & conteneurs</span></p><ul style={{ listStyle: "none", margin: "14px 0 0", padding: "0" }}><li style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "11px 0", borderTop: "1px solid #1d2532" }}><span style={{ font: ".74rem var(--font-mono)", color: "#edf2f8" }}>Debian 13</span><span style={{ fontSize: ".82rem", color: "#9aa6b7", lineHeight: "1.5" }}>Installation minimale, SSH durci, mises à jour de sécurité automatiques.</span></li><li style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "11px 0", borderTop: "1px solid #1d2532" }}><span style={{ font: ".74rem var(--font-mono)", color: "#edf2f8" }}>systemd</span><span style={{ fontSize: ".82rem", color: "#9aa6b7", lineHeight: "1.5" }}>Services, timers et journaux (journald plafonné pour ménager le SSD).</span></li><li style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "11px 0", borderTop: "1px solid #1d2532" }}><span style={{ font: ".74rem var(--font-mono)", color: "#edf2f8" }}>Docker Engine</span><span style={{ fontSize: ".82rem", color: "#9aa6b7", lineHeight: "1.5" }}>Ports publiés filtrés par une chaîne DOCKER-USER dédiée, journaux en rotation.</span></li></ul></article>
            <article data-reveal="" style={{ border: "1px solid #252d3a", borderRadius: "14px", background: "#11151d", padding: "22px 22px 12px" }}><p style={{ margin: "0", display: "flex", gap: "10px", alignItems: "baseline" }}><span style={{ font: ".7rem var(--font-mono)", color: "#a68bfa" }}>03</span><span style={{ fontSize: "1rem", fontWeight: "800", letterSpacing: "-.03em" }}>Automatisation & supervision</span></p><ul style={{ listStyle: "none", margin: "14px 0 0", padding: "0" }}><li style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "11px 0", borderTop: "1px solid #1d2532" }}><span style={{ font: ".74rem var(--font-mono)", color: "#edf2f8" }}>Ansible</span><span style={{ fontSize: ".82rem", color: "#9aa6b7", lineHeight: "1.5" }}>Rôles idempotents, secrets en Ansible Vault, ansible-lint en CI, application manuelle.</span></li><li style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "11px 0", borderTop: "1px solid #1d2532" }}><span style={{ font: ".74rem var(--font-mono)", color: "#edf2f8" }}>DeployOps</span><span style={{ fontSize: ".82rem", color: "#9aa6b7", lineHeight: "1.5" }}>Mon outil de déploiement : Traefik, PostgreSQL, sauvegarde quotidienne. Remplace Coolify.</span></li><li style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "11px 0", borderTop: "1px solid #1d2532" }}><span style={{ font: ".74rem var(--font-mono)", color: "#edf2f8" }}>MonoOps</span><span style={{ fontSize: ".82rem", color: "#9aa6b7", lineHeight: "1.5" }}>Mon outil de supervision : métriques, journaux, alertes, sauvegardes restic, scans Grype.</span></li></ul></article>
          </div>
          <div data-reveal="" style={{ marginTop: "14px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px 20px", border: "1px dashed #31445c", borderRadius: "10px", padding: "12px 14px" }}>
            <p style={{ margin: "0", flex: "1 1 320px", fontSize: ".8rem", color: "#9aa6b7", lineHeight: "1.55" }}><span style={{ font: ".62rem var(--font-mono)", color: "#a68bfa", letterSpacing: ".1em", marginRight: "8px" }}>PROCHAINES ÉTAPES</span>Segmenter le LAN en VLAN (1 management, 10 serveurs, 20 personnel) et passer CrowdSec en blocage après la période d’observation.</p>
            <a href="https://github.com/alexandrebouttierdev/homelab-ansible" target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "8px", font: ".72rem var(--font-mono)", color: "#69a8ff", whiteSpace: "nowrap" }}><img src={asset("/icons/github-edf2f8.svg")} alt="" width="14" height="14" />homelab-ansible ↗</a>
          </div>
        </section>

        <section id="parcours" style={{ padding: "clamp(56px,8vw,76px) 0", borderTop: "1px solid rgba(255,255,255,.07)" }}>
          <div data-reveal="" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: "20px 28px", marginBottom: "40px" }}>
            <div><p style={{ margin: "0", color: "#66e0d1", font: "500 .72rem var(--font-mono)", letterSpacing: ".12em", textTransform: "uppercase" }}>Parcours</p><h2 style={{ fontSize: "clamp(1.8rem,3vw,2.7rem)", letterSpacing: "-.06em", lineHeight: "1.15", margin: "9px 0 0", fontWeight: "800", maxWidth: "17ch", textWrap: "balance" }}>Une évolution construite étape par étape.</h2></div>
            <p style={{ maxWidth: "440px", margin: "0", color: "#9aa6b7", fontSize: ".9rem" }}>Le développement m'a appris à livrer et maintenir du logiciel en production. Les systèmes et réseaux m'apportent les fondations de l'infrastructure. Les deux se rejoignent dans le DevOps.</p>
          </div>
          <ol data-reveal="" data-anim="timeline" style={{ listStyle: "none", margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,190px),1fr))", gap: "28px 18px" }}>
        {TIMELINE.map((t, i) => (<TimelineItem key={t.date} item={t} last={i === TIMELINE.length - 1} />))}
          </ol>
        </section>

        <section id="contact" style={{ padding: "clamp(56px,8vw,88px) 0 clamp(56px,8vw,100px)", borderTop: "1px solid rgba(255,255,255,.07)" }}>
          <div data-reveal="" style={{ border: "1px solid #252d3a", borderRadius: "20px", overflow: "hidden", background: "linear-gradient(140deg,#131b28,#0e131b 60%)", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,460px),1fr))" }}>
            <div style={{ position: "relative", padding: "clamp(26px,4.5vw,52px)", display: "flex", flexDirection: "column", gap: "22px", overflow: "hidden" }}>
              <div aria-hidden="true" style={{ position: "absolute", inset: "0", opacity: ".3", backgroundImage: "linear-gradient(rgba(124,166,218,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(124,166,218,.12) 1px,transparent 1px)", backgroundSize: "34px 34px", WebkitMaskImage: "linear-gradient(160deg,#000,transparent 70%)", maskImage: "linear-gradient(160deg,#000,transparent 70%)" }}></div>
              <p style={{ position: "relative", margin: "0", color: "#66e0d1", font: "500 .72rem var(--font-mono)", letterSpacing: ".12em", textTransform: "uppercase" }}>Contact</p>
              <h2 style={{ position: "relative", margin: "0", fontSize: "clamp(2.2rem,4.6vw,3.6rem)", letterSpacing: "-.07em", lineHeight: "1.02", fontWeight: "800", textWrap: "balance" }}>Construisons la suite <span style={{ color: "#69a8ff" }}>ensemble.</span></h2>
              <p style={{ position: "relative", margin: "0", color: "#9aa6b7", fontSize: ".95rem", maxWidth: "46ch", textWrap: "pretty" }}>Un profil qui sait développer et qui apprend à exploiter l'infrastructure. Si mon parcours correspond à vos besoins, écrivez-moi.</p>
              <div style={{ position: "relative" }}>
                <p style={{ margin: "0 0 4px", font: ".64rem var(--font-mono)", color: "#71839b", letterSpacing: ".1em" }}>CE QUE JE RECHERCHE</p>
                <ul style={{ listStyle: "none", margin: "0", padding: "0" }}>
                  <li style={{ display: "grid", gridTemplateColumns: "14px minmax(0,1fr) auto", gap: "14px", alignItems: "start", padding: "14px 0", borderTop: "1px solid #1d2532" }}><span style={{ marginTop: "7px", width: "10px", height: "10px", borderRadius: "50%", background: "#63d6a1", boxShadow: "0 0 0 4px rgba(99,214,161,.15)" }}></span><span style={{ display: "flex", flexDirection: "column" }}><span style={{ fontSize: ".95rem", fontWeight: "700", letterSpacing: "-.02em" }}>Stage TSSR</span><span style={{ fontSize: ".8rem", color: "#9aa6b7" }}>30 mars → 21 mai 2027</span></span><span style={{ font: ".64rem var(--font-mono)", letterSpacing: ".06em", padding: "4px 8px", borderRadius: "6px", whiteSpace: "nowrap", color: "#06140d", background: "#63d6a1", fontWeight: "500" }}>MAINTENANT</span></li>
                  <li style={{ display: "grid", gridTemplateColumns: "14px minmax(0,1fr) auto", gap: "14px", alignItems: "start", padding: "14px 0", borderTop: "1px solid #1d2532" }}><span style={{ marginTop: "7px", width: "10px", height: "10px", borderRadius: "50%", border: "2px dashed #a68bfa" }}></span><span style={{ display: "flex", flexDirection: "column" }}><span style={{ fontSize: ".95rem", fontWeight: "700", letterSpacing: "-.02em" }}>Alternance DevOps / Cloud</span><span style={{ fontSize: ".8rem", color: "#9aa6b7" }}>À l’issue de la formation TSSR</span></span><span style={{ font: ".64rem var(--font-mono)", letterSpacing: ".06em", padding: "4px 8px", borderRadius: "6px", whiteSpace: "nowrap", color: "#c9b8ff", border: "1px solid rgba(166,139,250,.45)" }}>ENSUITE</span></li>
                  <li style={{ display: "grid", gridTemplateColumns: "14px minmax(0,1fr) auto", gap: "14px", alignItems: "start", padding: "14px 0", borderTop: "1px solid #1d2532" }}><span style={{ marginTop: "7px", width: "10px", height: "10px", borderRadius: "50%", background: "#69a8ff" }}></span><span style={{ display: "flex", flexDirection: "column" }}><span style={{ fontSize: ".95rem", fontWeight: "700", letterSpacing: "-.02em" }}>Rennes, France</span><span style={{ fontSize: ".8rem", color: "#9aa6b7" }}>Campus ENI de Rennes</span></span><span style={{ font: ".64rem var(--font-mono)", letterSpacing: ".06em", padding: "4px 8px", borderRadius: "6px", whiteSpace: "nowrap", color: "#9cc4ff", border: "1px solid rgba(105,168,255,.4)" }}>LOCALISATION</span></li>
                </ul>
              </div>
            </div>

            <div className="contact-aside" style={{ borderLeft: "1px solid #1d2532", background: "rgba(11,15,22,.55)", display: "flex", flexDirection: "column" }}>
              <div style={{ padding: "20px clamp(20px,3vw,32px)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", font: ".64rem var(--font-mono)", color: "#71839b", letterSpacing: ".1em" }}><span>CANAUX</span><span>4</span></div>

              <div style={{ display: "flex", alignItems: "center", gap: "16px", padding: "20px clamp(20px,3vw,32px)", borderTop: "1px solid #1d2532", color: "#edf2f8", transition: "background .2s", flexWrap: "wrap" }}>
                <span aria-hidden="true" style={{ width: "42px", height: "42px", flex: "none", borderRadius: "11px", border: "1px solid #293445", background: "#0b0f16", display: "grid", placeItems: "center" }}><img src={asset("/icons/gmail-edf2f8.svg")} alt="" width="17" height="17" /></span>
                <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "1px" }}><span style={{ font: ".64rem var(--font-mono)", color: "#71839b", letterSpacing: ".1em" }}>EMAIL</span><span style={{ fontSize: ".98rem", fontWeight: "700", letterSpacing: "-.02em", overflowWrap: "anywhere" }}>alexandrebouttier@gmail.com</span></span>
                <span className="email-actions" style={{ display: "flex", gap: "8px", flexBasis: "100%", paddingLeft: "58px" }}>
        <CopyButton text={SITE.email} label="Copier" />
                  <a className="h-primary-flat" href="mailto:alexandrebouttier@gmail.com?subject=Stage%20TSSR%202027" style={{ display: "inline-flex", alignItems: "center", minHeight: "40px", padding: "0 16px", borderRadius: "999px", background: "#69a8ff", color: "#08111c", fontSize: ".76rem", fontWeight: "800", whiteSpace: "nowrap" }}>Écrire ↗</a>
                </span>
              </div>

              <a className="h-row" href="https://www.linkedin.com/in/alexandrebouttier/" target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "20px clamp(20px,3vw,32px)", borderTop: "1px solid #1d2532", color: "#edf2f8", transition: "background .2s" }}>
                <span aria-hidden="true" style={{ width: "42px", height: "42px", flex: "none", borderRadius: "11px", border: "1px solid #293445", background: "#0b0f16", display: "grid", placeItems: "center" }}><span style={{ width: "18px", height: "18px", borderRadius: "4px", background: "#0A66C2", color: "#fff", font: "700 11px Arial,sans-serif", display: "grid", placeItems: "center" }}>in</span></span>
                <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "1px" }}><span style={{ font: ".64rem var(--font-mono)", color: "#71839b", letterSpacing: ".1em" }}>LINKEDIN</span><span style={{ fontSize: ".98rem", fontWeight: "700", letterSpacing: "-.02em", overflowWrap: "anywhere" }}>in/alexandrebouttier</span></span><span aria-hidden="true" style={{ flex: "none", font: ".72rem var(--font-mono)", color: "#9aa6b7", display: "flex", alignItems: "center", gap: "6px" }}>Profil ↗</span>
              </a>
              <a className="h-row" href="https://github.com/alexandrebouttierdev" target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "20px clamp(20px,3vw,32px)", borderTop: "1px solid #1d2532", color: "#edf2f8", transition: "background .2s" }}>
                <span aria-hidden="true" style={{ width: "42px", height: "42px", flex: "none", borderRadius: "11px", border: "1px solid #293445", background: "#0b0f16", display: "grid", placeItems: "center" }}><img src={asset("/icons/github-edf2f8.svg")} alt="" width="18" height="18" /></span>
                <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "1px" }}><span style={{ font: ".64rem var(--font-mono)", color: "#71839b", letterSpacing: ".1em" }}>GITHUB · CODE SOURCE</span><span style={{ fontSize: ".98rem", fontWeight: "700", letterSpacing: "-.02em", overflowWrap: "anywhere" }}>github.com/alexandrebouttierdev</span></span><span aria-hidden="true" style={{ flex: "none", font: ".72rem var(--font-mono)", color: "#9aa6b7", display: "flex", alignItems: "center", gap: "6px" }}>Dépôts ↗</span>
              </a>
              <a className="h-row" href={SITE.cv} download style={{ display: "flex", alignItems: "center", gap: "16px", padding: "20px clamp(20px,3vw,32px)", borderTop: "1px solid #1d2532", color: "#edf2f8", transition: "background .2s" }}>
                <span aria-hidden="true" style={{ width: "42px", height: "42px", flex: "none", borderRadius: "11px", border: "1px solid #293445", background: "#0b0f16", display: "grid", placeItems: "center" }}><span style={{ font: "500 .62rem var(--font-mono)", color: "#edf2f8", letterSpacing: ".04em" }}>PDF</span></span>
                <span style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "1px" }}><span style={{ font: ".64rem var(--font-mono)", color: "#71839b", letterSpacing: ".1em" }}>CURRICULUM VITAE</span><span style={{ fontSize: ".98rem", fontWeight: "700", letterSpacing: "-.02em", overflowWrap: "anywhere" }}>Télécharger mon CV</span></span><span aria-hidden="true" style={{ flex: "none", font: ".72rem var(--font-mono)", color: "#9aa6b7", display: "flex", alignItems: "center", gap: "6px" }}>↓</span>
              </a>

              <div style={{ marginTop: "auto", padding: "16px clamp(20px,3vw,32px)", borderTop: "1px solid #1d2532", font: ".7rem/1.7 var(--font-mono)", color: "#71839b", background: "#0a0e14" }}><span style={{ color: "#66e0d1" }}>$</span> echo "Merci pour votre visite."<br /><span style={{ color: "#9aa6b7" }}>Merci pour votre visite.</span></div>
            </div>
          </div>
        </section>
        </main>
        <Footer home />
      </div>
      <Motion />
    </>
  );
}
