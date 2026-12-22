// Types des cours et fiches de révision.
//
// Deux natures de contenu sont distinguées :
// - « pedagogique » : explication rédigée pour l’application, sans valeur officielle ;
// - « a_verifier » : point qui dépend d’un texte ou d’une donnée officielle non fournie.

export type ContentKind = 'pedagogique' | 'a_verifier'

export const KIND_LABEL: Record<ContentKind, string> = {
  pedagogique: 'Explication pédagogique',
  a_verifier: 'À vérifier dans les sources officielles',
}

export interface LessonSection {
  title: string
  kind: ContentKind
  paragraphs: string[]
  bullets?: string[]
}

export interface RecallQuestion {
  question: string
  answer: string
}

/**
 * Source citée pour un chapitre.
 * - `url` : portail officiel identifié, ouvert dans un nouvel onglet ;
 * - `provided` : document officiel fourni par le candidat (sans URL publique) ;
 * - ni l’un ni l’autre : document non fourni, affiché avec le badge « Non fourni ».
 */
export interface SourceLink {
  label: string
  url?: string
  provided?: boolean
  note: string
}

export interface ChapterLesson {
  objective: string
  sections: LessonSection[]
  keyPoints: string[]
  fiche: string[]
  recall: RecallQuestion[]
  sources: SourceLink[]
}

export interface StoredLesson extends ChapterLesson {
  subjectId: string
  chapterId: string
}

/** Rappel générique sur un document officiel non fourni. */
export const PENDING_DOCUMENT_NOTE = 'Document non fourni à ce jour : la référence précise reste à obtenir et à contrôler.'
