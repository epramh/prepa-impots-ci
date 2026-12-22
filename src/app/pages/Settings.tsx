import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'

import { Badge, Button, Card, ConfirmDialog, PageHeader, useToast } from '../components/ui'
import { cx } from '../lib/cx'
import { resetProgress, useProgress } from '../lib/progress'
import { useTheme } from '../lib/theme'

const REFERENCE_ROWS = [
  {
    label: 'Annexe A — programme limitatif des épreuves',
    detail: 'Fournie : arrêté n° 29648/2026 du 10 septembre 2026. Programme limitatif du concours direct et professionnel d’admission à l’emploi d’agents des impôts.',
    value: 'Fournie',
    tone: 'success' as const,
  },
  {
    label: 'Avis de concours (épreuves, durées, coefficients, règles d’admission)',
    detail: 'Extrait fourni : page 4 sur 7, article 8 (concours direct, Contributions indirectes). Les autres pages de l’avis ne sont pas fournies.',
    value: 'Extrait fourni',
    tone: 'success' as const,
  },
  {
    label: 'Durées et coefficients des épreuves',
    detail: 'Avis, article 8 : Ordre général 3 h (coef. 02), Économie 2 h (coef. 02), Géographie 2 h (coef. 02), Mathématiques 2 h (coef. 02).',
    value: 'Officiels',
    tone: 'success' as const,
  },
  {
    label: 'Programme de 3ème (mathématiques et géographie)',
    detail: 'RAPS 3ème 2024-2025 fournie. PE T9 (projet d’arrêté) fourni comme complément ; son équivalence avec la classe de 3ème n’est pas établie.',
    value: 'Fournie',
    tone: 'success' as const,
  },
  {
    label: 'Textes et données de détail',
    detail: 'Constitution, textes sur les collectivités, Code des impôts, statistiques de l’INSTAT : non fournis.',
    value: 'À vérifier',
    tone: 'warning' as const,
  },
  {
    label: 'Sources officielles par chapitre',
    detail: 'Documents officiels fournis et portails officiels cités dans chaque chapitre.',
    value: 'Renseignées',
    tone: 'success' as const,
  },
]

export function Settings() {
  const { theme, setTheme } = useTheme()
  const progress = useProgress()
  const toast = useToast()
  const [confirm, setConfirm] = useState(false)
  const studiedCount = Object.keys(progress.studiedChapters).length
  const attemptCount = progress.attempts.length

  return (
    <div className="mx-auto max-w-[720px]">
      <PageHeader title="Réglages" subtitle="Apparence, référentiels officiels et données locales." />

      <section className="mt-7">
        <h2 className="text-[14px] font-semibold">Apparence</h2>
        <Card className="mt-3 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[13.5px] font-medium">Thème</p>
              <p className="mt-0.5 text-[12.5px] text-muted">Le choix est mémorisé dans ce navigateur.</p>
            </div>
            <div className="flex items-center gap-1.5 rounded-control bg-surface-2 p-1" role="group" aria-label="Choix du thème">
              {(
                [
                  { value: 'light', label: 'Clair', icon: Sun },
                  { value: 'dark', label: 'Sombre', icon: Moon },
                ] as const
              ).map((option) => {
                const Icon = option.icon
                const active = theme === option.value
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setTheme(option.value)}
                    aria-pressed={active}
                    className={cx(
                      'inline-flex h-8 items-center gap-1.5 rounded-tile px-3 text-[13px] font-medium transition-colors',
                      active ? 'bg-surface text-fg shadow-card' : 'text-muted hover:text-fg',
                    )}
                  >
                    <Icon className="size-4" aria-hidden />
                    {option.label}
                  </button>
                )
              })}
            </div>
          </div>
        </Card>
      </section>

      <section className="mt-7">
        <h2 className="text-[14px] font-semibold">Référentiels officiels</h2>
        <p className="mt-1 text-[12.5px] text-muted">État de traçabilité des documents du concours.</p>
        <ul className="mt-3 divide-y divide-line rounded-card bg-surface shadow-card">
          {REFERENCE_ROWS.map((row) => (
            <li key={row.label} className="flex items-start gap-3 px-4 py-3.5">
              <span className="min-w-0 flex-1">
                <span className="block text-[13.5px] font-medium">{row.label}</span>
                <span className="mt-0.5 block text-[12.5px] leading-relaxed text-muted">{row.detail}</span>
              </span>
              <Badge tone={row.tone} className="mt-0.5 shrink-0">
                {row.value}
              </Badge>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-7">
        <h2 className="text-[14px] font-semibold">Données locales</h2>
        <Card className="mt-3 p-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="min-w-0 flex-1">
              <span className="block text-[13.5px] font-medium">Progression enregistrée dans ce navigateur</span>
              <span className="mt-0.5 block text-[12.5px] leading-relaxed text-muted">
                Aucun compte n’est nécessaire. Stockage local uniquement : {studiedCount} chapitre{studiedCount > 1 ? 's' : ''} étudié
                {studiedCount > 1 ? 's' : ''}, {attemptCount} tentative{attemptCount > 1 ? 's' : ''} enregistrée{attemptCount > 1 ? 's' : ''} (QCM et
                examens blancs).
              </span>
            </span>
            <Button variant="danger" onClick={() => setConfirm(true)}>
              Réinitialiser
            </Button>
          </div>
          <p className="mt-3 text-[12.5px] leading-relaxed text-faint">
            Plus tard, une base de données et un compte personnel pourront être ajoutés pour retrouver la progression sur
            plusieurs appareils.
          </p>
        </Card>
      </section>

      <ConfirmDialog
        open={confirm}
        onClose={() => setConfirm(false)}
        onConfirm={() => {
          resetProgress()
          setConfirm(false)
          toast('Progression réinitialisée')
        }}
        title="Réinitialiser votre progression ?"
        description="Les chapitres étudiés et l’historique des QCM et examens blancs enregistrés dans ce navigateur seront supprimés. Le thème choisi est conservé."
        confirmLabel="Réinitialiser"
      />
    </div>
  )
}
