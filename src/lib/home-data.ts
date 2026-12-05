import type { CSSProperties } from 'react';
import { icon, type Tech } from './projects';

type Level = 'pro' | 'prod' | 'lab';

export const LEVELS: Record<Level, [string, string]> = {
  pro: ['#69a8ff', 'Expérience professionnelle'],
  prod: ['#66e0d1', 'Mis en production sur mes projets'],
  lab: ['#a68bfa', 'Formation, en apprentissage'],
};

export type SkillItem = Tech & { level: Level; mono?: string };
export type Skill = { idx: string; name: string; desc: string; items: SkillItem[] };

const T = (name: string, slug: string | null, level: Level, color?: string, mono?: string): SkillItem => ({
  name,
  level,
  ...(slug ? { icon: icon(slug, color) } : {}),
  ...(mono ? { mono } : {}),
});

const TAGS = ['SYSTEMS', 'NETWORK', 'CONTAINERS', 'AUTOMATION', 'OBSERVABILITY', 'SOFTWARE'];

export const SKILLS: Skill[] = [
  {
    name: 'Systèmes',
    desc: 'Administration Linux, services systemd, scripts. Windows Server étudié en formation.',
    items: [T('Linux', 'linux', 'prod', 'edf2f8'), T('Debian', 'debian', 'lab', 'D70A53'), T('systemd', null, 'prod'), T('Bash', 'gnubash', 'lab', 'edf2f8')],
  },
  {
    name: 'Réseaux',
    desc: 'TCP/IP, DNS, DHCP, VLAN, routage et filtrage. Exposition sécurisée de services.',
    items: [T('OPNsense', 'opnsense', 'lab'), T('Cloudflare', 'cloudflare', 'lab'), T('Nginx', 'nginx', 'lab')],
  },
  {
    name: 'Conteneurs & virtualisation',
    desc: 'Services conteneurisés en production, découverte de la virtualisation et de l’orchestration.',
    items: [T('Docker', 'docker', 'prod'), T('DeployOps', null, 'prod', undefined, 'D'), T('Traefik', 'traefikproxy', 'prod'), T('Proxmox', 'proxmox', 'lab'), T('Kubernetes', 'kubernetes', 'lab')],
  },
  {
    name: 'Automatisation & CI/CD',
    desc: 'Provisioning d’un serveur de production Debian 13 en rôles Ansible, versionnement, pipelines de contrôles et de builds.',
    items: [T('Ansible', 'ansible', 'prod', 'edf2f8'), T('Git', 'git', 'pro'), T('GitHub Actions', 'githubactions', 'lab')],
  },
  {
    name: 'Supervision',
    desc: 'Métriques, healthchecks, journaux et alertes. Conception de MonoOps.',
    items: [T('MonoOps', null, 'prod', undefined, 'M'), T('Grafana', 'grafana', 'lab'), T('Prometheus', 'prometheus', 'lab')],
  },
  {
    name: 'Développement',
    desc: 'Six années d’expérience professionnelle sur des applications web et mobiles.',
    items: [
      T('JavaScript', 'javascript', 'pro'),
      T('TypeScript', 'typescript', 'pro'),
      T('React', 'react', 'pro'),
      T('React Native', 'react', 'pro'),
      T('Node.js', 'nodedotjs', 'pro'),
      T('NestJS', 'nestjs', 'pro'),
      T('PostgreSQL', 'postgresql', 'pro', '6B8FF0'),
    ],
  },
].map((s, i) => ({ ...s, idx: String(i + 1).padStart(2, '0') + ' / ' + TAGS[i] }));

const S = (name: string, slug?: string, color?: string): Tech => (slug ? { name, icon: icon(slug, color) } : { name });

export const MONO_STACK: Tech[] = [
  S('Go', 'go'),
  S('React', 'react'),
  S('TypeScript', 'typescript'),
  S('SQLite', 'sqlite', '6FB1E0'),
  S('Docker', 'docker'),
  S('systemd'),
  S('restic'),
  S('Debian', 'debian', 'D70A53'),
];

const dot = (c: string, hollow = false): CSSProperties => ({
  position: 'absolute',
  top: 2,
  left: 0,
  width: 12,
  height: 12,
  borderRadius: '50%',
  ...(hollow ? { border: '2px dashed ' + c } : { background: c, boxShadow: `0 0 0 5px ${c}1a` }),
});

export type TimelineEntry = {
  date: string;
  title: string;
  place: string;
  note: string;
  dot: CSSProperties;
  /** Affiche le logo de l'ENI École Informatique sous l'entrée. */
  eni?: boolean;
};

export const TIMELINE: TimelineEntry[] = [
  { date: '2017', title: 'Formation Développeur Logiciel', place: 'La Code Académie · Rennes', note: 'Les bases du métier.', dot: dot('#69a8ff') },
  {
    date: '2019 — 2025',
    title: 'Développeur Web et Mobile',
    place: 'Linaïa',
    note: 'Expérience professionnelle · React, React Native, Node.js, NestJS.',
    dot: dot('#69a8ff'),
  },
  {
    date: 'Oct. 2026 — mai 2027',
    title: 'Technicien Supérieur Systèmes et Réseaux',
    place: 'Campus de Rennes · en cours',
    note: 'Stage recherché du 30 mars au 21 mai 2027.',
    dot: dot('#66e0d1'),
    eni: true,
  },
  { date: 'Objectif', title: 'DevOps & Cloud', place: 'Idéalement en alternance', note: 'Infrastructure, automatisation, observabilité.', dot: dot('#a68bfa', true) },
];

export const NAV_LINKS = [
  { href: '#apropos', label: 'À propos' },
  { href: '#competences', label: 'Compétences' },
  { href: '#projets', label: 'Projets' },
  { href: '#homelab', label: 'Infra' },
  { href: '#parcours', label: 'Parcours' },
  { href: '#contact', label: 'Contact' },
];
