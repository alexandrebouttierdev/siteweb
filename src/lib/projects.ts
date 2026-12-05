import { img, type Img } from './images';
import { BASE_PATH } from './site';

export type Tech = { name: string; icon?: string };

/** Icône Simple Icons stockée dans /public/icons (couleur facultative). */
export const icon = (slug: string, color?: string) => `${BASE_PATH}/icons/${slug}${color ? '-' + color : ''}.svg`;
const S = (name: string, slug?: string, color?: string): Tech => (slug ? { name, icon: icon(slug, color) } : { name });

export type Shot = Img & { caption: string; bar: string };

export type Project = {
  slug: string;
  idx: string;
  name: string;
  kind: string;
  platforms: string;
  year: string;
  status: 'Production' | 'En cours';
  mobile?: boolean;
  tagline: string;
  /** Description courte (meta description et carte d'accueil). */
  summary: string;
  links: { label: string; href: string }[];
  facts: { k: string; v: string }[];
  about: string[];
  stack: Tech[];
  /** Pastilles de la carte d'accueil. */
  cardStack: string[];
  stats?: { v: string; k: string }[];
  shots?: Shot[];
  phones?: Img[];
  cover?: Img & { alt: string };
  security?: { t: string; d: string }[];
  features: string[];
  challenges: string[];
  results: string[];
  keywords: string[];
  operatingSystem?: string;
  category: string;
};

const MS = (k: string, caption: string): Shot => ({
  ...img(`monoops/${k}.webp`),
  caption: `${caption} · Capture réelle, données d’exemple.`,
  bar: 'https://monoops.lan:8080/' + (k === 'overview' ? '' : k),
});

export const PROJECTS: Project[] = [
  {
    slug: 'monoops',
    idx: '01',
    name: 'MonoOps',
    kind: 'Supervision de serveur Linux',
    platforms: 'Linux · Web',
    year: '2026',
    status: 'Production',
    tagline: "La supervision d'un serveur Linux de production, sans le superflu.",
    summary:
      "Métriques, conteneurs Docker, journaux systemd, alertes, sauvegardes restic et scans de vulnérabilités. Un binaire Go, un fichier SQLite, aucun cloud. Le service ne tourne jamais en root et n'expose aucun terminal.",
    links: [
      { label: 'Site du projet ↗', href: 'https://alexandrebouttierdev.github.io/monoops/' },
      { label: 'Code source ↗', href: 'https://github.com/alexandrebouttierdev/monoops' },
      { label: 'Releases ↗', href: 'https://github.com/alexandrebouttierdev/monoops/releases' },
    ],
    facts: [
      { k: 'Année', v: '2026' },
      { k: 'Statut', v: 'Production' },
      { k: 'Rôle', v: 'Développeur Go & administrateur système' },
      { k: 'Licence', v: 'Open source' },
    ],
    about: [
      "MonoOps supervise une seule machine Linux de production : celle qui l'héberge. Il collecte les métriques du système et de Docker, lit le journal et les services systemd, déclenche des alertes, sauvegarde la machine avec restic et recherche les vulnérabilités de ses paquets avec Grype.",
      "Tout tient dans un service systemd et un fichier SQLite, avec une interface React servie sur la même origine que l'API Go. Aucun terminal, shell ni SSH dans l'application : le service ne tourne jamais en root et chaque action privilégiée passe par polkit et une liste blanche.",
    ],
    stack: [S('Go', 'go'), S('React 19', 'react'), S('TypeScript', 'typescript'), S('SQLite', 'sqlite', '6FB1E0'), S('Docker', 'docker'), S('systemd'), S('polkit'), S('restic'), S('Grype'), S('Debian 13', 'debian', 'D70A53')],
    cardStack: [],
    shots: [
      MS('overview', "Vue d'ensemble : processeur, mémoire, stockage, trafic réseau et charge de la dernière heure."),
      MS('containers', 'Conteneurs Docker : état et santé, uptime, redémarrages, ports et réseaux.'),
      MS('alerts', 'Alertes : acquittement, silences, notifications Telegram, Discord, ntfy, Gotify, e-mail ou webhook.'),
      MS('logs', 'Journal systemd : entrées des dernières 24 h par priorité, champs sensibles masqués.'),
      MS('backups', 'Sauvegardes restic : état, dernier succès, prochaine exécution et historique.'),
      MS('vulns', 'Vulnérabilités des paquets : totaux par sévérité et commande de mise à jour à lancer soi-même.'),
      MS('metrics', 'Métriques : historique du processeur avec dernière valeur, moyenne, minimum et maximum.'),
    ],
    security: [
      { t: 'Aucun terminal web', d: 'Ni shell, ni SSH, ni exec dans un conteneur.' },
      { t: 'Jamais root', d: 'Le Manager tourne sous son propre compte système.' },
      { t: 'polkit en liste blanche', d: 'Chaque module privilégié a sa règle, désactivée par défaut.' },
      { t: 'Proxy Docker restreint', d: "Le socket Docker n'est jamais exposé au Manager." },
      { t: 'Authentification forte', d: 'Argon2id, TOTP, passkeys, verrouillage après 5 échecs.' },
      { t: "Journal d'audit", d: 'Chaque action est tracée, exportable en CSV et JSON.' },
    ],
    features: [
      'Tableau de bord : CPU, mémoire, swap, stockage, réseau et températures',
      'Historiques bruts ou agrégés avec rétention réglable de 1 à 365 jours',
      'Découverte des conteneurs Docker, de leurs métriques et de leurs journaux',
      'Journal, services, timers et tâches planifiées systemd en lecture seule',
      'Alertes avec acquittement et silences, notifiées sur Telegram, Discord, Gotify, ntfy, e-mail ou webhook signé',
      'Sauvegardes restic chiffrées (local, S3, SFTP, rest-server), rétention et restauration en quarantaine',
      'Scans quotidiens des vulnérabilités des paquets système avec Grype',
      "Comptes à rôles, double authentification TOTP et passkeys WebAuthn, journal d'audit",
      "Jetons d'API pour Home Assistant, Grafana ou des scripts",
    ],
    challenges: [
      'Administrer un serveur depuis une interface web sans jamais exposer de terminal, de shell ni de SSH',
      "Faire tourner le service sans root : chaque action privilégiée passe par polkit et une liste blanche d'unités",
      "Isoler l'accès au socket Docker derrière un proxy dédié et les sauvegardes dans un runner séparé",
      'Collecter et agréger les métriques en continu sans saturer une base SQLite embarquée',
      "Ne jamais inventer de donnée : une valeur absente ou un outil manquant s'affiche comme indisponible",
      'Livrer des binaires statiques sans CGO, vérifiables, pour amd64 et arm64',
    ],
    results: [
      'Un binaire Go statique et un fichier SQLite, installés comme service systemd natif',
      'Installation testée sur Debian 13, sans Docker Compose ni dépendance cloud',
      'Modules optionnels (actions Docker et systemd, sauvegardes, vulnérabilités) activables séparément',
      'Releases amd64 et arm64 avec sommes de contrôle, CI et audit de sécurité automatisés',
      'Site de présentation avec captures et documentation',
    ],
    keywords: ['supervision serveur Linux', 'monitoring Docker', 'systemd', 'restic', 'Grype', 'Go', 'open source', 'Debian 13'],
    operatingSystem: 'Linux (Debian 13, amd64, arm64)',
    category: 'DeveloperApplication',
  },
  {
    slug: 'deployops',
    idx: '02',
    name: 'DeployOps',
    kind: 'Plateforme de déploiement self-hosted',
    platforms: 'Linux · Web',
    year: '2026',
    status: 'En cours',
    tagline: 'Du commit au conteneur, sur votre propre serveur, avec une chaîne de déploiement traçable.',
    summary:
      'Plateforme self-hosted de déploiement inspirée de Coolify : build, scans de sécurité, Security Gate, Docker Compose et HTTPS automatique avec Traefik. Go, React et PostgreSQL, sans Kubernetes.',
    links: [
      { label: 'Site du projet ↗', href: 'https://alexandrebouttierdev.github.io/deployops/' },
      { label: 'Code source ↗', href: 'https://github.com/alexandrebouttierdev/deployops' },
    ],
    facts: [
      { k: 'Année', v: '2026' },
      { k: 'Statut', v: 'V1 en validation' },
      { k: 'Rôle', v: 'Développeur Go & DevOps' },
      { k: 'Licence', v: 'Open source' },
    ],
    about: [
      "DeployOps construit, analyse et déploie des applications depuis GitHub ou GitLab sur un serveur Docker auto-hébergé. Chaque déploiement passe par une chaîne d'étapes traçables : build de l'image, scans de sécurité, Security Gate, déploiement Docker Compose et vérification de santé. Traefik publie ensuite l'application sous ses domaines, en HTTPS avec Let's Encrypt.",
      "Pensé pour un seul serveur, sans Kubernetes : l'API Go valide et met en file, un Worker séparé exécute les opérations longues, PostgreSQL reste la source de vérité et Redis ne fait que distribuer les tâches. Les builds sont traités comme du code non fiable et n'ont jamais accès au socket Docker de l'hôte.",
    ],
    stack: [S('Go', 'go'), S('Gin', 'gin'), S('React 19', 'react'), S('TypeScript', 'typescript'), S('PostgreSQL', 'postgresql', '6B8FF0'), S('Redis', 'redis'), S('Asynq'), S('Docker', 'docker'), S('Traefik', 'traefikproxy'), S('Cloudflare', 'cloudflare')],
    cardStack: ['Go', 'React', 'PostgreSQL', 'Redis', 'Docker', 'Traefik'],
    cover: { ...img('deployops/console.webp'), alt: "DeployOps : historique des déploiements d'une application" },
    shots: (
      [
        ['console', "Console : historique des déploiements d'une application, en staging et en production"],
        ['pipeline', 'Déploiement en direct : étapes du pipeline et journaux du build'],
        ['gate', 'Security Gate : résultat de chaque scanner et constats par sévérité'],
        ['policy', 'Politique de sécurité par application : scanners requis et seuils'],
        ['domains', 'Environnements, domaines, DNS et certificats Let’s Encrypt'],
        ['webhook', 'Webhook GitHub : livraisons, branches et environnements déployés'],
        ['notifications', 'Notifications : Gotify, Telegram, e-mail et webhooks'],
        ['users', 'Comptes et rôles : administrateur, développeur, lecteur'],
        ['audit', "Journal d'audit : qui a fait quoi, quand et d'où"],
      ] as const
    ).map(([k, c]) => ({ ...img(`deployops/${k}.webp`), caption: `${c} · Capture réelle, données d’exemple.`, bar: 'DeployOps' })),
    features: [
      'Connexion GitHub et GitLab : dépôts, branches et webhooks signés',
      'Builds Docker BuildKit isolés, image identifiée par son digest OCI',
      'Déploiement Docker Compose, health checks et retour à une version précédente',
      'Variables d’environnement et secrets chiffrés au repos',
      'Domaines multiples, Traefik, DNS Cloudflare, Let’s Encrypt HTTP-01, DNS-01 et wildcard',
      'Scans Semgrep, Gitleaks, Trivy, Grype, Syft (SBOM) et Hadolint, avec Security Gate configurable',
      'Notifications Gotify, Telegram, e-mail et webhooks',
      'Rôles Administrator, Developer et Viewer, invitations par lien à usage unique, journal d’audit',
      'Homelab sans port ouvert grâce à Cloudflare Tunnel',
    ],
    challenges: [
      'Séparer l’API et le Worker : l’API valide et met en file, le Worker exécute les opérations longues',
      'Garder PostgreSQL comme source de vérité : perdre Redis ne perd aucun déploiement',
      'Traiter chaque build comme du code non fiable, sans jamais exposer le socket Docker de l’hôte',
      'Rendre chaque tâche idempotente : la rejouer ne crée jamais d’état incohérent',
      'Ne laisser aucun secret dans le dépôt, les journaux ou les réponses de l’API',
      'Garder le domaine métier indépendant du framework (Gin, sqlc)',
    ],
    results: [
      'Toutes les fonctions de la V1 en place et testées en CI',
      'Installation en une commande, en Docker Compose ou en services systemd natifs',
      'Contrat d’API OpenAPI, migrations SQL versionnées et décisions d’architecture (ADR) documentées',
      'Tests unitaires et d’intégration sur PostgreSQL et Redis réels',
      'Site de présentation avec captures et documentation',
      'Prochaine étape : valider l’installation sur un vrai serveur avant la première release',
    ],
    keywords: ['plateforme de déploiement self-hosted', 'alternative Coolify', 'DevSecOps', 'Security Gate', 'Docker Compose', 'Traefik', 'Go', 'CI/CD'],
    operatingSystem: 'Linux',
    category: 'DeveloperApplication',
  },
  {
    slug: 'entretien-mx',
    idx: '03',
    name: 'Entretien MX',
    kind: "Suivi d'entretien motocross",
    platforms: 'iOS · Android',
    year: '2024',
    status: 'Production',
    mobile: true,
    tagline: 'Le carnet d’entretien des pilotes de motocross, et son infrastructure de production.',
    summary:
      "Suivi d'entretien pour pilotes de motocross. Plus de 4 000 utilisateurs, backend migré vers NestJS et infrastructure de production conteneurisée, provisionnée avec Ansible.",
    links: [{ label: 'entretienmx.fr ↗', href: 'https://www.entretienmx.fr' }],
    facts: [
      { k: 'Année', v: '2024' },
      { k: 'Statut', v: 'Production' },
      { k: 'Rôle', v: 'Développeur full-stack & infrastructure' },
      { k: 'Client', v: 'Projet personnel' },
    ],
    about: [
      'Entretien MX est une application mobile conçue pour les pilotes de motocross qui veulent centraliser le suivi de leurs motos : interventions, pièces, dépenses, échéances de maintenance et historique complet pour chaque véhicule.',
      "Le projet comprend une API NestJS, une base PostgreSQL et une infrastructure de production auto-hébergée. Une refonte technique importante a modernisé l'application et le backend ; l'infrastructure a été automatisée avec Ansible, conteneurisée avec Docker et sécurisée pour l'exploitation en production.",
    ],
    stack: [S('React Native', 'react'), S('NestJS', 'nestjs'), S('TypeScript', 'typescript'), S('PostgreSQL', 'postgresql', '6B8FF0'), S('Docker', 'docker'), S('Ansible', 'ansible', 'edf2f8'), S('DeployOps'), S('RevenueCat', 'revenuecat')],
    cardStack: ['React Native', 'NestJS', 'PostgreSQL', 'Docker', 'Ansible'],
    stats: [
      { v: '4 000+', k: 'utilisateurs inscrits' },
      { v: '4,7 ★', k: 'App Store' },
      { v: '4,5 ★', k: 'Play Store' },
    ],
    phones: [img('emx/entretiens.webp'), img('emx/home.webp'), img('emx/detailcontrole.webp')],
    features: [
      'Gestion de plusieurs motos depuis un même compte',
      'Suivi des entretiens, contrôles et réparations',
      'Historique complet des interventions pour chaque moto',
      "Suivi de l'usure et du remplacement des pièces",
      "Rappels d'entretien selon l'utilisation du véhicule",
      "Suivi du compteur et de l'utilisation de chaque moto",
      "Gestion des dépenses liées à l'entretien et aux véhicules",
      "Import et récupération d'un véhicule existant",
      'Abonnements et fonctionnalités premium avec RevenueCat',
    ],
    challenges: [
      'Faire évoluer une application déjà utilisée en production sans interrompre le service',
      "Migrer le backend historique d'AdonisJS vers une architecture NestJS plus modulaire",
      "Garantir la cohérence des données entre l'application mobile, l'API et PostgreSQL",
      "Industrialiser le déploiement de l'application et de ses services",
      "Automatiser le provisioning et la configuration de l'infrastructure avec Ansible",
      "Renforcer la sécurité globale de l'infrastructure de production",
      'Améliorer la supervision, les sauvegardes et la disponibilité des services',
    ],
    results: [
      'Application disponible en production sur iOS et Android',
      'Plus de 4 000 utilisateurs inscrits',
      'Backend modernisé autour de NestJS et PostgreSQL',
      'Infrastructure de production conteneurisée avec Docker et déployée avec DeployOps (auparavant Coolify)',
      'Provisioning et configuration du serveur de production automatisés avec Ansible',
      'Sauvegardes automatisées des données PostgreSQL',
      'Supervision, healthchecks et gestion des logs',
      'Site vitrine : www.entretienmx.fr',
    ],
    keywords: ['application motocross', "carnet d'entretien moto", 'React Native', 'NestJS', 'PostgreSQL', 'Ansible', 'Docker'],
    operatingSystem: 'iOS, Android',
    category: 'LifestyleApplication',
  },
  {
    slug: 'afterbudget',
    idx: '04',
    name: 'AfterBudget',
    kind: 'Gestion de budget personnel',
    platforms: 'Windows · macOS · Linux',
    year: '2026',
    status: 'En cours',
    tagline: 'Combien restera-t-il réellement sur mon compte à la fin du mois ?',
    summary:
      'Budget personnel en Rust natif : le solde prévisionnel de fin de mois, recalculé en temps réel. 100 % local, open source sous licence MIT.',
    links: [
      { label: 'Site du projet ↗', href: 'https://alexandrebouttierdev.github.io/afterbudget/' },
      { label: 'Code source ↗', href: 'https://github.com/alexandrebouttierdev/afterbudget' },
    ],
    facts: [
      { k: 'Année', v: '2026' },
      { k: 'Statut', v: 'En cours' },
      { k: 'Rôle', v: 'Développeur Rust desktop' },
      { k: 'Licence', v: 'Open source · MIT' },
    ],
    about: [
      'AfterBudget combine le solde actuel, les revenus attendus, les dépenses prévues et les opérations récurrentes pour recalculer instantanément le solde prévisionnel. Il fournit un indicateur de situation financière, le suivi du découvert autorisé et des statistiques de répartition des dépenses.',
      "Développée entièrement en Rust avec Iced, l'application ne dépend d'aucune technologie web embarquée. Les données restent dans une base SQLite locale, exportable et restaurable.",
    ],
    stack: [S('Rust', 'rust', 'edf2f8'), S('Iced'), S('SQLite', 'sqlite', '6FB1E0'), S('Desktop'), S('Open source')],
    cardStack: ['Rust', 'Iced', 'SQLite', 'CI'],
    cover: { ...img('afterbudget/dashboard.webp'), alt: 'AfterBudget : tableau de bord' },
    shots: (
      [
        ['dashboard', 'Tableau de bord et solde prévisionnel'],
        ['transactions', 'Opérations'],
        ['statistics', 'Statistiques mensuelles'],
        ['form', 'Saisie d’une opération'],
        ['settings', 'Paramètres'],
      ] as const
    ).map(([k, c]) => ({ ...img(`afterbudget/${k}.webp`), caption: c, bar: 'AfterBudget' })),
    features: [
      'Calcul en temps réel du solde prévisionnel de fin de mois',
      'Prise en compte du solde actuel, des revenus attendus et des dépenses à venir',
      'Indicateur de situation : En forme, Attention ou Danger',
      'Opérations récurrentes : salaires, loyers, abonnements',
      'Statistiques mensuelles avec comparaison au mois précédent',
      'Suivi du découvert autorisé et alertes de dépassement',
      'Thèmes clair et sombre',
      'Export et import de la base de données locale',
    ],
    challenges: [
      'Une application desktop entièrement native en Rust avec Iced, sans framework web embarqué',
      'Architecture modulaire séparant interface, logique métier et persistance',
      'Couche de persistance SQLite avec migrations et repositories dédiés',
      'Portabilité sur Windows, macOS et Linux',
      'Accessibilité : contrastes et lisibilité des différents états',
      'Automatiser les contrôles qualité, les tests et les builds multiplateformes',
    ],
    results: [
      'Application native disponible sur Windows, macOS et Linux',
      'Aucun compte, aucune API distante, aucun service cloud',
      'Base de données versionnée grâce à un système de migrations',
      'Pipeline CI : tests, contrôles Clippy et audits de sécurité',
      'Builds multiplateformes automatisés',
      'Distribuée gratuitement en open source sous licence MIT',
    ],
    keywords: ['budget personnel', 'solde prévisionnel', 'Rust', 'Iced', 'SQLite', 'open source', 'application desktop'],
    operatingSystem: 'Windows, macOS, Linux',
    category: 'FinanceApplication',
  },
  {
    slug: 'candilog',
    idx: '05',
    name: 'Candilog',
    kind: "Suivi de recherche d'emploi",
    platforms: 'Windows · macOS · Linux',
    year: '2026',
    status: 'Production',
    tagline: "Piloter sa recherche d'emploi, sans que les données quittent la machine.",
    summary:
      "Piloter sa recherche d'emploi : kanban, entretiens, CV et lettres en PDF, IA locale ou distante. Aucune donnée ne sort de la machine.",
    links: [
      { label: 'candilog.fr ↗', href: 'https://candilog.fr' },
      { label: 'Code source ↗', href: 'https://github.com/alexandrebouttierdev/candilog' },
    ],
    facts: [
      { k: 'Année', v: '2026' },
      { k: 'Statut', v: 'Production' },
      { k: 'Rôle', v: 'Développeur full-stack (Rust & React)' },
      { k: 'Client', v: 'Projet personnel' },
    ],
    about: [
      "Candilog centralise une recherche d'emploi : candidatures en kanban, entreprises et contacts, calendrier des entretiens et des relances, puis CV et lettres de motivation exportés en PDF.",
      "Une IA analyse l'offre visée et génère un CV ciblé, en local sur la machine ou chez le fournisseur de son choix. Les données, elles, ne sortent pas : ni compte, ni serveur.",
    ],
    stack: [S('Tauri 2', 'tauri'), S('Rust', 'rust', 'edf2f8'), S('React 19', 'react'), S('TypeScript', 'typescript'), S('SQLite', 'sqlite', '6FB1E0'), S('Ollama')],
    cardStack: ['Tauri 2', 'Rust', 'React 19', 'SQLite', 'Ollama'],
    cover: { ...img('candilog/kanban.webp'), alt: 'Candilog : candidatures en kanban' },
    shots: (
      [
        ['dashboard', 'Tableau de bord'],
        ['kanban', 'Candidatures en kanban'],
        ['analyses', "Analyse d'offre et score ATS"],
        ['ia', 'Fournisseurs d’IA'],
        ['documents', 'CV et lettres'],
      ] as const
    ).map(([k, c]) => ({ ...img(`candilog/${k}.webp`), caption: c, bar: 'Candilog' })),
    features: [
      'Suivi des candidatures en kanban, avec entretiens et relances',
      'Entreprises, contacts et calendrier au même endroit',
      'Tableau de bord : taux de réponse, entretiens, relances en retard',
      'CV et lettres de motivation générés, exportés en PDF',
      "Analyse d'une offre et score de compatibilité ATS",
      'Aucun compte, aucune donnée envoyée',
    ],
    challenges: [
      "Une application desktop native : Rust pour le métier, React pour l'interface",
      "Sept fournisseurs d'IA interchangeables, dont Ollama en local",
      'Rendre fiables des réponses de modèle imprévisibles',
      "Faire tenir un CV sur une page A4, identique à l'écran et en PDF",
      'Livrer des binaires vérifiables sur quatre systèmes',
    ],
    results: [
      'Application native Windows, macOS, Debian et Fedora',
      'Une recherche d’emploi centralisée, utilisable hors ligne',
      'CV et lettres fondés sur les faits réels du profil',
      "Score ATS calculé par l'application, pas par le modèle",
      'Site public candilog.fr',
    ],
    keywords: ["suivi de candidatures", "recherche d'emploi", 'Tauri', 'Rust', 'React', 'IA locale', 'Ollama', 'CV PDF'],
    operatingSystem: 'Windows, macOS, Linux',
    category: 'BusinessApplication',
  },
  {
    slug: 'tiffeo',
    idx: '06',
    name: 'Tiffeo',
    kind: 'Gestion pour coiffeurs à domicile',
    platforms: 'iOS · Android',
    year: '2024',
    status: 'Production',
    mobile: true,
    tagline: 'Clients, rendez-vous et trajets optimisés, depuis le téléphone.',
    summary:
      'Application pour coiffeurs à domicile : carnet de clients, planning intelligent et créneaux optimisés selon la géolocalisation.',
    links: [{ label: 'tiffeo.fr ↗', href: 'https://www.tiffeo.fr' }],
    facts: [
      { k: 'Année', v: '2024' },
      { k: 'Statut', v: 'Production' },
      { k: 'Rôle', v: 'Développeur full-stack' },
      { k: 'Client', v: 'Projet personnel' },
    ],
    about: [
      "Tiffeo est une application mobile conçue pour les coiffeurs à domicile qui gèrent leur activité depuis leur téléphone. Elle centralise le carnet de clients, la prise de rendez-vous avec un planning intelligent et l'optimisation des déplacements.",
    ],
    stack: [S('React Native', 'react'), S('NestJS', 'nestjs'), S('TypeScript', 'typescript'), S('PostgreSQL', 'postgresql', '6B8FF0')],
    cardStack: ['React Native', 'NestJS', 'TypeScript', 'PostgreSQL'],
    stats: [
      { v: '4,7 ★', k: 'App Store' },
      { v: 'iOS', k: '+ Android' },
      { v: '2024', k: 'mise en ligne' },
    ],
    phones: [img('tiffeo/reservations.webp'), img('tiffeo/selection_creneau.webp'), img('tiffeo/reservation.webp')],
    features: [
      'Carnet de clients avec fiches détaillées',
      'Planning hebdomadaire avec créneaux intelligents',
      'Prise de rendez-vous en ligne par les clients',
      'Gestion des tarifs et des prestations',
      'Notifications de rappel de rendez-vous',
    ],
    challenges: [
      'Algorithme d’optimisation des créneaux selon la géolocalisation',
      'Interface simple adaptée à des utilisateurs non techniques',
      'Synchronisation en temps réel du planning',
    ],
    results: ['Application disponible sur iOS et Android', 'Utilisée par des coiffeurs à domicile actifs', 'Site vitrine : www.tiffeo.fr'],
    keywords: ['application coiffeur à domicile', 'prise de rendez-vous', 'planning', 'React Native', 'NestJS', 'géolocalisation'],
    operatingSystem: 'iOS, Android',
    category: 'BusinessApplication',
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const projectPath = (slug: string) => `/projets/${slug}`;
