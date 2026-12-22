import { ArrowLeft, ArrowRight, BookOpenCheck, Check, ChevronRight, CircleHelp, ExternalLink, FileText, ListChecks, NotebookPen, RotateCcw } from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router'

import { NotFound } from '../components/NotFound'
import { VerificationNotice } from '../components/Notice'
import { Badge, Button, Card, useToast } from '../components/ui'
import { STATUS_LABEL, chapterKey, findChapter } from '../data/curriculum'
import { KIND_LABEL, findLesson, type ContentKind, type SourceLink } from '../data/lessons'
import { cx } from '../lib/cx'
import { markChapterStudied, unmarkChapterStudied, useProgress } from '../lib/progress'

type TabId = 'lecon' | 'fiche' | 'rappel' | 'sources'

const TABS: { id: TabId; label: string; icon: ReactNode }[] = [
  { id: 'lecon', label: 'Leçon', icon: <BookOpenCheck /> },
  { id: 'fiche', label: 'Fiche de révision', icon: <NotebookPen /> },
  { id: 'rappel', label: 'Rappel actif', icon: <CircleHelp /> },
  { id: 'sources', label: 'Sources', icon: <FileText /> },
]

function KindBadge({ kind }: { kind: ContentKind }) {
  return (
    <Badge tone={kind === 'pedagogique' ? 'info' : 'warning'} dot className="whitespace-normal text-left leading-snug">
      {KIND_LABEL[kind]}
    </Badge>
  )
}

function SourceItem({ source }: { source: SourceLink }) {
  return (
    <li className="flex gap-3">
      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-faint" aria-hidden />
      <div className="min-w-0 flex-1">
        {source.url ? (
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-accent hover:underline"
          >
            {source.label}
            <ExternalLink className="size-3.5 shrink-0" aria-hidden />
          </a>
        ) : (
          <p className="flex flex-wrap items-center gap-2 text-[13.5px] font-medium">
            {source.label}
            <Badge tone={source.provided ? 'success' : 'warning'}>{source.provided ? 'Fourni' : 'Non fourni'}</Badge>
          </p>
        )}
        <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted">{source.note}</p>
      </div>
    </li>
  )
}

export function ChapterPage() {
  const { subjectId, chapterId } = useParams()
  const found = findChapter(subjectId, chapterId)
  const lesson = findLesson(subjectId, chapterId)
  const progress = useProgress()
  const toast = useToast()
  const [tab, setTab] = useState<TabId>('lecon')
  const [revealed, setRevealed] = useState<Record<number, boolean>>({})

  // Retour au premier onglet quand on change de chapitre.
  useEffect(() => {
    setTab('lecon')
    setRevealed({})
  }, [subjectId, chapterId])

  if (!found) return <NotFound title="Chapitre introuvable" backTo="/" backLabel="Retour au tableau de bord" />

  const { subject, chapter } = found
  const index = subject.chapters.findIndex((item) => item.id === chapter.id)
  const next = index >= 0 ? subject.chapters[index + 1] : undefined
  const key = chapterKey(subject.id, chapter.id)
  const studied = key in progress.studiedChapters

  const toggleStudied = () => {
    if (studied) {
      unmarkChapterStudied(subject.id, chapter.id)
      toast('Chapitre retiré des chapitres étudiés')
    } else {
      markChapterStudied(subject.id, chapter.id)
      toast('Chapitre marqué comme étudié')
    }
  }

  return (
    <div>
      <nav aria-label="Fil d’Ariane" className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-faint">
        <Link to="/" className="hover:text-fg">
          Tableau de bord
        </Link>
        <ChevronRight className="size-3.5" aria-hidden />
        <Link to={`/matieres/${subject.id}`} className="hover:text-fg">
          {subject.shortName}
        </Link>
        <ChevronRight className="size-3.5" aria-hidden />
        <span className="min-w-0 truncate text-muted">{chapter.title}</span>
      </nav>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Badge tone={chapter.status === 'verifie' ? 'success' : 'warning'} dot>
          {STATUS_LABEL[chapter.status]} — {chapter.status === 'verifie' ? 'document officiel fourni' : 'à vérifier dans les sources officielles'}
        </Badge>
        {studied && (
          <Badge tone="success" dot>
            Chapitre étudié
          </Badge>
        )}
      </div>
      <h1 className="mt-3 text-[24px] font-semibold leading-tight tracking-[-0.02em]">{chapter.title}</h1>
      <p className="mt-1 text-[13.5px] text-muted">{subject.name}</p>
      <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">{chapter.summary}</p>

      <VerificationNotice
        title={
          chapter.status === 'verifie'
            ? 'Cadre officiel confirmé ; explications pédagogiques'
            : 'Point à vérifier dans les sources officielles'
        }
        className="mt-5"
      >
        {chapter.statusNote} Les encadrés bleus sont des explications pédagogiques rédigées pour l’application. Les encadrés
        ambre signalent les points qui dépendent d’un texte ou d’une donnée officielle non fournie et restent à vérifier.
        Aucun fait officiel non contrôlé n’est présenté comme vérifié.
      </VerificationNotice>

      {!lesson ? (
        <Card className="mt-5 p-5">
          <p className="text-[13.5px] text-muted">Le cours de ce chapitre n’est pas encore rédigé.</p>
        </Card>
      ) : (
        <>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button variant={studied ? 'secondary' : 'primary'} onClick={toggleStudied}>
              {studied ? <RotateCcw /> : <Check />}
              {studied ? 'Retirer des chapitres étudiés' : 'Marquer ce chapitre comme étudié'}
            </Button>
            <p className="text-[12.5px] text-faint">La progression est enregistrée dans ce navigateur.</p>
          </div>

          <div role="tablist" aria-label="Contenu du chapitre" className="scrollbar-thin mt-6 flex gap-1 overflow-x-auto border-b border-line pb-px">
            {TABS.map((item) => {
              const active = item.id === tab
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`tab-${item.id}`}
                  aria-selected={active}
                  aria-controls={`panel-${item.id}`}
                  onClick={() => setTab(item.id)}
                  className={cx(
                    'inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-tile px-3.5 text-[13.5px] font-medium transition-colors [&_svg]:size-4',
                    active ? '-mb-px border-b-2 border-accent text-accent' : 'text-muted hover:bg-surface-2 hover:text-fg',
                  )}
                >
                  {item.icon}
                  {item.label}
                </button>
              )
            })}
          </div>

          {tab === 'lecon' && (
            <div role="tabpanel" id="panel-lecon" aria-labelledby="tab-lecon" className="mt-5">
              <Card className="p-5">
                <p className="text-[12px] font-semibold uppercase tracking-wide text-faint">Objectif du chapitre</p>
                <p className="mt-1.5 text-[14px] leading-relaxed">{lesson.objective}</p>
              </Card>

              <div className="mt-4 space-y-4">
                {lesson.sections.map((section, sectionIndex) => (
                  <Card
                    key={section.title}
                    className={cx('p-5', section.kind === 'a_verifier' && 'border border-warning/25 bg-warning-soft/40')}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h2 className="text-[15px] font-semibold leading-snug">
                        {sectionIndex + 1}. {section.title}
                      </h2>
                      <KindBadge kind={section.kind} />
                    </div>
                    <div className="mt-3 space-y-2.5">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph} className="text-[14px] leading-relaxed text-muted">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="mt-3.5 space-y-1.5 rounded-tile bg-surface-2/70 px-4 py-3">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-2.5 text-[13.5px] leading-relaxed">
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </Card>
                ))}
              </div>

              <Card className="mt-4 p-5">
                <h2 className="flex items-center gap-2 text-[15px] font-semibold">
                  <ListChecks className="size-4 text-accent" aria-hidden />
                  Notions essentielles
                </h2>
                <ul className="mt-3 space-y-2">
                  {lesson.keyPoints.map((point) => (
                    <li key={point} className="flex gap-2.5 text-[14px] leading-relaxed">
                      <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          )}

          {tab === 'fiche' && (
            <div role="tabpanel" id="panel-fiche" aria-labelledby="tab-fiche" className="mt-5">
              <Card className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[15px] font-semibold">Fiche de révision — {chapter.title}</h2>
                  <Badge tone="info">Explication pédagogique</Badge>
                </div>
                <p className="mt-1.5 text-[12.5px] text-muted">
                  Synthèse courte à relire avant l’entraînement. Elle ne remplace pas la leçon.
                </p>
                <ul className="mt-4 divide-y divide-line">
                  {lesson.fiche.map((line, lineIndex) => (
                    <li key={line} className="flex items-start gap-3 py-2.5 text-[14px] leading-relaxed">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-[6px] bg-accent-soft text-[11px] font-semibold text-accent">
                        {lineIndex + 1}
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </Card>
              <VerificationNotice title="Fiche de travail, pas un résumé officiel" className="mt-4">
                Cette fiche reprend les explications pédagogiques du chapitre. Les intitulés et le périmètre viennent des
                documents officiels fournis ; les textes, taux et chiffres de détail restent à contrôler dans les sources citées.
              </VerificationNotice>
            </div>
          )}

          {tab === 'rappel' && (
            <div role="tabpanel" id="panel-rappel" aria-labelledby="tab-rappel" className="mt-5">
              <p className="text-[13.5px] leading-relaxed text-muted">
                Répondre d’abord de mémoire, puis afficher la réponse pour vérifier.
              </p>
              <ol className="mt-4 space-y-3">
                {lesson.recall.map((item, questionIndex) => {
                  const open = !!revealed[questionIndex]
                  return (
                    <li key={item.question}>
                      <Card className="p-4 sm:p-5">
                        <p className="text-[14px] font-medium leading-relaxed">
                          {questionIndex + 1}. {item.question}
                        </p>
                        {open ? (
                          <div className="mt-3 rounded-tile bg-accent-soft px-4 py-3">
                            <p className="text-[12px] font-semibold uppercase tracking-wide text-accent">Réponse</p>
                            <p className="mt-1 text-[13.5px] leading-relaxed">{item.answer}</p>
                          </div>
                        ) : null}
                        <Button
                          variant="secondary"
                          size="sm"
                          className="mt-3"
                          aria-expanded={open}
                          onClick={() => setRevealed((current) => ({ ...current, [questionIndex]: !open }))}
                        >
                          {open ? 'Masquer la réponse' : 'Afficher la réponse'}
                        </Button>
                      </Card>
                    </li>
                  )
                })}
              </ol>
            </div>
          )}

          {tab === 'sources' && (
            <div role="tabpanel" id="panel-sources" aria-labelledby="tab-sources" className="mt-5">
              <Card className="p-5">
                <h2 className="text-[15px] font-semibold">Sources et documents de référence</h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                  Les documents officiels fournis sont signalés « Fourni ». Les portails ci-dessous sont des sites officiels
                  identifiés : les textes et données de détail restent à retrouver dans ces sites.
                </p>
                <ul className="mt-4 space-y-3.5">
                  {lesson.sources.map((source) => (
                    <SourceItem key={source.label} source={source} />
                  ))}
                </ul>
              </Card>
              <VerificationNotice title="Ce qui reste à contrôler" className="mt-4">
                Les documents de cadrage (annexe A, avis de concours, RAPS 3ème) sont fournis. Les textes et données de détail
                (Constitution, textes sur les collectivités, Code des impôts, statistiques de l’INSTAT) ne sont pas joints : les
                points qui en dépendent restent marqués « À vérifier ».
              </VerificationNotice>
            </div>
          )}
        </>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          to={`/matieres/${subject.id}`}
          className="inline-flex h-9 items-center gap-1.5 rounded-control border border-line-strong bg-surface px-3.5 text-[13.5px] font-medium transition-colors hover:bg-surface-2"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Retour à la matière
        </Link>
        {next && (
          <Link
            to={`/matieres/${subject.id}/${next.id}`}
            className="inline-flex h-9 items-center gap-1.5 rounded-control px-3.5 text-[13.5px] font-medium text-accent transition-colors hover:bg-accent-soft"
          >
            <span className="max-w-[220px] truncate">Chapitre suivant : {next.title}</span>
            <ArrowRight className="size-4 shrink-0" aria-hidden />
          </Link>
        )}
      </div>
    </div>
  )
}
