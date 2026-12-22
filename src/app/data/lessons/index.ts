import { ECONOMIE_LESSONS } from './economie'
import { GEOGRAPHIE_LESSONS } from './geographie'
import { MATHEMATIQUES_LESSONS } from './mathematiques'
import { ORDRE_GENERAL_LESSONS } from './ordreGeneral'
import type { StoredLesson } from './types'

export * from './types'

const ALL: StoredLesson[] = [...ORDRE_GENERAL_LESSONS, ...ECONOMIE_LESSONS, ...GEOGRAPHIE_LESSONS, ...MATHEMATIQUES_LESSONS]

/** Cours indexés par clé `${subjectId}/${chapterId}`. */
export const LESSONS: Record<string, StoredLesson> = Object.fromEntries(ALL.map((lesson) => [`${lesson.subjectId}/${lesson.chapterId}`, lesson]))

export function findLesson(subjectId: string | undefined, chapterId: string | undefined): StoredLesson | undefined {
  if (!subjectId || !chapterId) return undefined
  return LESSONS[`${subjectId}/${chapterId}`]
}

export const TOTAL_LESSONS = ALL.length
