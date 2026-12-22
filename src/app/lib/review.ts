import { findQuestion, type QuizQuestion } from '../data/quizzes'
import type { AttemptRecord } from './progress'

// Révision espacée calculée à partir de l’historique des tentatives (aucune
// donnée supplémentaire n’est stockée) :
// - une question ratée est due immédiatement ;
// - une réponse juste fait revenir la question après 1, 3, 7 puis 16 jours ;
// - une nouvelle erreur ramène la question immédiatement, avec une série remise à zéro.

export const REVIEW_INTERVALS_DAYS = [1, 3, 7, 16] as const

const DAY_MS = 86_400_000

export interface ReviewEntry {
  question: QuizQuestion
  /** Date de la dernière erreur sur cette question. */
  lastWrongAt: number
  /** Résultat de la dernière réponse donnée à cette question. */
  lastOutcome: 'wrong' | 'correct'
  /** Date (ms) à partir de laquelle la question est à revoir. */
  dueAt: number
  /** Nombre de réponses justes consécutives depuis la dernière erreur. */
  streak: number
  /** Dernière réponse fausse choisie, si elle a été enregistrée. */
  lastAnswer: number | null
}

interface InternalState {
  lastWrongAt: number
  lastOutcome: 'wrong' | 'correct'
  dueAt: number
  streak: number
  lastAnswer: number | null
}

export function buildReviewQueue(attempts: AttemptRecord[], now = Date.now()): ReviewEntry[] {
  const sorted = [...attempts].sort((a, b) => a.createdAt - b.createdAt)
  const states = new Map<string, InternalState>()

  for (const attempt of sorted) {
    const wrong = new Set(attempt.wrongQuestionIds ?? [])
    const ids = Array.isArray(attempt.questionIds) && attempt.questionIds.length > 0 ? attempt.questionIds : attempt.wrongQuestionIds ?? []
    for (const questionId of ids) {
      if (!findQuestion(questionId)) continue
      const isWrong = wrong.has(questionId)
      const previous = states.get(questionId)
      if (isWrong) {
        const answer = attempt.answers ? attempt.answers[questionId] : undefined
        states.set(questionId, {
          lastWrongAt: attempt.createdAt,
          lastOutcome: 'wrong',
          dueAt: attempt.createdAt,
          streak: 0,
          lastAnswer: typeof answer === 'number' ? answer : previous?.lastAnswer ?? null,
        })
      } else if (previous) {
        const streak = previous.streak + 1
        const days = REVIEW_INTERVALS_DAYS[Math.min(streak - 1, REVIEW_INTERVALS_DAYS.length - 1)]
        states.set(questionId, {
          ...previous,
          lastOutcome: 'correct',
          streak,
          dueAt: attempt.createdAt + days * DAY_MS,
        })
      }
    }
  }

  const entries: ReviewEntry[] = []
  for (const [questionId, item] of states) {
    const question = findQuestion(questionId)
    if (question) entries.push({ question, ...item })
  }

  return entries.sort((a, b) => {
    const aDue = a.dueAt <= now ? 0 : 1
    const bDue = b.dueAt <= now ? 0 : 1
    if (aDue !== bDue) return aDue - bDue
    return a.dueAt - b.dueAt || b.lastWrongAt - a.lastWrongAt
  })
}

export function isReviewDue(entry: ReviewEntry, now = Date.now()): boolean {
  return entry.dueAt <= now
}
