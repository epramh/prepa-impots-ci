import { Calculator, FileText, Landmark, Map, type LucideIcon } from 'lucide-react'

import type { SubjectIcon } from '../data/curriculum'

const icons: Record<SubjectIcon, LucideIcon> = {
  'file-text': FileText,
  landmark: Landmark,
  map: Map,
  calculator: Calculator,
}

export function SubjectGlyph({ icon, className }: { icon: SubjectIcon; className?: string }) {
  const Icon = icons[icon]
  return <Icon className={className} aria-hidden />
}
