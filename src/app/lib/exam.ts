import { EXAM_RULES, SUBJECTS, type Subject } from '../data/curriculum'
import type { AttemptRecord } from './progress'

// Calculs des examens blancs fondés sur l’avis de concours (article 8) :
// - note sur 20 : bonnes réponses / questions × 20 ;
// - points : note × coefficient (02 pour chaque épreuve) ;
// - note inférieure à 07/20 : éliminatoire ;
// - admission : au moins 96/160 points sur les quatre épreuves, sans note éliminatoire.
//
// La note est une simulation calculée sur des QCM : l’épreuve officielle est écrite.

export function roundTo(value: number, digits = 2): number {
  const factor = 10 ** digits
  return Math.round((value + Number.EPSILON) * factor) / factor
}

const decimalFormat = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export function formatNote(note: number): string {
  return decimalFormat.format(note)
}

export function formatPoints(points: number): string {
  return decimalFormat.format(points)
}

/** Coefficient affiché sur deux chiffres, comme dans l’avis (« 02 »). */
export function formatCoefficient(coefficient: number): string {
  return String(coefficient).padStart(2, '0')
}

export interface ExamScore {
  score: number
  total: number
  /** Note sur 20, arrondie au centième. */
  note: number
  coefficient: number
  /** Note × coefficient, arrondi au centième. */
  points: number
  /** Vrai si la note est strictement inférieure au seuil éliminatoire (07/20). */
  eliminated: boolean
}

export function computeExamScore(score: number, total: number, coefficient: number): ExamScore {
  const note = total > 0 ? roundTo((score / total) * EXAM_RULES.noteMax) : 0
  const points = roundTo(note * coefficient)
  return { score, total, note, coefficient, points, eliminated: note < EXAM_RULES.eliminatoryNote }
}

export interface ExamSummaryRow {
  subject: Subject
  attempt: AttemptRecord | null
  score: ExamScore | null
}

export interface ExamSummary {
  /** Dernier examen blanc de chaque matière, dans l’ordre des matières. */
  rows: ExamSummaryRow[]
  doneCount: number
  totalPoints: number
  doneMaxPoints: number
  complete: boolean
  anyEliminated: boolean
  /** null tant que les quatre épreuves ne sont pas passées. */
  admitted: boolean | null
}

export function buildExamSummary(attempts: AttemptRecord[]): ExamSummary {
  const latest = new Map<string, AttemptRecord>()
  for (const attempt of attempts) {
    if (attempt.mode !== 'examen') continue
    const previous = latest.get(attempt.subjectId)
    if (!previous || attempt.createdAt > previous.createdAt) latest.set(attempt.subjectId, attempt)
  }

  const rows: ExamSummaryRow[] = SUBJECTS.map((subject) => {
    const attempt = latest.get(subject.id) ?? null
    const score = attempt ? computeExamScore(attempt.score, attempt.total, subject.coefficient) : null
    return { subject, attempt, score }
  })

  const done = rows.filter((row): row is ExamSummaryRow & { score: ExamScore } => row.score !== null)
  const totalPoints = roundTo(done.reduce((sum, row) => sum + row.score.points, 0))
  const doneMaxPoints = roundTo(done.reduce((sum, row) => sum + row.subject.coefficient * EXAM_RULES.noteMax, 0))
  const complete = done.length === SUBJECTS.length
  const anyEliminated = done.some((row) => row.score.eliminated)
  const admitted = complete ? !anyEliminated && totalPoints >= EXAM_RULES.admissionPoints : null

  return { rows, doneCount: done.length, totalPoints, doneMaxPoints, complete, anyEliminated, admitted }
}
