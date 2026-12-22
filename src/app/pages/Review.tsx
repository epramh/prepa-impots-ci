import { RotateCcw } from 'lucide-react'
import { Link } from 'react-router'

import { Badge, Card, EmptyState, PageHeader } from '../components/ui'
import { QUIZ_BASIS_LABEL } from '../data/quizzes'
import { findSubject } from '../data/curriculum'
import { cx } from '../lib/cx'
import { formatDate, formatDateTime } from '../lib/format'
import { useProgress } from '../lib/progress'
import { REVIEW_INTERVALS_DAYS, buildReviewQueue, type ReviewEntry } from '../lib/review'

const LETTERS = 'ABCDEFGH'

function ReviewCard({ entry, now }: { entry: ReviewEntry; now: number }) {
  const { question } = entry
  const subject = findSubject(question.subjectId)
  const due = entry.dueAt <= now
  const given = entry.lastOutcome === 'wrong' ? entry.lastAnswer : null
  return (
    <li>
      <Card className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="accent">{subject?.shortName ?? 'Matière'}</Badge>
          {due ? (
            <Badge tone="warning" dot>
              À revoir maintenant
            </Badge>
          ) : (
            <Badge tone="info">Prochaine révision : {formatDate(entry.dueAt)}</Badge>
          )}
          <span className="text-[12px] text-faint">Dernière erreur : {formatDateTime(entry.lastWrongAt)}</span>
        </div>

        <p className="mt-3 text-[14px] font-medium leading-relaxed">{question.prompt}</p>

        <ul className="mt-3 space-y-1.5">
          {question.choices.map((choice, choiceIndex) => {
            const isRight = choiceIndex === question.correctIndex
            const isGiven = given === choiceIndex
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

        {entry.lastOutcome === 'wrong' && given === null && (
          <p className="mt-2 text-[12px] text-faint">Votre réponse n’a pas été enregistrée pour cette erreur.</p>
        )}

        <div className="mt-3 rounded-tile bg-accent-soft px-4 py-3">
          <p className="text-[12px] font-semibold uppercase tracking-wide text-accent">Correction expliquée</p>
          <p className="mt-1 text-[13.5px] leading-relaxed">{question.explanation}</p>
          <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted">{QUIZ_BASIS_LABEL[question.basis ?? 'pedagogique']}.</p>
        </div>
      </Card>
    </li>
  )
}

export function Review() {
  const progress = useProgress()
  const now = Date.now()
  const entries = buildReviewQueue(progress.attempts, now)
  const due = entries.filter((entry) => entry.dueAt <= now)
  const upcoming = entries.filter((entry) => entry.dueAt > now)
  const nextReviewAt = upcoming.map((entry) => entry.dueAt).sort((a, b) => a - b)[0]

  const dueBySubject = new Map<string, number>()
  for (const entry of due) {
    dueBySubject.set(entry.question.subjectId, (dueBySubject.get(entry.question.subjectId) ?? 0) + 1)
  }

  return (
    <div>
      <PageHeader title="À revoir" subtitle="Questions ratées aux QCM, correction expliquée et révision espacée." />

      <div className="mt-5 grid gap-3 lg:grid-cols-[1.45fr_1fr]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[14px] font-semibold">Questions à revoir</h2>
            <span className="text-[12.5px] text-faint">
              {entries.length} question{entries.length > 1 ? 's' : ''} suivie{entries.length > 1 ? 's' : ''} · {due.length} à revoir maintenant
            </span>
          </div>

          {entries.length === 0 ? (
            <Card className="mt-3">
              <EmptyState
                icon={<RotateCcw />}
                title="Rien à revoir pour l’instant"
                description="Les questions ratées aux QCM apparaîtront ici avec leur correction expliquée. Faites un QCM depuis une matière pour commencer."
                action={
                  <Link
                    to="/"
                    className="inline-flex h-9 items-center gap-1.5 rounded-control border border-line-strong bg-surface px-3.5 text-[13.5px] font-medium transition-colors hover:bg-surface-2"
                  >
                    Choisir une matière
                  </Link>
                }
              />
            </Card>
          ) : (
            <ul className="mt-3 space-y-3">
              {entries.map((entry) => (
                <ReviewCard key={entry.question.id} entry={entry} now={now} />
              ))}
            </ul>
          )}
        </div>

        <div className="min-w-0 space-y-3">
          <Card className="p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold">Révision espacée</h2>
              <Badge tone="success" dot>
                Active
              </Badge>
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-muted">
              Chaque question ratée est enregistrée avec sa correction. Elle reste à revoir tant que vous n’y répondez pas juste.
              Après une réponse juste, elle revient après {REVIEW_INTERVALS_DAYS.slice(0, -1).join(', ')} puis{' '}
              {REVIEW_INTERVALS_DAYS[REVIEW_INTERVALS_DAYS.length - 1]} jours. Une nouvelle erreur la ramène tout de suite.
            </p>

            {dueBySubject.size > 0 ? (
              <>
                <p className="mt-4 text-[12px] font-semibold uppercase tracking-wide text-faint">Réviser maintenant</p>
                <div className="mt-2 space-y-2">
                  {[...dueBySubject.entries()].map(([subjectId, count]) => {
                    const subject = findSubject(subjectId)
                    if (!subject) return null
                    return (
                      <Link
                        key={subjectId}
                        to={`/matieres/${subjectId}/qcm?revision=1`}
                        className="flex h-9 items-center justify-between gap-2 rounded-control bg-accent px-3.5 text-[13.5px] font-medium text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.15)] transition-colors hover:bg-accent-deep"
                      >
                        <span className="truncate">Réviser — {subject.shortName}</span>
                        <span className="shrink-0 rounded-[8px] bg-white/15 px-2 text-[12px] tabular-nums">{count}</span>
                      </Link>
                    )
                  })}
                </div>
                <p className="mt-2 text-[12px] leading-relaxed text-faint">
                  Ouvre un QCM en mode entraînement, sur les seules questions à revoir de la matière.
                </p>
              </>
            ) : (
              <p className="mt-3 text-[12.5px] leading-relaxed text-faint">
                {nextReviewAt
                  ? `Aucune question due maintenant. Prochaine révision le ${formatDate(nextReviewAt)}.`
                  : 'Aucune question à revoir pour l’instant.'}
              </p>
            )}
          </Card>

          <Card className="p-5">
            <h2 className="text-[14px] font-semibold">Comment les erreurs arrivent ici</h2>
            <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-muted">
              <li>· Une réponse fausse ou sans réponse dans un QCM ajoute la question à cette liste.</li>
              <li>· La réponse que vous aviez choisie est conservée pour comparer avec la bonne réponse.</li>
              <li>· Une réponse juste dans un QCM ou dans une révision fait avancer la question dans le calendrier.</li>
            </ul>
            <p className="mt-3 text-[12px] leading-relaxed text-faint">
              Les erreurs sont enregistrées dans ce navigateur, avec les tentatives des matières.
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
