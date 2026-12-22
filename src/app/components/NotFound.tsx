import { ArrowLeft, Search } from 'lucide-react'
import { Link } from 'react-router'

import { Card } from './ui'

export function NotFound({ title, backTo, backLabel }: { title: string; backTo: string; backLabel: string }) {
  return (
    <Card className="mx-auto mt-10 max-w-md p-8 text-center">
      <div className="mx-auto grid size-12 place-items-center rounded-card bg-surface-2 text-muted">
        <Search className="size-5" aria-hidden />
      </div>
      <h1 className="mt-4 text-[18px] font-semibold tracking-tight">{title}</h1>
      <p className="mt-1 text-[13.5px] text-muted">Ce contenu n’existe pas ou n’est plus disponible.</p>
      <Link
        to={backTo}
        className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-control bg-accent px-3.5 text-[13.5px] font-medium text-white transition-colors hover:bg-accent-deep"
      >
        <ArrowLeft className="size-4" aria-hidden />
        {backLabel}
      </Link>
    </Card>
  )
}
