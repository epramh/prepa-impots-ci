import { Clock } from 'lucide-react'
import { Link } from 'react-router'

import { VerificationNotice } from '../components/Notice'
import { SubjectGlyph } from '../components/SubjectGlyph'
import { Badge, Card, PageHeader } from '../components/ui'
import { EXAM_RULES, SUBJECTS } from '../data/curriculum'
import { countQuestionsForSubject } from '../data/quizzes'
import { buildExamSummary, formatCoefficient, formatNote, formatPoints } from '../lib/exam'
import { formatDuration } from '../lib/format'
import { useProgress } from '../lib/progress'

export function Exams() {
  const progress = useProgress()
  const summary = buildExamSummary(progress.attempts)
  const rowById = new Map(summary.rows.map((row) => [row.subject.id, row]))

  let verdictLabel = 'Aucun examen blanc passé'
  let verdictTone: 'neutral' | 'info' | 'success' | 'warning' | 'danger' = 'neutral'
  if (summary.anyEliminated) {
    verdictLabel = 'Note éliminatoire (simulation)'
    verdictTone = 'danger'
  } else if (summary.complete) {
    verdictLabel = summary.admitted ? 'Admis (simulation)' : 'Non admis (simulation)'
    verdictTone = summary.admitted ? 'success' : 'warning'
  } else if (summary.doneCount > 0) {
    verdictLabel = `${summary.doneCount} épreuve${summary.doneCount > 1 ? 's' : ''} sur 4 passée${summary.doneCount > 1 ? 's' : ''}`
    verdictTone = 'info'
  }

  return (
    <div>
      <PageHeader title="Examens blancs" subtitle="Simulation des quatre épreuves écrites du concours direct, dans les conditions du concours." />

      <VerificationNotice title="Cadre officiel des épreuves (avis de concours, article 8)" className="mt-5">
        Concours direct, Contributions indirectes — {EXAM_RULES.session.charAt(0).toLowerCase() + EXAM_RULES.session.slice(1)}{' '}
        {EXAM_RULES.noteRange} {EXAM_RULES.eliminatory} {EXAM_RULES.admission} {EXAM_RULES.total} Extrait fourni : page 4 sur 7
        de l’avis. Les examens blancs reprennent ces durées, coefficients et règles ; les notes sont simulées à partir des QCM.
      </VerificationNotice>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {SUBJECTS.map((subject) => {
          const row = rowById.get(subject.id)
          const lastScore = row?.score ?? null
          return (
            <Card key={subject.id} className="flex flex-col p-5">
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-tile bg-accent-soft text-accent">
                  <SubjectGlyph icon={subject.icon} className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-[14.5px] font-semibold leading-snug">{subject.name}</h2>
                  <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted">{subject.examTitle}</p>
                </div>
              </div>

              <p className="mt-3 flex items-center gap-1.5 text-[12.5px] text-muted">
                <Clock className="size-3.5 shrink-0" aria-hidden />
                {subject.examSession}
              </p>

              <dl className="mt-4 grid grid-cols-2 gap-3 rounded-tile bg-surface-2 p-3">
                <div>
                  <dt className="text-[11.5px] font-semibold uppercase tracking-wide text-faint">Durée</dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-1.5 text-[13.5px] font-medium">
                    {formatDuration(subject.durationMinutes)}
                    <Badge tone="success">Officiel</Badge>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11.5px] font-semibold uppercase tracking-wide text-faint">Coefficient</dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-1.5 text-[13.5px] font-medium">
                    {formatCoefficient(subject.coefficient)}
                    <Badge tone="success">Officiel</Badge>
                  </dd>
                </div>
              </dl>

              {lastScore && (
                <p className="mt-3 text-[12.5px] text-muted">
                  Dernier examen blanc :{' '}
                  <span className="font-semibold text-fg">
                    {formatNote(lastScore.note)} / {EXAM_RULES.noteMax}
                  </span>{' '}
                  · {formatPoints(lastScore.points)} pts{lastScore.eliminated ? ' · éliminatoire' : ''}
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <Link
                  to={`/examens-blancs/${subject.id}`}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-control bg-accent px-3.5 text-[13.5px] font-medium text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.15)] transition-colors hover:bg-accent-deep"
                >
                  Lancer l’épreuve
                </Link>
                <span className="text-[12px] text-faint">
                  {countQuestionsForSubject(subject.id)} questions QCM · {formatDuration(subject.durationMinutes)}
                </span>
              </div>
            </Card>
          )
        })}
      </div>

      <Card className="mt-3 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[14px] font-semibold">Simulation globale et règles d’admission</h2>
          <Badge tone={verdictTone}>{verdictLabel}</Badge>
        </div>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
          Calcul avec le dernier examen blanc de chaque matière. {EXAM_RULES.eliminatory} {EXAM_RULES.admission}
        </p>
        <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
          {summary.anyEliminated
            ? `Une note inférieure à ${String(EXAM_RULES.eliminatoryNote).padStart(2, '0')}/${EXAM_RULES.noteMax} à une épreuve est éliminatoire (avis, article 8).`
            : summary.complete
              ? summary.admitted
                ? `Total d’au moins ${EXAM_RULES.admissionPoints} sur ${EXAM_RULES.totalPoints} points après coefficients et aucune note éliminatoire : la règle d’admission de l’avis est remplie.`
                : `Total inférieur à ${EXAM_RULES.admissionPoints} sur ${EXAM_RULES.totalPoints} points après coefficients : la règle d’admission de l’avis n’est pas remplie.`
              : 'La règle d’admission s’apprécie sur les quatre épreuves. Le total ci-dessous est partiel tant que toutes les épreuves ne sont pas passées.'}
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-line text-[11.5px] uppercase tracking-wide text-faint">
                <th className="pb-2 pr-3 font-semibold">Matière</th>
                <th className="pb-2 pr-3 font-semibold">Note / {EXAM_RULES.noteMax}</th>
                <th className="pb-2 pr-3 font-semibold">Coef.</th>
                <th className="pb-2 pr-3 font-semibold">Points</th>
                <th className="pb-2 font-semibold">Statut</th>
              </tr>
            </thead>
            <tbody>
              {summary.rows.map(({ subject, score }) => (
                <tr key={subject.id} className="border-b border-line">
                  <td className="py-2.5 pr-3 font-medium">
                    <Link to={`/examens-blancs/${subject.id}`} className="hover:text-accent hover:underline">
                      {subject.shortName}
                    </Link>
                  </td>
                  <td className="py-2.5 pr-3 tabular-nums">{score ? formatNote(score.note) : '—'}</td>
                  <td className="py-2.5 pr-3 tabular-nums">{formatCoefficient(subject.coefficient)}</td>
                  <td className="py-2.5 pr-3 tabular-nums">
                    {score ? `${formatPoints(score.points)} / ${formatPoints(subject.coefficient * EXAM_RULES.noteMax)}` : '—'}
                  </td>
                  <td className="py-2.5">
                    {score ? (
                      <Badge tone={score.eliminated ? 'danger' : 'success'}>{score.eliminated ? 'Éliminatoire' : 'OK'}</Badge>
                    ) : (
                      <Badge tone="neutral">Non passé</Badge>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3} className="pt-3 text-[13px] font-semibold">
                  Total {summary.complete ? '' : `partiel (${summary.doneCount}/4 épreuves)`}
                </td>
                <td className="pt-3 pr-3 text-[13px] font-semibold tabular-nums">
                  {formatPoints(summary.totalPoints)} / {formatPoints(summary.doneMaxPoints)}
                </td>
                <td className="pt-3 text-[12px] text-faint">
                  Seuil : {EXAM_RULES.admissionPoints} / {EXAM_RULES.totalPoints}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <p className="mt-3 text-[12px] leading-relaxed text-faint">
          Les notes sont calculées à partir des bonnes réponses des QCM. Elles simulent les règles de l’avis de concours mais ne
          remplacent pas la correction des épreuves écrites officielles.
        </p>
      </Card>

      <Card className="mt-3 p-5">
        <h2 className="text-[14px] font-semibold">Fonctionnement</h2>
        <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-muted">
          <li>Une épreuve par matière, chronométrée sur la durée officielle (avis, article 8) : fin automatique quand le temps est écoulé.</li>
          <li>Les questions viennent du recueil QCM de la matière ; la correction expliquée s’affiche à la fin.</li>
          <li>Note sur 20 au prorata des bonnes réponses ; points obtenus = note × coefficient 02.</li>
          <li>
            Une note inférieure à 07/20 est signalée éliminatoire ; l’admission simulée demande au moins 96/160 points sur les
            quatre épreuves, sans note éliminatoire.
          </li>
          <li>Les tentatives sont enregistrées dans ce navigateur ; les erreurs rejoignent « À revoir ».</li>
          <li>Examen blanc pédagogique sous forme de QCM : il applique les règles officielles mais ne reproduit pas la forme écrite des épreuves.</li>
        </ul>
      </Card>
    </div>
  )
}
