// Registre partagé entre le Worker (qui lit les flux) et l'interface (qui
// affiche l'état des sources). Une source n'est active que si une adresse
// publique autorisée a été vérifiée le jour indiqué. Aucune collecte par
// scraping n'est prévue : seuls des flux RSS ou des API publiques déclarés par
// la source sont utilisés.

export type NewsSourceKind = 'rss' | 'api'
export type NewsSourceGroup = 'presse-malgache' | 'international' | 'institution'

export interface NewsSourceDefinition {
  id: string
  name: string
  kind: NewsSourceKind
  /** Connecteur lu par le Worker à partir d'une adresse vérifiée. */
  active: boolean
  siteUrl?: string
  /**
   * Adresse du flux, utilisée uniquement par le Worker. Le navigateur ne
   * choisit jamais d'adresse : il demande une source par son identifiant.
   */
  feedUrl?: string
  group: NewsSourceGroup
  note: string
}

/** Date du dernier contrôle des adresses depuis cet environnement. */
export const NEWS_SOURCE_CHECKED_AT = '2026-12-22'

export const NEWS_SOURCE_GROUP_LABEL: Record<NewsSourceGroup, string> = {
  'presse-malgache': 'Presse malgache',
  international: 'Médias internationaux',
  institution: 'Institutions et organisations',
}

export const NEWS_SOURCES: NewsSourceDefinition[] = [
  {
    id: 'midi-madagasikara',
    name: 'Midi Madagasikara',
    kind: 'rss',
    active: true,
    siteUrl: 'https://midi-madagasikara.mg/',
    feedUrl: 'https://midi-madagasikara.mg/feed/',
    group: 'presse-malgache',
    note: 'Quotidien national. Flux RSS public déclaré par le site (vérifié le 22 décembre 2026).',
  },
  {
    id: 'lexpress',
    name: 'L’Express de Madagascar',
    kind: 'rss',
    active: true,
    siteUrl: 'https://www.lexpress.mg/',
    feedUrl: 'https://www.lexpress.mg/feeds/posts/default?alt=rss',
    group: 'presse-malgache',
    note: 'Quotidien national. Flux RSS public déclaré dans la page d’accueil du site (vérifié le 22 décembre 2026).',
  },
  {
    id: 'madagascar-tribune',
    name: 'Madagascar-Tribune.com',
    kind: 'rss',
    active: true,
    siteUrl: 'https://www.madagascar-tribune.com/',
    feedUrl: 'https://madagascar-tribune.com/spip.php?page=backend',
    group: 'presse-malgache',
    note: 'Journal en ligne. Flux RSS public du site (vérifié le 22 décembre 2026).',
  },
  {
    id: '2424',
    name: '2424.mg',
    kind: 'rss',
    active: true,
    siteUrl: 'https://www.2424.mg/',
    feedUrl: 'https://www.2424.mg/feed/',
    group: 'presse-malgache',
    note: 'Site d’actualité malgache. Flux RSS public du site (vérifié le 22 décembre 2026).',
  },
  {
    id: 'rfi-madagascar',
    name: 'RFI — Madagascar',
    kind: 'rss',
    active: true,
    siteUrl: 'https://www.rfi.fr/fr/tag/madagascar/',
    feedUrl: 'https://www.rfi.fr/fr/tag/madagascar/rss',
    group: 'international',
    note: 'Radio France internationale, rubrique Madagascar. Flux RSS public (vérifié le 22 décembre 2026).',
  },
  {
    id: 'france24-afrique',
    name: 'France 24 — Afrique',
    kind: 'rss',
    active: true,
    siteUrl: 'https://www.france24.com/fr/afrique/',
    feedUrl: 'https://www.france24.com/fr/afrique/rss',
    group: 'international',
    note: 'Chaîne internationale, rubrique Afrique. Flux RSS public (vérifié le 22 décembre 2026).',
  },
  {
    id: 'africanews',
    name: 'Africanews',
    kind: 'rss',
    active: true,
    siteUrl: 'https://fr.africanews.com/',
    feedUrl: 'https://fr.africanews.com/feed/rss',
    group: 'international',
    note: 'Média panafricain, version française. Flux RSS public (vérifié le 22 décembre 2026).',
  },
  {
    id: 'tv5monde',
    name: 'TV5MONDE',
    kind: 'rss',
    active: false,
    siteUrl: 'https://information.tv5monde.com/',
    group: 'international',
    note: 'Aucun flux RSS public vérifié : le site a refusé le contrôle automatique (HTTP 403) le 22 décembre 2026. Saisie manuelle uniquement.',
  },
  {
    id: 'instat',
    name: 'INSTAT Madagascar',
    kind: 'rss',
    active: false,
    siteUrl: 'http://instat.mg/',
    group: 'institution',
    note: 'Aucun flux RSS ou API publique vérifié ; le site a refusé le contrôle automatique (HTTP 403) le 22 décembre 2026. Saisie manuelle uniquement.',
  },
  {
    id: 'banque-centrale',
    name: 'Banque centrale de Madagascar',
    kind: 'rss',
    active: false,
    siteUrl: 'https://www.banque-centrale.mg/',
    group: 'institution',
    note: 'Aucun flux RSS ou API publique vérifié le 22 décembre 2026. Saisie manuelle uniquement.',
  },
  {
    id: 'mef',
    name: 'Ministère chargé des Finances',
    kind: 'rss',
    active: false,
    siteUrl: 'https://mef.gov.mg/',
    group: 'institution',
    note: 'Aucun flux RSS ou API publique vérifié le 22 décembre 2026. Saisie manuelle uniquement.',
  },
  {
    id: 'dgi',
    name: 'Direction générale des impôts (DGI)',
    kind: 'rss',
    active: false,
    siteUrl: 'https://www.impots.mg/',
    group: 'institution',
    note: 'Aucun flux RSS ou API publique vérifié le 22 décembre 2026. Saisie manuelle uniquement.',
  },
  {
    id: 'douanes',
    name: 'Direction générale des Douanes',
    kind: 'rss',
    active: false,
    group: 'institution',
    note: 'Aucun flux RSS ou API publique vérifié le 22 décembre 2026. Saisie manuelle uniquement.',
  },
  {
    id: 'banque-mondiale',
    name: 'Banque mondiale',
    kind: 'rss',
    active: false,
    siteUrl: 'https://www.worldbank.org/',
    group: 'institution',
    note: 'Aucun flux RSS public vérifié le 22 décembre 2026. Saisie manuelle uniquement.',
  },
  {
    id: 'fmi',
    name: 'FMI',
    kind: 'rss',
    active: false,
    siteUrl: 'https://www.imf.org/',
    group: 'institution',
    note: 'Aucun flux RSS public vérifié : le site a refusé le contrôle automatique (HTTP 403) le 22 décembre 2026. Saisie manuelle uniquement.',
  },
]

export function findNewsSource(id: string): NewsSourceDefinition | undefined {
  return NEWS_SOURCES.find((source) => source.id === id)
}

export function activeNewsSources(): NewsSourceDefinition[] {
  return NEWS_SOURCES.filter((source) => source.active)
}
