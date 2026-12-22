import type { SourceLink } from './types'

// Documents officiels fournis par le candidat le 21 décembre 2026.
//
// Les portails officiels (DGI, MEF, INSTAT, Primature) sont cités par leur adresse
// d’accueil, identifiée lors de recherches du 20 décembre 2026. Les textes et données
// de détail (Constitution, textes sur les collectivités, Code des impôts, publications
// de l’INSTAT) ne sont pas joints : ils restent à retrouver dans ces sites.

export const SOURCES = {
  annexeA: {
    label: 'Annexe A — Arrêté n° 29648/2026 du 10 septembre 2026 : programme limitatif des épreuves',
    provided: true,
    note: 'Document fourni (fichier « ANNEXE A.pdf »). Programme limitatif des épreuves au concours direct et professionnel d’admission à l’emploi d’agents des impôts.',
  },
  avis: {
    label: 'Avis de concours — article 8 : épreuves, durées, coefficients et règles d’admission',
    provided: true,
    note: 'Extrait fourni : page 4 sur 7 de l’avis (concours Contributions indirectes, article 8). Les autres pages de l’avis ne sont pas fournies.',
  },
  raps3eme: {
    label: 'RAPS 3ème 2024-2025 — Répartition annuelle du programme scolaire, classe de 3ème',
    provided: true,
    note: 'Document fourni (fichier « RAPS-3ème_2024_2025.pdf »), Ministère de l’Éducation nationale. Utilisé pour le programme de mathématiques et de géographie de la classe de 3ème. C’est la répartition annuelle, pas le programme complet.',
  },
  peT9: {
    label: 'Programme d’études T9 — projet d’arrêté (Ministère de l’Éducation nationale)',
    provided: true,
    note: 'Document fourni (fichier « PE T9.pdf »). Projet d’arrêté pour la classe de T9. Son équivalence avec la classe de 3ème n’est pas établie : utilisé seulement comme complément.',
  },
  dgi: {
    label: 'Direction générale des impôts (DGI) — portail officiel',
    url: 'https://www.impots.mg/',
    note: 'Portail officiel identifié. Le texte fiscal ou la notice à citer reste à choisir dans ce site.',
  },
  mef: {
    label: 'Ministère de l’Économie et des Finances — portail officiel',
    url: 'https://mef.gov.mg/',
    note: 'Portail officiel identifié. Le document de référence (budget, texte) reste à choisir dans ce site.',
  },
  instat: {
    label: 'INSTAT — Institut national de la statistique',
    url: 'http://instat.mg/',
    note: 'Portail officiel identifié. Les chiffres éventuels doivent être repris d’une publication datée de l’INSTAT.',
  },
  primature: {
    label: 'Primature — portail officiel',
    url: 'https://primature.gov.mg/',
    note: 'Portail officiel identifié. Le texte officiel exact reste à sélectionner.',
  },
} satisfies Record<string, SourceLink>

/** Sources d’un chapitre : documents officiels fournis et portails utiles. */
export function chapterSources(keys: (keyof typeof SOURCES)[], extra: SourceLink[] = []): SourceLink[] {
  return [...keys.map((key) => SOURCES[key]), ...extra]
}
