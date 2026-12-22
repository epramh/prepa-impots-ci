import { useSyncExternalStore } from 'react'

// Progression stockée dans le navigateur (localStorage). Cette couche isole
// les pages du stockage : plus tard, on pourra la remplacer par des appels au
// Worker ou à une base (compte personnel, synchronisation) sans changer les pages.

const KEY = 'prepa-ci:progress:v1'

export type AttemptMode = 'entrainement' | 'chronometre' | 'examen'

export interface AttemptRecord {
  id: string
  subjectId: string
  chapterId: string | null
  score: number
  total: number
  wrongQuestionIds: string[]
  /** Identifiants de toutes les questions posées (absent pour les anciennes tentatives). */
  questionIds?: string[]
  /** Réponses choisies : identifiant de question → index du choix. */
  answers?: Record<string, number>
  mode?: AttemptMode
  durationSeconds?: number
  createdAt: number
}

export interface ProgressState {
  /** Clé `${subjectId}/${chapterId}` → date (ms) de la dernière marque « étudié ». */
  studiedChapters: Record<string, number>
  attempts: AttemptRecord[]
}

const EMPTY: ProgressState = { studiedChapters: {}, attempts: [] }

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function sanitizeAttempt(value: unknown): AttemptRecord | null {
  if (!isRecord(value)) return null
  if (typeof value.id !== 'string' || typeof value.subjectId !== 'string' || typeof value.createdAt !== 'number') return null
  if (typeof value.score !== 'number' || typeof value.total !== 'number') return null
  const wrongQuestionIds = Array.isArray(value.wrongQuestionIds) ? value.wrongQuestionIds.filter((id): id is string => typeof id === 'string') : []
  const questionIds = Array.isArray(value.questionIds) ? value.questionIds.filter((id): id is string => typeof id === 'string') : undefined
  let answers: Record<string, number> | undefined
  if (isRecord(value.answers)) {
    const entries = Object.entries(value.answers).filter((entry): entry is [string, number] => typeof entry[1] === 'number')
    answers = Object.fromEntries(entries)
  }
  const mode = value.mode === 'entrainement' || value.mode === 'chronometre' || value.mode === 'examen' ? value.mode : undefined
  return {
    id: value.id,
    subjectId: value.subjectId,
    chapterId: typeof value.chapterId === 'string' ? value.chapterId : null,
    score: value.score,
    total: value.total,
    wrongQuestionIds,
    questionIds,
    answers,
    mode,
    durationSeconds: typeof value.durationSeconds === 'number' ? value.durationSeconds : undefined,
    createdAt: value.createdAt,
  }
}

function read(): ProgressState {
  try {
    if (typeof localStorage === 'undefined') return EMPTY
    const raw = localStorage.getItem(KEY)
    if (!raw) return EMPTY
    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed)) return EMPTY
    const studied: Record<string, number> = isRecord(parsed.studiedChapters)
      ? Object.fromEntries(Object.entries(parsed.studiedChapters).filter(([, value]) => typeof value === 'number')) as Record<string, number>
      : {}
    const attempts = Array.isArray(parsed.attempts)
      ? parsed.attempts.map(sanitizeAttempt).filter((attempt): attempt is AttemptRecord => attempt !== null)
      : []
    return { studiedChapters: studied, attempts }
  } catch {
    return EMPTY
  }
}

let state: ProgressState = read()
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function persist(next: ProgressState) {
  state = next
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    /* stockage indisponible : la progression reste en mémoire pour cette session */
  }
  for (const listener of listeners) listener()
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => EMPTY,
  )
}

export function markChapterStudied(subjectId: string, chapterId: string) {
  persist({ ...state, studiedChapters: { ...state.studiedChapters, [`${subjectId}/${chapterId}`]: Date.now() } })
}

export function unmarkChapterStudied(subjectId: string, chapterId: string) {
  const studiedChapters = { ...state.studiedChapters }
  delete studiedChapters[`${subjectId}/${chapterId}`]
  persist({ ...state, studiedChapters })
}

export function recordAttempt(attempt: Omit<AttemptRecord, 'id' | 'createdAt'>) {
  const entry: AttemptRecord = { ...attempt, id: crypto.randomUUID(), createdAt: Date.now() }
  persist({ ...state, attempts: [entry, ...state.attempts].slice(0, 200) })
}

export function resetProgress() {
  persist({ studiedChapters: {}, attempts: [] })
}
