import { VerificationNotice } from '../components/Notice'
import { Badge, Card, PageHeader } from '../components/ui'

const MODULES = [
  { title: 'Carte interactive', description: 'Fond OpenStreetMap, limites administratives en GeoJSON, zoom, déplacement et sélection des territoires.' },
  { title: 'Six couches économiques', description: 'Agriculture et élevage, ressources minières, pêche et aquaculture, industries, ports et transports, tourisme.' },
  { title: 'Fiches territoriales', description: 'Régions, districts et principales localités, avec les informations disponibles et leurs sources.' },
  { title: 'Statistiques économiques', description: 'Indicateurs nationaux et comparaisons régionales, avec valeur, unité, année, territoire et source.' },
]

export function Atlas() {
  return (
    <div>
      <PageHeader title="Madagascar Économie Atlas" subtitle="Explorer. Comprendre. Mémoriser." />

      <VerificationNotice title="Page prévue après l’étape 2" className="mt-5">
        L’atlas sera intégré à cette application sous forme de page : carte Leaflet, couches thématiques, fiches territoriales et
        statistiques. Aucune donnée géographique ou économique n’est publiée ici pour l’instant. Les données réelles ne seront
        affichées qu’avec leur source, leur année et leur unité.
      </VerificationNotice>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {MODULES.map((module, index) => (
          <Card key={module.title} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-tile bg-accent-soft text-[12.5px] font-semibold text-accent">
                {index + 1}
              </span>
              <Badge tone="neutral">À venir</Badge>
            </div>
            <h2 className="mt-3 text-[14px] font-semibold">{module.title}</h2>
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{module.description}</p>
          </Card>
        ))}
      </div>

      <Card className="mt-3 p-5">
        <h2 className="text-[14px] font-semibold">Règles de fiabilité</h2>
        <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-muted">
          <li>Aucune statistique inventée : chaque indicateur garde sa source, son unité et son année.</li>
          <li>Les données de démonstration, s’il y en a, sont identifiées clairement et ne sont pas présentées comme réelles.</li>
          <li>Les limites administratives proviennent d’un fichier GeoJSON documenté et remplaçable.</li>
          <li>Les données manquantes sont signalées, sans valeur par défaut.</li>
        </ul>
      </Card>
    </div>
  )
}
