import { ChevronRight, ListChecks, RotateCcw, Timer } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router'

import { NotFound } from '../components/NotFound'
import { VerificationNotice } from '../components/Notice'
import { QuizRunner } from '../components/QuizRunner'
import { Card, EmptyState } from '../components/ui'
import { findSubject } from '../data/curriculum'
import { questionsForSubject } from '../data/quizzes'
import { useProgress } from '../lib/progress'
import { buildReviewQueue } from '../lib/review'

export function QuizPage() {
  const { subjectId } = useParams()
  const subject = findSubject(subjectId)
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const progress = useProgress()
  const [runKey, setRunKey] = useState(0)

  const revision = searchParams.get('revision') === '1'
  const modeParam = searchParams.get('mode')
  const mode: 'entrainement' | 'chronometre' | null = revision
    ? 'entrainement'
    : modeParam === 'entrainement' || modeParam === 'chronometre'
      ? modeParam
      : null

  const subjectQuestions = useMemo(() => (subject ? questionsForSubject(subject.id) : []), [subject])

  // Les questions d'une révision sont figées pour la tentative en cours : une
  // réponse juste ne doit pas faire disparaître la liste pendant l'affichage du
  // résultat. Elles sont recalculées au redémarrage (runKey).
  const attemptsRef = useRef(progress.attempts)
  attemptsRef.current = progress.attempts
  const runQuestions = useMemo(() => {
    if (!subject) return []
    if (revision) {
      return buildReviewQueue(attemptsRef.current)
        .filter((entry) => entry.lastOutcome === 'wrong' && entry.question.subjectId === subject.id)
        .map((entry) => entry.question)
    }
    return subjectQuestions
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subject, revision, subjectQuestions, runKey])

  if (!subject) return <NotFound title="Matière introuvable" backTo="/" backLabel="Retour au tableau de bord" />

  const breadcrumb = (
    <nav aria-label="Fil d’Ariane" className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-faint">
      <Link to="/" className="hover:text-fg">
        Tableau de bord
      </Link>
      <ChevronRight className="size-3.5" aria-hidden />
      <Link to={`/matieres/${subject.id}`} className="hover:text-fg">
        {subject.shortName}
      </Link>
      <ChevronRight className="size-3.5" aria-hidden />
      <span className="truncate text-muted">{revision ? 'Révision des erreurs' : 'QCM'}</span>
    </nav>
  )

  // Mode révision sans erreur en attente pour cette matière.
  if (revision && runQuestions.length === 0) {
    return (
      <div>
        {breadcrumb}
        <Card className="mt-5">
          <EmptyState
            icon={<RotateCcw />}
            title="Aucune erreur à réviser dans cette matière"
            description="Les questions ratées aux QCM apparaissent ici. Faites un QCM pour enregistrer de nouvelles erreurs."
            action={
              <div className="flex flex-wrap justify-center gap-2">
                <Link
                  to="/a-revoir"
                  className="inline-flex h-9 items-center gap-1.5 rounded-control border border-line-strong bg-surface px-3.5 text-[13.5px] font-medium hover:bg-surface-2"
                >
                  Retour à « À revoir »
                </Link>
                <Link
                  to={`/matieres/${subject.id}/qcm`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-control bg-accent px-3.5 text-[13.5px] font-medium text-white hover:bg-accent-deep"
                >
                  Ouvrir les QCM
                </Link>
              </div>
            }
          />
        </Card>
      </div>
    )
  }

  // Choix du mode quand aucun mode n'est précisé dans l'adresse.
  if (mode === null) {
    return (
      <div>
        {breadcrumb}
        <h1 className="mt-4 text-[22px] font-semibold tracking-[-0.02em]">QCM — {subject.shortName}</h1>
        <p className="mt-1 text-[13.5px] text-muted">
          {subjectQuestions.length} questions issues des cours de la matière et des documents officiels fournis.
        </p>

        <VerificationNotice title="QCM pédagogiques, sans valeur officielle" className="mt-5">
          Les questions servent à s’entraîner sur les chapitres. Chaque réponse est corrigée avec une explication. Le mode
          chronométré applique une durée indicative de 1 minute par question : elle est pédagogique et ne remplace pas la durée
          officielle de l’épreuve (avis de concours, article 8), réservée aux examens blancs.
        </VerificationNotice>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <Card className="flex flex-col p-5">
            <span className="grid size-10 place-items-center rounded-tile bg-accent-soft text-accent">
              <ListChecks className="size-4" aria-hidden />
            </span>
            <h2 className="mt-3 text-[15px] font-semibold">Mode entraînement</h2>
            <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-muted">
              Sans chronomètre. Vous validez chaque réponse et la correction expliquée s’affiche aussitôt, avant de passer à la
              question suivante.
            </p>
            <ul className="mt-3 space-y-1 text-[12.5px] text-muted">
              <li>· {subjectQuestions.length} questions</li>
              <li>· Correction immédiate question par question</li>
              <li>· Tentative enregistrée à la fin</li>
            </ul>
            <Link
              to={`/matieres/${subject.id}/qcm?mode=entrainement`}
              className="mt-4 inline-flex h-9 items-center justify-center gap-1.5 rounded-control bg-accent px-3.5 text-[13.5px] font-medium text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.15)] transition-colors hover:bg-accent-deep"
            >
              Commencer l’entraînement
            </Link>
          </Card>

          <Card className="flex flex-col p-5">
            <span className="grid size-10 place-items-center rounded-tile bg-info-soft text-info">
              <Timer className="size-4" aria-hidden />
            </span>
            <h2 className="mt-3 text-[15px] font-semibold">Mode chronométré</h2>
            <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-muted">
              Vous répondez à toutes les questions dans le temps imparti. La correction expliquée s’affiche à la fin, ou quand le
              temps est écoulé.
            </p>
            <ul className="mt-3 space-y-1 text-[12.5px] text-muted">
              <li>· {subjectQuestions.length} questions</li>
              <li>· 1 minute par question (durée indicative)</li>
              <li>· Correction expliquée à la fin</li>
            </ul>
            <Link
              to={`/matieres/${subject.id}/qcm?mode=chronometre`}
              className="mt-4 inline-flex h-9 items-center justify-center gap-1.5 rounded-control border border-line-strong bg-surface px-3.5 text-[13.5px] font-medium transition-colors hover:bg-surface-2"
            >
              Lancer le QCM chronométré
            </Link>
          </Card>
        </div>

        <p className="mt-4 text-[12.5px] leading-relaxed text-faint">
          Les tentatives et les erreurs sont enregistrées dans ce navigateur. Retrouvez les questions ratées, avec leur
          correction, dans « À revoir ».
        </p>
      </div>
    )
  }

  if (runQuestions.length === 0) {
    return (
      <div>
        {breadcrumb}
        <Card className="mt-5">
          <EmptyState
            icon={<ListChecks />}
            title="Aucune question disponible"
            description="Le recueil de questions de cette matière est vide pour l’instant."
            action={
              <Link to={`/matieres/${subject.id}`} className="text-[13.5px] font-medium text-accent hover:underline">
                Retour à la matière
              </Link>
            }
          />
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
          title={revision ? 'Révision de vos erreurs' : `QCM — ${subject.shortName}`}
          subtitle={
            revision
              ? `${subject.name} · ${runQuestions.length} question${runQuestions.length > 1 ? 's' : ''} à revoir`
              : `${subject.name} · ${runQuestions.length} questions`
          }
          questions={runQuestions}
          mode={mode}
          subjectId={subject.id}
          timeLimitSeconds={runQuestions.length * 60}
          exitLabel={revision ? 'Retour à « À revoir »' : 'Retour à la matière'}
          onExit={() => navigate(revision ? '/a-revoir' : `/matieres/${subject.id}`)}
          onRestart={() => setRunKey((value) => value + 1)}
        />
      </div>
    </div>
  )
}
