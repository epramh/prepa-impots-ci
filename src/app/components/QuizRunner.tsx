import { CheckCircle2, ChevronLeft, ChevronRight, Clock, RotateCcw, XCircle } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

import { EXAM_RULES, findSubject } from '../data/curriculum'
import { QUIZ_BASIS_LABEL, type QuizQuestion } from '../data/quizzes'
import { cx } from '../lib/cx'
import { computeExamScore, formatCoefficient, formatNote, formatPoints } from '../lib/exam'
import { formatDuration } from '../lib/format'
import { recordAttempt, type AttemptMode } from '../lib/progress'
import { Badge, Button, Card, Dialog, ProgressBar } from './ui'

export type QuizRunMode = AttemptMode

const LETTERS = 'ABCDEFGH'
const EXAM_WARNING_SECONDS = 300

const MODE_BADGE: Record<QuizRunMode, { label: string; tone: 'accent' | 'info' | 'warning' }> = {
  entrainement: { label: 'Mode entraînement', tone: 'accent' },
  chronometre: { label: 'Mode chronométré', tone: 'info' },
  examen: { label: 'Examen blanc', tone: 'warning' },
}

function formatClock(totalSeconds: number): string {
  const seconds = Math.max(0, Math.floor(totalSeconds))
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

export interface QuizRunnerProps {
  title: string
  subtitle?: string
  questions: QuizQuestion[]
  mode: QuizRunMode
  subjectId: string
  /**
   * Durée du chronomètre, en secondes.
   * - `chronometre` : durée indicative (1 minute par question) ;
   * - `examen` : durée officielle de l’épreuve (`subject.durationMinutes`).
   */
  timeLimitSeconds?: number
  exitLabel: string
  onExit: () => void
  onRestart: () => void
}

export function QuizRunner({
  title,
  subtitle,
  questions,
  mode,
  subjectId,
  timeLimitSeconds,
  exitLabel,
  onExit,
  onRestart,
}: QuizRunnerProps) {
  const timeLimit = mode === 'entrainement' ? 0 : Math.max(60, timeLimitSeconds ?? questions.length * 60)
  const examSubject = mode === 'examen' ? findSubject(subjectId) : undefined
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [validated, setValidated] = useState<Record<string, boolean>>({})
  const [index, setIndex] = useState(0)
  const [finished, setFinished] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [remaining, setRemaining] = useState(timeLimit)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [exitConfirmOpen, setExitConfirmOpen] = useState(false)

  const startedAt = useRef(Date.now())
  const recorded = useRef(false)
  const answersRef = useRef(answers)
  const questionsRef = useRef(questions)

  useEffect(() => {
    answersRef.current = answers
  }, [answers])

  useEffect(() => {
    questionsRef.current = questions
  }, [questions])

  const finish = useCallback(
    (attemptMode: QuizRunMode) => {
      if (recorded.current) return
      recorded.current = true
      const list = questionsRef.current
      const given = answersRef.current
      const wrong = list.filter((question) => given[question.id] !== question.correctIndex).map((question) => question.id)
      const spent = Math.round((Date.now() - startedAt.current) / 1000)
      recordAttempt({
        subjectId,
        chapterId: null,
        score: list.length - wrong.length,
        total: list.length,
        wrongQuestionIds: wrong,
        questionIds: list.map((question) => question.id),
        answers: { ...given },
        mode: attemptMode,
        durationSeconds: spent,
      })
      setElapsed(spent)
      setConfirmOpen(false)
      setExitConfirmOpen(false)
      setFinished(true)
    },
    [subjectId],
  )

  // Chronomètre (mode chronométré et examen blanc) : le temps restant est recalculé depuis l’échéance.
  useEffect(() => {
    if (mode === 'entrainement' || finished) return
    const deadline = startedAt.current + timeLimit * 1000
    const tick = () => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
      setRemaining(left)
      if (left <= 0) finish(mode)
    }
    tick()
    const timer = window.setInterval(tick, 1000)
    return () => window.clearInterval(timer)
  }, [mode, finished, timeLimit, finish])

  const total = questions.length
  const answeredCount = questions.filter((question) => answers[question.id] !== undefined).length

  // ---- Écran de résultat et correction expliquée ----
  if (finished) {
    const wrongCount = questions.filter((question) => answers[question.id] !== question.correctIndex).length
    const score = total - wrongCount
    const percent = total > 0 ? Math.round((score / total) * 100) : 0
    const examResult = mode === 'examen' && examSubject ? computeExamScore(score, total, examSubject.coefficient) : null
    return (
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            {subtitle && <p className="text-[12.5px] text-faint">{subtitle}</p>}
            <h1 className="text-[22px] font-semibold tracking-[-0.02em]">{title}</h1>
          </div>
          <Badge tone={MODE_BADGE[mode].tone}>{MODE_BADGE[mode].label}</Badge>
        </div>

        <Card className="mt-5 p-5">
          <p className="text-[12px] font-semibold uppercase tracking-wide text-faint">
            {examResult ? 'Note de l’examen blanc' : 'Résultat'}
          </p>

          {examResult ? (
            <>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <p className="text-[34px] font-bold tabular-nums leading-none">{formatNote(examResult.note)}</p>
                <p className="text-[15px] font-medium text-muted">/ {EXAM_RULES.noteMax}</p>
                <Badge tone={examResult.eliminated ? 'danger' : 'success'}>
                  {examResult.eliminated ? 'Note éliminatoire' : 'Note non éliminatoire'}
                </Badge>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3 rounded-tile bg-surface-2 p-3 sm:grid-cols-3">
                <div>
                  <dt className="text-[11.5px] font-semibold uppercase tracking-wide text-faint">Bonnes réponses</dt>
                  <dd className="mt-1 text-[13.5px] font-medium tabular-nums">
                    {score} / {total}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11.5px] font-semibold uppercase tracking-wide text-faint">Coefficient</dt>
                  <dd className="mt-1 text-[13.5px] font-medium tabular-nums">{formatCoefficient(examResult.coefficient)}</dd>
                </div>
                <div>
                  <dt className="text-[11.5px] font-semibold uppercase tracking-wide text-faint">Points obtenus</dt>
                  <dd className="mt-1 text-[13.5px] font-medium tabular-nums">
                    {formatPoints(examResult.points)} / {formatPoints(examResult.coefficient * EXAM_RULES.noteMax)}
                  </dd>
                </div>
              </dl>

              <p className="mt-3 text-[13px] leading-relaxed text-muted">
                {examResult.eliminated
                  ? `Avis de concours, article 8 : toute note inférieure à ${String(EXAM_RULES.eliminatoryNote).padStart(2, '0')} sur ${EXAM_RULES.noteMax} à l’une des épreuves est éliminatoire.`
                  : `Note non éliminatoire. L’admission dépend aussi du total des quatre épreuves : au moins ${EXAM_RULES.admissionPoints} sur ${EXAM_RULES.totalPoints} points après application des coefficients (avis, article 8). Le total est suivi sur la page Examens blancs.`}
              </p>

              <p className="mt-2 text-[12.5px] leading-relaxed text-faint">
                {wrongCount > 0
                  ? `${wrongCount} erreur${wrongCount > 1 ? 's' : ''} enregistrée${wrongCount > 1 ? 's' : ''} dans « À revoir »`
                  : 'Aucune erreur, toutes les réponses sont justes'}
                {' · '}temps utilisé : {formatClock(elapsed)} sur {formatClock(timeLimit)}
                {elapsed >= timeLimit ? ' · temps écoulé, épreuve terminée automatiquement' : ''}.
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-faint">
                Note simulée à partir des bonnes réponses du QCM. L’épreuve officielle est une épreuve écrite.
              </p>
            </>
          ) : (
            <>
              <p className="mt-1 text-[32px] font-bold tabular-nums leading-none">
                {score} / {total}
              </p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                {percent} % de bonnes réponses
                {wrongCount > 0
                  ? ` · ${wrongCount} erreur${wrongCount > 1 ? 's' : ''} enregistrée${wrongCount > 1 ? 's' : ''} dans « À revoir »`
                  : ' · aucune erreur, toutes les réponses sont justes'}
                {mode === 'chronometre' ? ` · temps utilisé : ${formatClock(elapsed)}` : ''}
              </p>
            </>
          )}

          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="primary" onClick={onRestart}>
              <RotateCcw />
              Recommencer
            </Button>
            <Button onClick={onExit}>{exitLabel}</Button>
          </div>
        </Card>

        <h2 className="mt-7 text-[15px] font-semibold">Correction expliquée</h2>
        <ol className="mt-3 space-y-3">
          {questions.map((question, questionIndex) => {
            const given = answers[question.id]
            const correct = given === question.correctIndex
            return (
              <li key={question.id}>
                <Card className="p-4 sm:p-5">
                  <div className="flex items-start gap-2.5">
                    {correct ? (
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
                    ) : (
                      <XCircle className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-[14px] font-medium leading-relaxed">
                        {questionIndex + 1}. {question.prompt}
                      </p>
                      <ul className="mt-3 space-y-1.5">
                        {question.choices.map((choice, choiceIndex) => {
                          const isRight = choiceIndex === question.correctIndex
                          const isGiven = choiceIndex === given
                          return (
                            <li
                              key={choiceIndex}
                              className={cx(
                                'flex flex-wrap items-start gap-2 rounded-tile px-3 py-2 text-[13.5px] leading-relaxed',
                                isRight && 'bg-success-soft text-fg',
                                !isRight && isGiven && 'bg-danger-soft text-fg',
                                !isRight && !isGiven && 'text-muted',
                              )}
                            >
                              <span className="font-semibold">{LETTERS[choiceIndex]}.</span>
                              <span className="min-w-0 flex-1">{choice}</span>
                              {isRight && (
                                <Badge tone="success" className="shrink-0">
                                  Bonne réponse
                                </Badge>
                              )}
                              {isGiven && !isRight && (
                                <Badge tone="danger" className="shrink-0">
                                  Votre réponse
                                </Badge>
                              )}
                            </li>
                          )
                        })}
                      </ul>
                      {given === undefined && <p className="mt-2 text-[12.5px] text-faint">Sans réponse.</p>}
                      <div className="mt-3 rounded-tile bg-accent-soft px-4 py-3">
                        <p className="text-[12px] font-semibold uppercase tracking-wide text-accent">Explication</p>
                        <p className="mt-1 text-[13.5px] leading-relaxed">{question.explanation}</p>
                        <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">{QUIZ_BASIS_LABEL[question.basis ?? 'pedagogique']}.</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </li>
            )
          })}
        </ol>
      </div>
    )
  }

  // ---- Écran de question ----
  const current = questions[index]
  const selected = current ? answers[current.id] : undefined
  const isValidated = current ? !!validated[current.id] : false
  const isCorrect = current ? selected === current.correctIndex : false
  const showFeedback = mode === 'entrainement' && isValidated
  const progressValue =
    mode === 'entrainement'
      ? total > 0
        ? ((index + (isValidated ? 1 : 0)) / total) * 100
        : 0
      : total > 0
        ? (answeredCount / total) * 100
        : 0

  if (!current) return null

  const selectChoice = (choiceIndex: number) => {
    if (showFeedback) return
    setAnswers((previous) => ({ ...previous, [current.id]: choiceIndex }))
  }

  const validate = () => {
    if (selected === undefined) return
    setValidated((previous) => ({ ...previous, [current.id]: true }))
  }

  const goNext = () => {
    if (index + 1 < total) setIndex(index + 1)
    else finish('entrainement')
  }

  const requestFinish = () => {
    if (mode === 'examen' || answeredCount < total) setConfirmOpen(true)
    else finish(mode)
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          {subtitle && <p className="text-[12.5px] text-faint">{subtitle}</p>}
          <h1 className="text-[22px] font-semibold tracking-[-0.02em]">{title}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={MODE_BADGE[mode].tone}>{MODE_BADGE[mode].label}</Badge>
          {mode !== 'entrainement' && (
            <span
              role="timer"
              aria-label="Temps restant"
              className={cx(
                'inline-flex h-8 items-center gap-1.5 rounded-tile px-2.5 text-[13px] font-semibold tabular-nums',
                remaining <= 60
                  ? 'bg-danger-soft text-danger'
                  : remaining <= EXAM_WARNING_SECONDS
                    ? 'bg-warning-soft text-warning'
                    : 'bg-surface-2 text-fg',
              )}
            >
              <Clock className="size-4" aria-hidden />
              {formatClock(remaining)}
            </span>
          )}
        </div>
      </div>

      {mode === 'chronometre' && (
        <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
          Durée indicative : 1 minute par question. Elle est pédagogique et ne correspond pas à la durée officielle de l’épreuve, qui est utilisée pour les examens blancs.
        </p>
      )}

      {mode === 'examen' && examSubject && (
        <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
          Durée officielle : {formatDuration(examSubject.durationMinutes)} · coefficient {formatCoefficient(examSubject.coefficient)} (avis de concours, article 8). Examen blanc sous forme de QCM : la note est calculée sur la part de bonnes réponses.
          {remaining > 0 && remaining <= EXAM_WARNING_SECONDS && (
            <span className="font-semibold text-warning"> Il reste moins de {EXAM_WARNING_SECONDS / 60} minutes.</span>
          )}
        </p>
      )}

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-[13px] font-medium text-muted">
          Question {index + 1} sur {total}
        </p>
        {mode !== 'entrainement' && (
          <p className="text-[12.5px] text-faint">
            {answeredCount} réponse{answeredCount > 1 ? 's' : ''} sur {total}
          </p>
        )}
      </div>
      <ProgressBar value={progressValue} className="mt-2" label={mode === 'examen' ? 'Progression de l’épreuve' : 'Progression du QCM'} />

      <Card className="mt-4 p-5">
        <h2 className="text-[16px] font-semibold leading-snug">
          {index + 1}. {current.prompt}
        </h2>
        <div className="mt-4 space-y-2" role="radiogroup" aria-label="Choix de réponse">
          {current.choices.map((choice, choiceIndex) => {
            const isSelected = selected === choiceIndex
            const isRight = choiceIndex === current.correctIndex
            const dimmed = showFeedback && !isRight && !isSelected
            return (
              <button
                key={choiceIndex}
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={showFeedback}
                onClick={() => selectChoice(choiceIndex)}
                className={cx(
                  'flex w-full items-start gap-3 rounded-tile border px-3.5 py-3 text-left text-[13.5px] leading-relaxed transition-colors',
                  showFeedback
                    ? isRight
                      ? 'border-success/40 bg-success-soft'
                      : isSelected
                        ? 'border-danger/40 bg-danger-soft'
                        : 'border-line bg-surface'
                    : isSelected
                      ? 'border-accent bg-accent-soft text-fg'
                      : 'border-line-strong bg-surface hover:bg-surface-2',
                  showFeedback && 'cursor-default',
                  dimmed && 'text-muted',
                )}
              >
                <span
                  className={cx(
                    'grid size-6 shrink-0 place-items-center rounded-[8px] text-[12px] font-semibold',
                    showFeedback && isRight
                      ? 'bg-success text-white'
                      : showFeedback && isSelected && !isRight
                        ? 'bg-danger text-white'
                        : isSelected
                          ? 'bg-accent text-white'
                          : 'bg-surface-2 text-muted',
                  )}
                >
                  {LETTERS[choiceIndex]}
                </span>
                <span className="min-w-0 flex-1">{choice}</span>
                {showFeedback && isRight && (
                  <Badge tone="success" className="shrink-0">
                    Bonne réponse
                  </Badge>
                )}
                {showFeedback && isSelected && !isRight && (
                  <Badge tone="danger" className="shrink-0">
                    Votre réponse
                  </Badge>
                )}
              </button>
            )
          })}
        </div>

        {showFeedback && (
          <div className={cx('mt-4 rounded-tile px-4 py-3', isCorrect ? 'bg-success-soft' : 'bg-danger-soft')}>
            <p className={cx('text-[13px] font-semibold', isCorrect ? 'text-success' : 'text-danger')}>
              {isCorrect ? 'Bonne réponse.' : 'Réponse incorrecte.'}
            </p>
            <p className="mt-1 text-[13.5px] leading-relaxed text-fg">{current.explanation}</p>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">{QUIZ_BASIS_LABEL[current.basis ?? 'pedagogique']}.</p>
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          {mode === 'entrainement' ? (
            <>
              <Button variant="ghost" onClick={onExit}>
                {exitLabel}
              </Button>
              {!isValidated ? (
                <Button variant="primary" disabled={selected === undefined} onClick={validate}>
                  Valider ma réponse
                </Button>
              ) : (
                <Button variant="primary" onClick={goNext}>
                  {index + 1 < total ? (
                    <>
                      Question suivante
                      <ChevronRight />
                    </>
                  ) : (
                    'Voir le résultat'
                  )}
                </Button>
              )}
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-2">
                {mode === 'examen' && (
                  <Button variant="ghost" onClick={() => setExitConfirmOpen(true)}>
                    {exitLabel}
                  </Button>
                )}
                <Button onClick={() => setIndex((value) => Math.max(0, value - 1))} disabled={index === 0}>
                  <ChevronLeft />
                  Précédent
                </Button>
                <Button onClick={() => setIndex((value) => Math.min(total - 1, value + 1))} disabled={index === total - 1}>
                  Suivant
                  <ChevronRight />
                </Button>
              </div>
              <Button variant="primary" onClick={requestFinish}>
                {mode === 'examen' ? 'Terminer l’épreuve' : 'Terminer le QCM'}
              </Button>
            </>
          )}
        </div>
      </Card>

      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title={mode === 'examen' ? 'Terminer l’épreuve ?' : 'Terminer le QCM ?'}
        description={
          answeredCount < total
            ? `${total - answeredCount} question${total - answeredCount > 1 ? 's' : ''} sans réponse.`
            : `Vous avez répondu aux ${total} questions.`
        }
        width={440}
        footer={
          <>
            <Button onClick={() => setConfirmOpen(false)}>Continuer</Button>
            <Button variant="primary" onClick={() => finish(mode)}>
              Terminer et voir le résultat
            </Button>
          </>
        }
      >
        <p className="text-[13.5px] leading-relaxed text-muted">
          {answeredCount < total
            ? 'Les questions sans réponse comptent comme des erreurs. Vous pouvez revenir en arrière avant de terminer.'
            : mode === 'examen'
              ? 'Après validation, la note de l’examen blanc est calculée et la tentative est enregistrée.'
              : 'Après validation, le résultat et la correction expliquée s’affichent.'}
        </p>
      </Dialog>

      <Dialog
        open={exitConfirmOpen}
        onClose={() => setExitConfirmOpen(false)}
        title="Quitter l’épreuve ?"
        description="La tentative en cours ne sera pas enregistrée."
        width={420}
        footer={
          <>
            <Button onClick={() => setExitConfirmOpen(false)}>Continuer l’épreuve</Button>
            <Button
              variant="danger"
              onClick={() => {
                setExitConfirmOpen(false)
                onExit()
              }}
            >
              Quitter
            </Button>
          </>
        }
      >
        <p className="text-[13.5px] leading-relaxed text-muted">
          Le temps continue de s’écouler tant que cette fenêtre est ouverte. Pour enregistrer une note, répondez aux questions puis choisissez « Terminer l’épreuve ».
        </p>
      </Dialog>
    </div>
  )
}
