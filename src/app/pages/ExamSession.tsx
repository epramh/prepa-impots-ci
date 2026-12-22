import { ChevronRight, ListChecks, Play } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'

import { NotFound } from '../components/NotFound'
import { VerificationNotice } from '../components/Notice'
import { QuizRunner } from '../components/QuizRunner'
import { Button, Card, EmptyState, PageHeader } from '../components/ui'
import { EXAM_RULES, findSubject } from '../data/curriculum'
import { questionsForSubject } from '../data/quizzes'
import { formatCoefficient } from '../lib/exam'
import { formatDuration } from '../lib/format'

export function ExamSession() {
  const { subjectId } = useParams()
  const subject = findSubject(subjectId)
  const navigate = useNavigate()
  const [started, setStarted] = useState(false)
  const [runKey, setRunKey] = useState(0)

  if (!subject) return <NotFound title="Matière introuvable" backTo="/examens-blancs" backLabel="Retour aux examens blancs" />

  const questions = questionsForSubject(subject.id)
  const durationLabel = formatDuration(subject.durationMinutes)
  const coefficientLabel = formatCoefficient(subject.coefficient)

  const breadcrumb = (
    <nav aria-label="Fil d’Ariane" className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-faint">
      <Link to="/" className="hover:text-fg">
        Tableau de bord
      </Link>
      <ChevronRight className="size-3.5" aria-hidden />
      <Link to="/examens-blancs" className="hover:text-fg">
        Examens blancs
      </Link>
      <ChevronRight className="size-3.5" aria-hidden />
      <span className="truncate text-muted">{subject.shortName}</span>
    </nav>
  )

  if (questions.length === 0) {
    return (
      <div>
        {breadcrumb}
        <Card className="mt-5">
          <EmptyState
            icon={<ListChecks />}
            title="Aucune question disponible"
            description={`Le recueil de questions de la matière « ${subject.name} » est vide pour l’instant.`}
            action={
              <Link to="/examens-blancs" className="text-[13.5px] font-medium text-accent hover:underline">
                Retour aux examens blancs
              </Link>
            }
          />
        </Card>
      </div>
    )
  }

  if (!started) {
    return (
      <div>
        {breadcrumb}
        <div className="mt-4">
          <PageHeader title={`Examen blanc — ${subject.shortName}`} subtitle={subject.name} />
        </div>

        <VerificationNotice title="Cadre officiel de l’épreuve (avis de concours, article 8)" className="mt-5">
          {subject.examTitle} {subject.examSession}. Durée officielle : {durationLabel} ; coefficient {coefficientLabel}.{' '}
          {EXAM_RULES.eliminatory} {EXAM_RULES.admission}
        </VerificationNotice>

        <Card className="mt-5 p-5">
          <h2 className="text-[15px] font-semibold">Avant de commencer</h2>
          <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-muted">
            <li>
              · <span className="font-medium text-fg">{questions.length} questions QCM</span> couvrant les chapitres de la matière.
            </li>
            <li>
              · Chronomètre de <span className="font-medium text-fg">{durationLabel}</span> : c’est la durée officielle de l’épreuve.
              L’épreuve se termine automatiquement quand le temps est écoulé.
            </li>
            <li>
              · Note sur {EXAM_RULES.noteMax} : bonnes réponses ÷ nombre de questions × {EXAM_RULES.noteMax}, arrondie au centième.
            </li>
            <li>
              · Points obtenus : note × coefficient {coefficientLabel}, soit sur {subject.coefficient * EXAM_RULES.noteMax} points pour cette
              épreuve.
            </li>
            <li>
              · Une note inférieure à {String(EXAM_RULES.eliminatoryNote).padStart(2, '0')}/{EXAM_RULES.noteMax} est éliminatoire
              (avis, article 8).
            </li>
            <li>· Les questions sans réponse comptent comme des erreurs. Les erreurs sont ajoutées à « À revoir ».</li>
            <li>· Si vous quittez avant la fin, la tentative n’est pas enregistrée. Le temps continue de s’écouler.</li>
          </ul>

          <div className="mt-5 rounded-tile bg-surface-2 px-4 py-3 text-[12.5px] leading-relaxed text-muted">
            Examen blanc pédagogique sous forme de QCM : il applique la durée, le coefficient et les règles d’admission de l’avis de
            concours, mais ne reproduit pas la forme écrite de l’épreuve officielle. La note est une simulation.
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Button
              variant="primary"
              onClick={() => {
                setRunKey((value) => value + 1)
                setStarted(true)
              }}
            >
              <Play />
              Commencer l’épreuve
            </Button>
            <Link
              to="/examens-blancs"
              className="inline-flex h-9 items-center gap-1.5 rounded-control border border-line-strong bg-surface px-3.5 text-[13.5px] font-medium transition-colors hover:bg-surface-2"
            >
              Retour aux examens blancs
            </Link>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div>
      {breadcrumb}
      <div className="mt-4">
        <QuizRunner
          key={runKey}
          title={`Examen blanc — ${subject.shortName}`}
          subtitle={`${subject.name} · ${durationLabel} · coefficient ${coefficientLabel}`}
          questions={questions}
          mode="examen"
          subjectId={subject.id}
          timeLimitSeconds={subject.durationMinutes * 60}
          exitLabel="Quitter l’épreuve"
          onExit={() => navigate('/examens-blancs')}
          onRestart={() => setRunKey((value) => value + 1)}
        />
      </div>
    </div>
  )
}
