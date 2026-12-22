import { ChevronRight } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { NotFound } from '../components/NotFound'
import { VerificationNotice } from '../components/Notice'
import { SubjectGlyph } from '../components/SubjectGlyph'
import { Badge, Card } from '../components/ui'
import { STATUS_LABEL, findSubject } from '../data/curriculum'
import { questionsForSubject } from '../data/quizzes'
import { formatDuration } from '../lib/format'

export function SubjectPage() {
  const { subjectId } = useParams()
  const subject = findSubject(subjectId)
  if (!subject) return <NotFound title="Matière introuvable" backTo="/" backLabel="Retour au tableau de bord" />

  const qcmCount = questionsForSubject(subject.id).length

  return (
    <div>
      <nav aria-label="Fil d’Ariane" className="flex items-center gap-1.5 text-[12.5px] text-faint">
        <Link to="/" className="hover:text-fg">
          Tableau de bord
        </Link>
        <ChevronRight className="size-3.5" aria-hidden />
        <span className="truncate text-muted">{subject.shortName}</span>
      </nav>

      <div className="mt-4 flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-[16px] bg-accent-soft text-accent">
          <SubjectGlyph icon={subject.icon} className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="text-[22px] font-semibold leading-tight tracking-[-0.02em]">{subject.name}</h1>
          <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{subject.tagline}</p>
          <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
            <span className="font-medium text-fg">Épreuve officielle :</span> {subject.examTitle}
          </p>
          <p className="mt-0.5 text-[12.5px] text-faint">{subject.examSession}</p>
        </div>
      </div>

      <VerificationNotice title="Référentiel officiel intégré, détails à vérifier" className="mt-5">
        Les chapitres suivent le programme limitatif (annexe A, arrêté n° 29648/2026 du 10 septembre 2026) et, pour les
        mathématiques et la géographie, la répartition annuelle de la classe de 3ème (RAPS 2024-2025). L’avis de concours fixe
        les durées, les coefficients et les règles d’admission. Les textes et données de détail non fournis restent marqués
        « À vérifier ».
      </VerificationNotice>

      <Card className="mt-3 grid gap-4 p-4 sm:grid-cols-2 sm:p-5">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-wide text-faint">Durée de l’épreuve</p>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-[14px] font-medium">
            {formatDuration(subject.durationMinutes)}
            <Badge tone="success">Officiel</Badge>
          </p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{subject.durationNote}</p>
        </div>
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-wide text-faint">Coefficient</p>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-[14px] font-medium">
            {subject.coefficient}
            <Badge tone="success">Officiel</Badge>
          </p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{subject.coefficientNote}</p>
        </div>
      </Card>

      <Card className="mt-3 flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
        <div className="min-w-0">
          <h2 className="text-[14px] font-semibold">QCM de la matière ({qcmCount} questions)</h2>
          <p className="mt-0.5 text-[13px] leading-relaxed text-muted">
            Deux modes : entraînement avec correction immédiate, ou chronométré avec correction à la fin. Les erreurs sont enregistrées dans « À revoir ».
          </p>
        </div>
        <Link
          to={`/matieres/${subject.id}/qcm`}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-control bg-accent px-3.5 text-[13.5px] font-medium text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.15)] transition-colors hover:bg-accent-deep"
        >
          Ouvrir les QCM
          <ChevronRight className="size-4" aria-hidden />
        </Link>
      </Card>

      <div className="mt-8 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-[15px] font-semibold">Chapitres ({subject.chapters.length})</h2>
          <p className="mt-0.5 text-[13px] text-muted">Chaque chapitre contient une leçon, une fiche de révision et des questions de rappel actif.</p>
        </div>
        <Badge tone="success" dot>
          Cadre officiel fourni
        </Badge>
      </div>

      <div className="mt-3 overflow-hidden rounded-card bg-surface shadow-card">
        <ul className="divide-y divide-line">
          {subject.chapters.map((chapter, index) => (
            <li key={chapter.id}>
              <Link to={`/matieres/${subject.id}/${chapter.id}`} className="group flex items-center gap-3.5 px-4 py-3.5 transition-colors hover:bg-surface-2 sm:px-5">
                <span className="grid size-8 shrink-0 place-items-center rounded-tile bg-surface-2 text-[12.5px] font-semibold text-muted">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-medium leading-snug">{chapter.title}</span>
                  <span className="mt-0.5 block text-[12.5px] leading-relaxed text-muted">{chapter.summary}</span>
                </span>
                <Badge tone={chapter.status === 'verifie' ? 'success' : 'warning'} className="hidden sm:inline-flex">
                  {STATUS_LABEL[chapter.status]}
                </Badge>
                <ChevronRight className="size-4 shrink-0 text-faint transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-4 text-[12.5px] leading-relaxed text-faint">
        Les intitulés et le périmètre des chapitres viennent des documents officiels fournis. Les cours restent des explications
        pédagogiques ; les textes et données de détail non fournis restent marqués « À vérifier ».
      </p>
    </div>
  )
}
