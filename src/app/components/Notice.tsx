import { Info } from 'lucide-react'
import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

/** Encadré de traçabilité : distingue ce qui est vérifié de ce qui reste à vérifier. */
export function VerificationNotice({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={cx('flex gap-3 rounded-card border border-warning/25 bg-warning-soft px-4 py-3.5', className)}>
      <Info className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden />
      <div className="min-w-0 text-[13px] leading-relaxed">
        <p className="font-semibold text-warning">{title}</p>
        <div className="mt-0.5 text-muted">{children}</div>
      </div>
    </div>
  )
}
