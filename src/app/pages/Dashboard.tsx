import { ArrowRight, BookOpen, ChevronRight, Clock } from 'lucide-react'
import { Link } from 'react-router'

import { VerificationNotice } from '../components/Notice'
import { SubjectGlyph } from '../components/SubjectGlyph'
import { Card, PageHeader, ProgressBar } from '../components/ui'
import { ALL_CHAPTERS, SUBJECTS, TOTAL_CHAPTERS, chapterKey, findSubject } from '../data/curriculum'
import { formatDate, formatDuration } from '../lib/format'
import { useProgress } from '../lib/progress'
import { buildReviewQueue } from '../lib/review'

export function Dashboard() {
  const progress = useProgress()
  const studiedKeys = new Set(Object.keys(progress.studiedChapters).filter((key) => ALL_CHAPTERS.some((entry) => entry.key === key)))
  const studiedCount = studiedKeys.size
  const remainingCount = TOTAL_CHAPTERS - studiedCount
  const globalPercent = TOTAL_CHAPTERS ? Math.round((studiedCount / TOTAL_CHAPTERS) * 100) : 0
  const nextEntry = ALL_CHAPTERS.find((entry) => !studiedKeys.has(entry.key))
  const questionsAnswered = progress.attempts.reduce((sum, attempt) => sum + attempt.total, 0)
  const wrongCount = progress.attempts.reduce((sum, attempt) => sum + attempt.wrongQuestionIds.length, 0)
  const recentErrors = progress.attempts.filter((attempt) => attempt.wrongQuestionIds.length > 0).slice(0, 4)
  const now = Date.now()
  const reviewEntries = buildReviewQueue(progress.attempts, now)
  const dueReviewCount = reviewEntries.filter((entry) => entry.dueAt <= now).length
  const nextReviewAt = reviewEntries
    .filter((entry) => entry.dueAt > now)
    .map((entry) => entry.dueAt)
    .sort((a, b) => a - b)[0]
  const attemptCount = progress.attempts.length

  const stats = [
    { label: 'Progression globale', value: `${globalPercent} %`, detail: `${studiedCount} chapitre${studiedCount > 1 ? 's' : ''} sur ${TOTAL_CHAPTERS}` },
    { label: 'Chapitres restants', value: `${remainingCount}`, detail: `sur ${TOTAL_CHAPTERS} chapitres de travail` },
    { label: 'Questions QCM traitées', value: `${questionsAnswered}`, detail: `${attemptCount} tentative${attemptCount > 1 ? 's' : ''} enregistrée${attemptCount > 1 ? 's' : ''}` },
    { label: 'Erreurs à revoir', value: `${wrongCount}`, detail: 'en attente de révision' },
  ]

  return (
    <div>
      <PageHeader
        title="Tableau de bord"
        subtitle="Concours direct externe — Agent des impôts, option CI (Contributions indirectes)"
      />

      <VerificationNotice title="Documents officiels intégrés — détails à vérifier" className="mt-5">
        Programme limitatif (annexe A), avis de concours (article 8 : durées, coefficients, règles d’admission) et programme de
        3ème (RAPS 2024-2025) intégrés. Les chapitres suivent le programme officiel ; les textes et données de détail non
        fournis restent marqués « À vérifier ».
      </VerificationNotice>

      <Link
        to={nextEntry ? `/matieres/${nextEntry.subject.id}/${nextEntry.chapter.id}` : '/'}
        className="group mt-5 flex items-center gap-4 rounded-card bg-fg p-5 text-bg shadow-float transition-transform hover:-translate-y-0.5 sm:gap-5 sm:p-6"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-[16px] bg-accent text-white">
          <BookOpen className="size-5" aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[12.5px] text-bg/65">Continuer mes révisions</span>
          <span className="mt-0.5 block text-[17px] font-semibold leading-snug">
            {nextEntry ? nextEntry.chapter.title : 'Revenir au tableau de bord'}
          </span>
          <span className="mt-0.5 block text-[13px] text-bg/65">
            {nextEntry ? `${nextEntry.subject.shortName} · ` : ''}
            {studiedCount === 0
              ? 'aucun chapitre étudié pour l’instant'
              : `${studiedCount} chapitre${studiedCount > 1 ? 's' : ''} sur ${TOTAL_CHAPTERS} étudié${studiedCount > 1 ? 's' : ''}`}
          </span>
        </span>
        <span className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-accent text-white transition-transform group-hover:translate-x-0.5">
          <ArrowRight className="size-4" aria-hidden />
        </span>
      </Link>

      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="flex min-h-[104px] flex-col justify-between p-4">
            <p className="text-[12.5px] text-muted">{stat.label}</p>
            <div>
              <p className="text-[24px] font-bold tracking-tight tabular-nums">{stat.value}</p>
              <p className="mt-0.5 text-[12px] text-faint">{stat.detail}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between gap-3">
        <h2 className="text-[15px] font-semibold">Progression par matière</h2>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {SUBJECTS.map((subject) => {
          const total = subject.chapters.length
          const studied = subject.chapters.filter((item) => studiedKeys.has(chapterKey(subject.id, item.id))).length
          const percent = total ? Math.round((studied / total) * 100) : 0
          return (
            <Link
              key={subject.id}
              to={`/matieres/${subject.id}`}
              className="group rounded-card bg-surface p-4 shadow-card transition-shadow hover:shadow-pop"
            >
              <div className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-tile bg-accent-soft text-accent">
                  <SubjectGlyph icon={subject.icon} className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13.5px] font-semibold leading-snug">{subject.shortName}</p>
                  <p className="mt-0.5 text-[12px] text-faint">
                    {studied}/{total} chapitre{total > 1 ? 's' : ''} · {formatDuration(subject.durationMinutes)} · coef. {subject.coefficient}
                  </p>
                </div>
                <ChevronRight className="mt-1 size-4 shrink-0 text-faint transition-transform group-hover:translate-x-0.5" aria-hidden />
              </div>
              <ProgressBar value={percent} className="mt-3.5" label={`Progression en ${subject.shortName}`} />
              <p className="mt-2 text-[12px] text-muted">{percent} %</p>
            </Link>
          )
        })}
      </div>

      <div className="mt-8 grid gap-3 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="text-[14px] font-semibold">Prochaines révisions</h2>
          <p className="mt-2 text-[13px] leading-relaxed text-muted">
            {dueReviewCount > 0
              ? `${dueReviewCount} question${dueReviewCount > 1 ? 's' : ''} à revoir maintenant. Chaque réponse juste repousse la question (1 jour, 3 jours, 7 jours, 16 jours).`
              : nextReviewAt
                ? `Aucune question due maintenant. Prochaine révision le ${formatDate(nextReviewAt)}.`
                : 'Aucune erreur en attente. Les questions ratées aux QCM apparaîtront ici avec leur correction.'}
          </p>
          <Link
            to="/a-revoir"
            className="mt-4 inline-flex h-8 items-center gap-1.5 rounded-tile px-2 -ml-2 text-[13px] font-medium text-accent hover:bg-accent-soft"
          >
            Ouvrir « À revoir »
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Card>

        <Card className="p-5">
          <h2 className="text-[14px] font-semibold">Dernières erreurs aux QCM</h2>
          {recentErrors.length === 0 ? (
            <p className="mt-2 text-[13px] leading-relaxed text-muted">
              Aucune erreur enregistrée pour l’instant. Les erreurs des QCM apparaîtront ici avec leur correction.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-line">
              {recentErrors.map((attempt) => (
                <li key={attempt.id} className="flex items-center gap-3 py-2 text-[13px]">
                  <span className="round size-2 shrink-0 rounded-full bg-danger" aria-hidden />
                  <span className="min-w-0 flex-1 truncate">
                    {findSubject(attempt.subjectId)?.shortName ?? 'Matière'}
                    <span className="text-muted"> · {attempt.wrongQuestionIds.length} erreur{attempt.wrongQuestionIds.length > 1 ? 's' : ''}</span>
                  </span>
                  <span className="shrink-0 text-faint">{formatDate(attempt.createdAt)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <Card className="mt-3 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[14px] font-semibold">Chapitres restant à étudier</h2>
          <span className="text-[12.5px] text-faint">
            {remainingCount} sur {TOTAL_CHAPTERS}
          </span>
        </div>
        <div className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {SUBJECTS.map((subject) => {
            const remaining = subject.chapters.filter((item) => !studiedKeys.has(chapterKey(subject.id, item.id)))
            return (
              <div key={subject.id}>
                <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wide text-faint">
                  <SubjectGlyph icon={subject.icon} className="size-3.5" />
                  {subject.shortName}
                </p>
                {remaining.length === 0 ? (
                  <p className="mt-2 text-[13px] text-muted">Tous les chapitres sont étudiés.</p>
                ) : (
                  <ul className="mt-1">
                    {remaining.map((item) => (
                      <li key={item.id}>
                        <Link
                          to={`/matieres/${subject.id}/${item.id}`}
                          className="-mx-2 flex items-center gap-2.5 rounded-tile px-2 py-1.5 text-[13.5px] hover:bg-surface-2"
                        >
                          <span className="round size-1.5 shrink-0 rounded-full bg-warning" aria-hidden />
                          <span className="min-w-0 flex-1">{item.title}</span>
                          <ChevronRight className="size-3.5 shrink-0 text-faint" aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )
          })}
        </div>
      </Card>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-[15px] font-semibold">Examens blancs</h2>
          <p className="mt-0.5 text-[13px] text-muted">Quatre épreuves chronométrées du 21 au 24 décembre 2026. Durées et coefficients officiels (avis, art. 8).</p>
        </div>
        <Link
          to="/examens-blancs"
          className="inline-flex h-8 items-center gap-1.5 rounded-tile px-2 -mr-2 text-[13px] font-medium text-accent hover:bg-accent-soft"
        >
          Voir les épreuves
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {SUBJECTS.map((subject) => (
          <Link
            key={subject.id}
            to={`/examens-blancs/${subject.id}`}
            className="group rounded-card bg-surface p-4 shadow-card transition-shadow hover:shadow-pop"
          >
            <span className="grid size-9 place-items-center rounded-tile bg-surface-2 text-muted">
              <SubjectGlyph icon={subject.icon} className="size-4" />
            </span>
            <p className="mt-3 text-[13.5px] font-semibold leading-snug">{subject.shortName}</p>
            <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-muted">
              <Clock className="size-3.5" aria-hidden />
              {formatDuration(subject.durationMinutes)}
              <span className="text-faint">· coef. {subject.coefficient}</span>
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}
