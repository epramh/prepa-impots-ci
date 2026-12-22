import { normalizeTitle, type NewsTheme } from './news'

// Repérage indicatif des articles de flux RSS qui semblent toucher le
// programme du concours. Simple correspondance de mots-clés, sans IA ni
// certitude : l'élève vérifie toujours le lien avec l'épreuve.

export type ExamSubjectId = 'ordre-general' | 'economie' | 'geographie' | 'mathematiques'

export const EXAM_SUBJECT_LABEL: Record<ExamSubjectId, string> = {
  'ordre-general': 'Ordre général',
  economie: 'Économie',
  geographie: 'Géographie',
  mathematiques: 'Mathématiques',
}

export const EXAM_SUBJECT_ORDER: ExamSubjectId[] = ['ordre-general', 'economie', 'geographie', 'mathematiques']

const SUBJECT_KEYWORDS: Record<ExamSubjectId, string[]> = {
  'ordre-general': [
    'institutions',
    'institution',
    'constitution',
    'gouvernement',
    'ministre',
    'ministere',
    'president',
    'presidentielle',
    'assemblee',
    'senat',
    'depute',
    'loi',
    'decret',
    'arrete',
    'justice',
    'tribunal',
    'administration',
    'fonction publique',
    'collectivite',
    'collectivites',
    'decentralisation',
    'commune',
    'communes',
    'election',
    'elections',
    'referendum',
    'etat',
    'republique',
    'politique',
    'parlement',
    'conseil des ministres',
    'conseil constitutionnel',
    'haute cour',
    'reforme',
    'gouvernance',
    'service public',
  ],
  economie: [
    'economie',
    'economique',
    'finances',
    'finance',
    'budget',
    'budgetaire',
    'fiscal',
    'fiscalite',
    'impot',
    'impots',
    'taxe',
    'taxes',
    'douane',
    'douanes',
    'banque',
    'bancaire',
    'centrale',
    'inflation',
    'pib',
    'croissance',
    'investissement',
    'investissements',
    'commerce',
    'exportation',
    'importation',
    'ariary',
    'monnaie',
    'credit',
    'microfinance',
    'entreprise',
    'entreprises',
    'industrie',
    'industriel',
    'tourisme',
    'agricole',
    'agriculture',
    'production',
    'recolte',
    'prix',
    'marche',
    'emploi',
    'chomage',
    'dette',
    'financement',
    'banque mondiale',
    'fmi',
    'tresor',
    'recettes',
    'depenses',
    'contribution',
    'contributions',
    'tva',
    'entrepreneuriat',
  ],
  geographie: [
    'geographie',
    'regions',
    'region',
    'analamanga',
    'diana',
    'sava',
    'itasy',
    'vakinankaratra',
    'bongolava',
    'sofia',
    'boeny',
    'betsiboka',
    'melaky',
    'alaotra',
    'mangoro',
    'atsinanana',
    'analanjirofo',
    'vatovavy',
    'fitovinany',
    'atsimo',
    'ihorombe',
    'menabe',
    'andrefana',
    'androy',
    'anosy',
    'antananarivo',
    'toamasina',
    'mahajanga',
    'fianarantsoa',
    'toliara',
    'antsiranana',
    'nosy be',
    'sainte marie',
    'cyclone',
    'cyclones',
    'climat',
    'climatique',
    'pluie',
    'pluies',
    'secheresse',
    'inondation',
    'inondations',
    'environnement',
    'forestier',
    'foret',
    'forets',
    'deforestation',
    'riz',
    'riziculture',
    'vanille',
    'girofle',
    'litchi',
    'cacao',
    'cafe',
    'peche',
    'pecheurs',
    'port',
    'ports',
    'route',
    'routes',
    'population',
    'recensement',
    'demographie',
    'fleuve',
    'fleuves',
    'lac',
    'montagne',
    'sol',
    'erosion',
    'littoral',
    'ocean',
    'mer',
    'reserve',
    'parc national',
    'biodiversite',
    'territoire',
  ],
  mathematiques: ['mathematiques', 'statistique', 'statistiques', 'instat', 'probabilite'],
}

const NORMALIZED_KEYWORDS: { subject: ExamSubjectId; keyword: string; pattern: RegExp }[] = []
for (const subject of EXAM_SUBJECT_ORDER) {
  for (const keyword of SUBJECT_KEYWORDS[subject]) {
    const escaped = normalizeTitle(keyword).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+')
    NORMALIZED_KEYWORDS.push({ subject, keyword, pattern: new RegExp(`(?:^|\\s)${escaped}(?:s|x|es)?(?:\\s|$)`) })
  }
}

export interface NewsRelevance {
  subjects: ExamSubjectId[]
  matchedTerms: string[]
}

/** Cherche les mots-clés du programme dans le titre, l'extrait et les catégories. */
export function analyzeNewsRelevance(title: string, excerpt = '', categories: string[] = []): NewsRelevance {
  const text = ` ${normalizeTitle(`${title} ${excerpt} ${categories.join(' ')}`)} `
  const subjects: ExamSubjectId[] = []
  const matchedTerms: string[] = []
  for (const entry of NORMALIZED_KEYWORDS) {
    if (!entry.pattern.test(text)) continue
    if (!subjects.includes(entry.subject)) subjects.push(entry.subject)
    if (!matchedTerms.includes(entry.keyword)) matchedTerms.push(entry.keyword)
  }
  return { subjects, matchedTerms }
}

/** Thème proposé à l'enregistrement d'un article repéré ; « autre » sinon. */
export function suggestedNewsTheme(subjects: ExamSubjectId[]): NewsTheme {
  if (subjects.includes('economie')) return 'economie'
  if (subjects.includes('ordre-general')) return 'institutions'
  if (subjects.includes('geographie')) return 'environnement'
  return 'autre'
}
