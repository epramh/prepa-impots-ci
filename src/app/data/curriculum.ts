// Référentiel de travail fondé sur les documents officiels fournis le 21 décembre 2026 :
//
// - Annexe A à l’arrêté n° 29648/2026 du 10 septembre 2026 : programme limitatif des
//   épreuves au concours direct et professionnel d’admission à l’emploi d’agents des impôts ;
// - Avis de concours, article 8 (extrait fourni : page 4 sur 7) : épreuves, durées,
//   coefficients et règles d’admission du concours direct, option Contributions indirectes ;
// - RAPS 3ème 2024-2025 (Ministère de l’Éducation nationale) : répartition annuelle du
//   programme scolaire de la classe de 3ème, retenue pour les mathématiques et la géographie
//   économique (l’annexe A renvoie aux programmes de la classe de 3ème) ;
// - PE T9 (projet d’arrêté du programme d’études T9) : fourni comme complément ; son
//   équivalence avec la classe de 3ème n’est pas établie.
//
// Un chapitre « verifie » a son intitulé et son périmètre fixés par un document officiel
// fourni. Les textes et données de détail non fournis (Constitution, textes sur les
// collectivités, Code des impôts, statistiques de l’INSTAT) restent marqués « à vérifier »
// dans les cours.

export type VerificationStatus = 'verifie' | 'a_verifier'

export interface Chapter {
  id: string
  title: string
  summary: string
  status: VerificationStatus
  statusNote: string
}

export type SubjectIcon = 'file-text' | 'landmark' | 'map' | 'calculator'

export interface Subject {
  id: string
  name: string
  shortName: string
  icon: SubjectIcon
  tagline: string
  /** Intitulé de l’épreuve dans l’avis de concours (article 8, concours direct). */
  examTitle: string
  /** Durée officielle en minutes (avis de concours, article 8). */
  durationMinutes: number
  durationNote: string
  /** Coefficient officiel (avis de concours, article 8). */
  coefficient: number
  coefficientNote: string
  /** Jour et horaire de l’épreuve (avis de concours, article 8). */
  examSession: string
  chapters: Chapter[]
}

export const STATUS_LABEL: Record<VerificationStatus, string> = {
  verifie: 'Vérifié',
  a_verifier: 'À vérifier',
}

const DURATION_NOTE = 'Avis de concours, article 8 (concours direct, Contributions indirectes).'
const COEFFICIENT_NOTE = 'Avis de concours, article 8 : coefficient 02.'
const AVIS_SOURCE = 'Avis de concours, article 8 (extrait fourni : page 4 sur 7).'

const NOTE_ANNEXE_A = 'Intitulé et périmètre fixés par l’annexe A à l’arrêté n° 29648/2026 du 10 septembre 2026.'
const NOTE_RAPS = 'Thème fixé par la répartition annuelle de la classe de 3ème (RAPS 3ème 2024-2025) ; l’annexe A renvoie au programme de 3ème.'
const NOTE_RAPS_DETAIL = `${NOTE_RAPS} Aucune donnée chiffrée officielle n’est fournie.`

function chapter(id: string, title: string, summary: string, statusNote: string, status: VerificationStatus = 'verifie'): Chapter {
  return { id, title, summary, status, statusNote }
}

export const SUBJECTS: Subject[] = [
  {
    id: 'ordre-general',
    name: 'Ordre général',
    shortName: 'Ordre général',
    icon: 'file-text',
    tagline: 'Composition sur un sujet d’Ordre Général, en malagasy ou en français, méthode et gestion du temps.',
    examTitle: 'Composition en malagasy ou en français sur un sujet d’Ordre Général.',
    durationMinutes: 180,
    durationNote: DURATION_NOTE,
    coefficient: 2,
    coefficientNote: COEFFICIENT_NOTE,
    examSession: 'Lundi 21 décembre 2026 · 08 h 30 – 11 h 30',
    chapters: [
      chapter(
        'composition',
        'Composition d’ordre général',
        'Composition sur un sujet d’ordre général, en malagasy ou en français : analyse du sujet, structure du devoir, langue de rédaction et gestion des 3 heures.',
        'Épreuve, langue au choix, durée et coefficient confirmés par l’avis de concours (article 8). L’annexe A ne donne pas de programme détaillé pour l’ordre général : la méthode rédigée reste pédagogique.',
      ),
    ],
  },
  {
    id: 'economie',
    name: 'Économie politique et organisation de Madagascar',
    shortName: 'Économie politique',
    icon: 'landmark',
    tagline: 'Notions d’économie politique, organisation politique, administrative et judiciaire, organisation financière et fiscalité.',
    examTitle: 'Note en français sur des notions d’Économie Politique ou sur l’Organisation Politique, Administrative, Judiciaire et Financière de Madagasikara.',
    durationMinutes: 120,
    durationNote: DURATION_NOTE,
    coefficient: 2,
    coefficientNote: COEFFICIENT_NOTE,
    examSession: 'Mardi 22 décembre 2026 · 08 h 30 – 10 h 30',
    chapters: [
      chapter(
        'notions-economie',
        'Notions sommaires d’économie politique',
        'Objet de l’économie politique, principales doctrines économiques, production de la richesse et concentration, loi de l’offre et de la demande, libéralisme et dirigisme.',
        `${NOTE_ANNEXE_A} (partie C — Notions sommaires d’économie politique). Le programme nomme les thèmes sans les détailler ; aucune donnée économique sur Madagascar n’est fournie.`,
      ),
      chapter(
        'institutions',
        'Constitution et institutions de la République de Madagasikara',
        'La Constitution, le Président de la République, le Gouvernement, le Parlement, la Haute Cour Constitutionnelle et la séparation des autorités administratives et judiciaires.',
        `${NOTE_ANNEXE_A} (partie A — Organisation politique, administrative et judiciaire). Le texte de la Constitution en vigueur n’est pas fourni.`,
      ),
      chapter(
        'organisation-administrative',
        'Administration territoriale, commune et juridictions',
        'Collectivités publiques et circonscriptions territoriales, collectivités territoriales décentralisées, organisation communale à Madagascar et différentes juridictions.',
        `${NOTE_ANNEXE_A} (partie A). Les textes sur les collectivités territoriales et l’organisation judiciaire ne sont pas fournis.`,
      ),
      chapter(
        'finances-publiques-fiscalite',
        'Organisation financière de Madagasikara : budgets et impôt',
        'Budgets de l’État et des collectivités territoriales décentralisées ; impôt : définition, caractère, assiette, classification, proportionnalité et progressivité.',
        `${NOTE_ANNEXE_A} (partie B — Organisation financière de Madagasikara). Aucun texte fiscal malgache n’est fourni : ni taux, ni nom d’impôt malgache précis.`,
      ),
    ],
  },
  {
    id: 'geographie',
    name: 'Géographie économique de Madagascar',
    shortName: 'Géographie économique',
    icon: 'map',
    tagline: 'Économie malgache, activités agricoles, activités industrielles, transports, commerce et tourisme.',
    examTitle: 'Composition en français sur un sujet relatif à la Géographie Économique de Madagasikara.',
    durationMinutes: 120,
    durationNote: DURATION_NOTE,
    coefficient: 2,
    coefficientNote: COEFFICIENT_NOTE,
    examSession: 'Mercredi 23 décembre 2026 · 08 h 30 – 10 h 30',
    chapters: [
      chapter(
        'economie-malgache',
        'Conditions et caractères de l’économie malgache',
        'Régions naturelles et potentiels économiques, population malgache, caractères généraux de l’économie et structure par secteurs.',
        `${NOTE_ANNEXE_A} (partie E : programme de géographie de 3ème). ${NOTE_RAPS_DETAIL}`,
      ),
      chapter(
        'activites-agricoles',
        'Activités agricoles',
        'Agriculture diversifiée, élevage, pêche et exploitation de la forêt : atouts, faiblesses et solutions.',
        `${NOTE_ANNEXE_A} (partie E). ${NOTE_RAPS_DETAIL}`,
      ),
      chapter(
        'activites-industrielles',
        'Activités industrielles',
        'Types d’industries, matières premières et énergie, répartition spatiale, structures des industries et problèmes de l’industrialisation.',
        `${NOTE_ANNEXE_A} (partie E). ${NOTE_RAPS_DETAIL}`,
      ),
      chapter(
        'transports-commerce-tourisme',
        'Transports, commerce et tourisme',
        'Transports et communication, commerce intérieur et extérieur, tourisme à Madagascar.',
        `${NOTE_ANNEXE_A} (partie E). ${NOTE_RAPS_DETAIL}`,
      ),
    ],
  },
  {
    id: 'mathematiques',
    name: 'Mathématiques',
    shortName: 'Mathématiques',
    icon: 'calculator',
    tagline: 'Nombres réels, calcul algébrique, équations, géométrie, statistiques et configurations de l’espace.',
    examTitle: 'Deux problèmes d’Arithmétique ou d’Algèbre en français.',
    durationMinutes: 120,
    durationNote: DURATION_NOTE,
    coefficient: 2,
    coefficientNote: COEFFICIENT_NOTE,
    examSession: 'Jeudi 24 décembre 2026 · 08 h 30 – 10 h 30',
    chapters: [
      chapter(
        'nombres-reels-polynomes',
        'Nombres réels, monômes et polynômes',
        'Nombres réels, radicaux, valeur absolue, intervalles, puissances ; monômes, polynômes et fractions rationnelles.',
        `${NOTE_ANNEXE_A} (partie D : programme de mathématiques de 3ème). Période 1 de la RAPS 3ème 2024-2025.`,
      ),
      chapter(
        'equations-applications',
        'Équations, inéquations et applications affines et linéaires',
        'Équations et inéquations du premier degré, systèmes, applications affines et linéaires, mise en équation d’un problème.',
        `${NOTE_ANNEXE_A} (partie D). Périodes 2 et 3 de la RAPS 3ème 2024-2025.`,
      ),
      chapter(
        'geometrie',
        'Thalès, trigonométrie, angles, transformations et vecteurs',
        'Théorème de Thalès, triangles semblables, trigonométrie dans le triangle rectangle, angles inscrits, symétries, translations, vecteurs et géométrie analytique.',
        `${NOTE_ANNEXE_A} (partie D). Périodes 1 à 3 de la RAPS 3ème 2024-2025.`,
      ),
      chapter(
        'statistiques-espace',
        'Statistiques et configurations de l’espace',
        'Classes d’égale amplitude, histogramme, effectifs et fréquences cumulés ; pyramide régulière, cône de révolution, volumes, aires, sections et réduction.',
        `${NOTE_ANNEXE_A} (partie D). Périodes 4 et 5 de la RAPS 3ème 2024-2025.`,
      ),
    ],
  },
]

// Règles d’admission du concours direct, option Contributions indirectes
// (avis de concours, article 8 — page 4 sur 7 fournie).
export const EXAM_RULES = {
  source: AVIS_SOURCE,
  session: 'Épreuves du lundi 21 au jeudi 24 décembre 2026.',
  noteRange: 'Chaque épreuve est notée de 00 à 20.',
  eliminatory: 'Toute note inférieure à 07 sur 20 à l’une des épreuves est éliminatoire.',
  admission: 'Nul ne peut être définitivement admis s’il n’a pas obtenu au moins 96 sur 160 points à l’ensemble des épreuves après application des coefficients.',
  total: 'Total : 4 épreuves × 20 points × coefficient 2 = 160 points.',
  /** Valeurs numériques des mêmes règles, utilisées pour les calculs d’examen blanc. */
  noteMax: 20,
  eliminatoryNote: 7,
  admissionPoints: 96,
  totalPoints: 160,
}

export function chapterKey(subjectId: string, chapterId: string): string {
  return `${subjectId}/${chapterId}`
}

export function findSubject(subjectId: string | undefined): Subject | undefined {
  return SUBJECTS.find((subject) => subject.id === subjectId)
}

export function findChapter(subjectId: string | undefined, chapterId: string | undefined): { subject: Subject; chapter: Chapter } | undefined {
  const subject = findSubject(subjectId)
  const found = subject?.chapters.find((item) => item.id === chapterId)
  return subject && found ? { subject, chapter: found } : undefined
}

export interface ChapterEntry {
  key: string
  subject: Subject
  chapter: Chapter
}

export const ALL_CHAPTERS: ChapterEntry[] = SUBJECTS.flatMap((subject) =>
  subject.chapters.map((item) => ({ key: chapterKey(subject.id, item.id), subject, chapter: item })),
)

export const TOTAL_CHAPTERS = ALL_CHAPTERS.length
