import {
  AlertTriangle,
  BookOpen,
  Check,
  ExternalLink,
  Globe,
  Info,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Rss,
  Search,
  Trash2,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'

import { NEWS_SOURCE_CHECKED_AT, NEWS_SOURCE_GROUP_LABEL, NEWS_SOURCES } from '../../shared/newsSources'
import { Badge, Button, Card, Checkbox, ConfirmDialog, Dialog, EmptyState, Input, PageHeader, Select, Spinner, Textarea, useToast } from '../components/ui'
import { cx } from '../lib/cx'
import { formatDate, formatDateTime } from '../lib/format'
import {
  analyzeNewsRelevance,
  EXAM_SUBJECT_LABEL,
  suggestedNewsTheme,
  type ExamSubjectId,
} from '../lib/newsRelevance'
import {
  addNews,
  deleteNews,
  fetchNewsFeed,
  fetchNewsSources,
  findDuplicate,
  NEWS_THEMES,
  NEWS_THEME_LABEL,
  normalizeTitle,
  setNewsStudied,
  updateNews,
  useNews,
  type FeedItem,
  type NewsItem,
  type NewsSourceStatus,
  type NewsTheme,
} from '../lib/news'

type TabId = 'reviser' | 'flux' | 'sources'
type SourcesState =
  | { status: 'loading' }
  | { status: 'ready'; list: NewsSourceStatus[]; checkedAt: string }
  | { status: 'error'; error: string }

interface FeedState {
  status: 'loading' | 'done' | 'error'
  items?: FeedItem[]
  fetchedAt?: string
  error?: string
}

const CHECKED_DATE = formatDate(new Date(`${NEWS_SOURCE_CHECKED_AT}T12:00:00`).getTime())

const TABS: { id: TabId; label: string }[] = [
  { id: 'reviser', label: 'À réviser' },
  { id: 'flux', label: 'Flux RSS' },
  { id: 'sources', label: 'Sources' },
]

function dateInputToTs(value: string): number | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined
  const timestamp = new Date(`${value}T12:00:00`).getTime()
  return Number.isNaN(timestamp) ? undefined : timestamp
}

function tsToDateInput(timestamp?: number): string {
  if (!timestamp) return ''
  const date = new Date(timestamp)
  if (Number.isNaN(date.getTime())) return ''
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

function feedTimestamp(value: string | null): number | undefined {
  if (!value) return undefined
  const timestamp = Date.parse(value)
  return Number.isNaN(timestamp) ? undefined : timestamp
}

function feedItemKey(sourceId: string, itemId: string): string {
  return `${sourceId}:${itemId}`
}

export function News() {
  const items = useNews()
  const toast = useToast()
  const [tab, setTab] = useState<TabId>('reviser')
  const [query, setQuery] = useState('')
  const [themeFilter, setThemeFilter] = useState<'all' | NewsTheme>('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'done'>('all')
  const [sourcesState, setSourcesState] = useState<SourcesState>({ status: 'loading' })
  const [feedStates, setFeedStates] = useState<Record<string, FeedState>>({})
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<NewsItem | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<NewsItem | null>(null)
  const [selected, setSelected] = useState<Set<string>>(() => new Set())
  const [relatedOnly, setRelatedOnly] = useState(false)

  const loadSources = useCallback(async () => {
    setSourcesState({ status: 'loading' })
    try {
      const response = await fetchNewsSources()
      setSourcesState({ status: 'ready', list: response.sources, checkedAt: response.checkedAt })
    } catch (error) {
      setSourcesState({ status: 'error', error: error instanceof Error ? error.message : 'Erreur inconnue.' })
    }
  }, [])

  useEffect(() => {
    void loadSources()
  }, [loadSources])

  const loadSource = useCallback(async (sourceId: string) => {
    setFeedStates((previous) => ({ ...previous, [sourceId]: { status: 'loading' } }))
    try {
      const response = await fetchNewsFeed(sourceId)
      setFeedStates((previous) => ({
        ...previous,
        [sourceId]: { status: 'done', items: response.items, fetchedAt: response.fetchedAt },
      }))
    } catch (error) {
      setFeedStates((previous) => ({
        ...previous,
        [sourceId]: { status: 'error', error: error instanceof Error ? error.message : 'Erreur inconnue.' },
      }))
    }
  }, [])

  const activeSources = sourcesState.status === 'ready' ? sourcesState.list.filter((source) => source.active) : []
  const anyLoading = activeSources.some((source) => feedStates[source.id]?.status === 'loading')

  const loadAllSources = useCallback(async () => {
    if (sourcesState.status !== 'ready') return
    const active = sourcesState.list.filter((source) => source.active)
    await Promise.all(active.map((source) => loadSource(source.id)))
  }, [loadSource, sourcesState])

  const todoCount = items.filter((item) => !item.studied).length
  const doneCount = items.length - todoCount

  const filteredItems = useMemo(() => {
    const needle = normalizeTitle(query)
    return items
      .filter((item) => themeFilter === 'all' || item.theme === themeFilter)
      .filter((item) => statusFilter === 'all' || (statusFilter === 'done' ? item.studied : !item.studied))
      .filter((item) => {
        if (!needle) return true
        return normalizeTitle(`${item.title} ${item.sourceName} ${item.summary} ${item.question ?? ''}`).includes(needle)
      })
      .sort((a, b) => (b.publishedAt ?? b.createdAt) - (a.publishedAt ?? a.createdAt))
  }, [items, query, statusFilter, themeFilter])

  function openAdd() {
    setEditing(null)
    setFormOpen(true)
  }

  function openEdit(item: NewsItem) {
    setEditing(item)
    setFormOpen(true)
  }

  function saveFeedItem(item: FeedItem, source: NewsSourceStatus) {
    const relevance = analyzeNewsRelevance(item.title, item.excerpt, item.categories)
    addNews({
      title: item.title,
      sourceName: source.name,
      sourceUrl: source.siteUrl,
      url: item.url,
      publishedAt: feedTimestamp(item.publishedAt),
      summary: item.excerpt,
      theme: suggestedNewsTheme(relevance.subjects),
      origin: 'rss',
    })
    setSelected((previous) => {
      if (!previous.has(feedItemKey(source.id, item.id))) return previous
      const next = new Set(previous)
      next.delete(feedItemKey(source.id, item.id))
      return next
    })
    toast('Article enregistré dans « À réviser »')
  }

  // --- Sélection multiple dans les flux RSS --------------------------------

  const loadedFeedCount = activeSources.reduce((total, source) => {
    const state = feedStates[source.id]
    return total + (state?.status === 'done' && state.items ? state.items.length : 0)
  }, 0)

  const selectedCount = useMemo(() => {
    let count = 0
    for (const source of activeSources) {
      const state = feedStates[source.id]
      if (state?.status !== 'done' || !state.items) continue
      for (const item of state.items) {
        if (selected.has(feedItemKey(source.id, item.id))) count++
      }
    }
    return count
  }, [activeSources, feedStates, selected])

  function toggleSelect(key: string) {
    setSelected((previous) => {
      const next = new Set(previous)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  function selectRelatedItems() {
    const next = new Set(selected)
    for (const source of activeSources) {
      const state = feedStates[source.id]
      if (state?.status !== 'done' || !state.items) continue
      for (const item of state.items) {
        const relevance = analyzeNewsRelevance(item.title, item.excerpt, item.categories)
        if (relevance.subjects.length === 0) continue
        if (findDuplicate(items, { title: item.title, url: item.url })) continue
        next.add(feedItemKey(source.id, item.id))
      }
    }
    setSelected(next)
  }

  function saveSelectedItems() {
    let savedCount = 0
    let skippedExisting = 0
    const added: NewsItem[] = []
    for (const source of activeSources) {
      const state = feedStates[source.id]
      if (state?.status !== 'done' || !state.items) continue
      for (const item of state.items) {
        if (!selected.has(feedItemKey(source.id, item.id))) continue
        if (findDuplicate([...items, ...added], { title: item.title, url: item.url })) {
          skippedExisting++
          continue
        }
        const relevance = analyzeNewsRelevance(item.title, item.excerpt, item.categories)
        const created = addNews({
          title: item.title,
          sourceName: source.name,
          sourceUrl: source.siteUrl,
          url: item.url,
          publishedAt: feedTimestamp(item.publishedAt),
          summary: item.excerpt,
          theme: suggestedNewsTheme(relevance.subjects),
          origin: 'rss',
        })
        added.push(created)
        savedCount++
      }
    }
    setSelected(new Set())
    const parts = [`${savedCount} article${savedCount > 1 ? 's' : ''} enregistré${savedCount > 1 ? 's' : ''}`]
    if (skippedExisting > 0) parts.push(`${skippedExisting} déjà présent${skippedExisting > 1 ? 's' : ''}`)
    toast(`Sélection : ${parts.join(', ')}`)
  }

  const hasFilters = query.trim() !== '' || themeFilter !== 'all' || statusFilter !== 'all'

  return (
    <div>
      <PageHeader
        title="Actualités à réviser"
        subtitle="Culture générale et économie, classées par thème et par date."
        actions={
          <Button variant="primary" onClick={openAdd}>
            <Plus />
            Ajouter une actualité
          </Button>
        }
      />

      <div className="mt-5 flex gap-3 rounded-card border border-info/20 bg-info-soft px-4 py-3.5">
        <Info className="mt-0.5 size-4 shrink-0 text-info" aria-hidden />
        <div className="min-w-0 text-[13px] leading-relaxed">
          <p className="font-semibold text-info">Saisie manuelle et flux RSS vérifiés</p>
          <p className="mt-0.5 text-muted">
            Vous enregistrez vous-même les actualités à réviser. Les flux RSS actifs sont lus par le Worker à partir d’une liste de
            sources vérifiées : titre, date, court extrait et lien vers l’article d’origine uniquement. Aucun scraping, aucune copie
            intégrale, aucune clé dans le navigateur.
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-1.5 rounded-control bg-surface-2 p-1" role="tablist" aria-label="Sections des actualités">
        {TABS.map((entry) => {
          const active = tab === entry.id
          const count = entry.id === 'reviser' ? items.length : entry.id === 'flux' ? activeSources.length : sourcesState.status === 'ready' ? sourcesState.list.length : undefined
          return (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(entry.id)}
              className={`inline-flex h-8 items-center gap-1.5 rounded-tile px-3 text-[13px] font-medium transition-colors ${
                active ? 'bg-surface text-fg shadow-card' : 'text-muted hover:text-fg'
              }`}
            >
              {entry.id === 'reviser' ? <BookOpen className="size-4" aria-hidden /> : entry.id === 'flux' ? <Rss className="size-4" aria-hidden /> : <Globe className="size-4" aria-hidden />}
              {entry.label}
              {count !== undefined && <span className="rounded-[6px] bg-surface-2 px-1.5 text-[11.5px] text-muted">{count}</span>}
            </button>
          )
        })}
      </div>

      {tab === 'reviser' && (
        <section className="mt-5" aria-label="Actualités enregistrées">
          {items.length === 0 ? (
            <Card>
              <EmptyState
                icon={<BookOpen />}
                title="Aucune actualité enregistrée"
                description="Ajoutez une actualité avec vos propres mots, ou parcourez les flux RSS actifs pour choisir un article à conserver."
                action={
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <Button variant="primary" onClick={openAdd}>
                      <Plus />
                      Ajouter une actualité
                    </Button>
                    <Button onClick={() => setTab('flux')}>
                      <Rss />
                      Parcourir les flux RSS
                    </Button>
                  </div>
                }
              />
            </Card>
          ) : (
            <>
              <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-muted">
                <span>
                  {items.length} actualité{items.length > 1 ? 's' : ''} · {todoCount} à réviser · {doneCount} révisée{doneCount > 1 ? 's' : ''}
                </span>
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_auto_auto]">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-faint" aria-hidden />
                  <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher un titre, une source, un thème…" aria-label="Rechercher dans les actualités" className="pl-9" />
                </div>
                <Select value={themeFilter} onChange={(event) => setThemeFilter(event.target.value as 'all' | NewsTheme)} aria-label="Filtrer par thème">
                  <option value="all">Tous les thèmes</option>
                  {NEWS_THEMES.map((theme) => (
                    <option key={theme.value} value={theme.value}>
                      {theme.label}
                    </option>
                  ))}
                </Select>
                <Select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as 'all' | 'todo' | 'done')} aria-label="Filtrer par état de révision">
                  <option value="all">Toutes</option>
                  <option value="todo">À réviser</option>
                  <option value="done">Révisées</option>
                </Select>
              </div>

              {filteredItems.length === 0 ? (
                <div className="mt-4 rounded-card bg-surface shadow-card">
                  <EmptyState
                    icon={<Search />}
                    title="Aucune actualité ne correspond aux filtres"
                    description="Modifiez la recherche ou les filtres."
                    action={
                      <Button
                        onClick={() => {
                          setQuery('')
                          setThemeFilter('all')
                          setStatusFilter('all')
                        }}
                      >
                        Effacer les filtres
                      </Button>
                    }
                  />
                </div>
              ) : (
                <ul className="mt-4 space-y-3">
                  {filteredItems.map((item) => (
                    <li key={item.id}>
                      <Card className="p-4 sm:p-5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Badge tone={item.origin === 'rss' ? 'info' : 'neutral'}>{item.origin === 'rss' ? 'Flux RSS' : 'Saisie manuelle'}</Badge>
                          <Badge tone="accent">{NEWS_THEME_LABEL[item.theme]}</Badge>
                          {item.studied ? <Badge tone="success">Révisée</Badge> : <Badge tone="warning">À réviser</Badge>}
                        </div>
                        <h2 className="mt-2 text-[15px] font-semibold leading-snug">
                          {item.url ? (
                            <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-baseline gap-1 hover:text-accent">
                              {item.title}
                              <ExternalLink className="size-3.5 shrink-0 opacity-60" aria-hidden />
                            </a>
                          ) : (
                            item.title
                          )}
                        </h2>
                        <p className="mt-1 text-[12.5px] text-faint">
                          {item.sourceName} · {item.publishedAt ? formatDate(item.publishedAt) : 'Date non renseignée'}
                        </p>
                        {item.summary && <p className="mt-3 whitespace-pre-line text-[13.5px] leading-relaxed text-muted">{item.summary}</p>}
                        {item.origin === 'rss' && (
                          <p className="mt-2 text-[12px] leading-relaxed text-faint">
                            Extrait court du flux RSS : complétez le résumé avec vos propres mots avec « Modifier ».
                          </p>
                        )}
                        {item.question && (
                          <div className="mt-3 rounded-tile bg-surface-2 px-3 py-2.5">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-faint">Question de révision</p>
                            <p className="mt-1 text-[13.5px] leading-relaxed">{item.question}</p>
                          </div>
                        )}
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          <Button
                            size="sm"
                            variant={item.studied ? 'secondary' : 'primary'}
                            onClick={() => {
                              setNewsStudied(item.id, !item.studied)
                              toast(item.studied ? 'Actualité remise à réviser' : 'Actualité marquée comme révisée')
                            }}
                          >
                            {item.studied ? <RotateCcw /> : <Check />}
                            {item.studied ? 'Remettre à réviser' : 'Marquer comme révisée'}
                          </Button>
                          <Button size="sm" variant="secondary" onClick={() => openEdit(item)}>
                            <Pencil />
                            Modifier
                          </Button>
                          {item.url && (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-8 items-center gap-1.5 rounded-tile px-3 text-[13px] font-medium text-muted transition-colors hover:bg-surface-2 hover:text-fg [&_svg]:size-4"
                            >
                              <ExternalLink aria-hidden />
                              Article d’origine
                            </a>
                          )}
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-danger hover:bg-danger-soft hover:text-danger sm:ml-auto"
                            onClick={() => setDeleteTarget(item)}
                            aria-label={`Supprimer ${item.title}`}
                          >
                            <Trash2 />
                            Supprimer
                          </Button>
                        </div>
                      </Card>
                    </li>
                  ))}
                </ul>
              )}
              {hasFilters && filteredItems.length > 0 && (
                <p className="mt-3 text-[12px] text-faint">
                  {filteredItems.length} résultat{filteredItems.length > 1 ? 's' : ''} sur {items.length}.
                </p>
              )}
            </>
          )}
        </section>
      )}

      {tab === 'flux' && (
        <section className="mt-5" aria-label="Flux RSS">
          {sourcesState.status === 'loading' && (
            <Card className="flex items-center gap-3 p-5 text-[13.5px] text-muted">
              <Spinner />
              Vérification des connecteurs du Worker…
            </Card>
          )}

          {sourcesState.status === 'error' && (
            <Card className="p-5">
              <div className="flex gap-3">
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden />
                <div className="min-w-0 flex-1 text-[13px] leading-relaxed">
                  <p className="font-semibold text-warning">Connecteurs indisponibles pour l’instant</p>
                  <p className="mt-0.5 text-muted">
                    Impossible de lire la liste des sources depuis le Worker ({sourcesState.error}) La saisie manuelle reste disponible.
                  </p>
                  <Button size="sm" className="mt-3" onClick={() => void loadSources()}>
                    <RefreshCw />
                    Réessayer
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {sourcesState.status === 'ready' && (
            <>
              <Card className="p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <h2 className="text-[14px] font-semibold">Lecture par le Worker</h2>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
                      {activeSources.length} source{activeSources.length > 1 ? 's' : ''} RSS active{activeSources.length > 1 ? 's' : ''}. Le
                      Worker lit le flux public de chaque source, sans scraping ni clé exposée. Les articles ne sont pas enregistrés
                      automatiquement : vous choisissez ceux à conserver pour vos révisions. Les autres sources restent en saisie
                      manuelle.
                    </p>
                  </div>
                  <Button variant="primary" onClick={() => void loadAllSources()} loading={anyLoading} disabled={activeSources.length === 0}>
                    {!anyLoading && <RefreshCw />}
                    {anyLoading ? 'Chargement…' : Object.keys(feedStates).length > 0 ? 'Actualiser tous les flux' : 'Charger les flux actifs'}
                  </Button>
                </div>
                {loadedFeedCount > 0 && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3.5">
                    <label className="flex cursor-pointer items-center gap-2 text-[13px] text-muted">
                      <Checkbox checked={relatedOnly} onChange={(event) => setRelatedOnly(event.target.checked)} />
                      <span>Afficher seulement les articles en lien avec les épreuves</span>
                    </label>
                    <p className="text-[12px] leading-relaxed text-faint">
                      Repérage automatique par mots-clés : une suggestion à vérifier avant d’enregistrer.
                    </p>
                  </div>
                )}
              </Card>

              {loadedFeedCount > 0 && (
                <Card className="mt-3 flex flex-wrap items-center justify-between gap-3 p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Button size="sm" onClick={selectRelatedItems} disabled={loadedFeedCount === 0}>
                      <Check />
                      Sélectionner les articles liés
                    </Button>
                    {selectedCount > 0 && (
                      <Button size="sm" variant="ghost" onClick={() => setSelected(new Set())}>
                        Effacer la sélection
                      </Button>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[12.5px] text-muted">
                      {selectedCount} article{selectedCount > 1 ? 's' : ''} sélectionné{selectedCount > 1 ? 's' : ''}
                    </span>
                    <Button size="sm" variant="primary" disabled={selectedCount === 0} onClick={saveSelectedItems}>
                      <Plus />
                      Enregistrer la sélection
                    </Button>
                  </div>
                </Card>
              )}

              {activeSources.length === 0 ? (
                <Card className="mt-3">
                  <EmptyState icon={<Rss />} title="Aucune source RSS active" description="Utilisez la saisie manuelle pour enregistrer une actualité." action={<Button onClick={openAdd}><Plus />Ajouter une actualité</Button>} />
                </Card>
              ) : (
                <div className="mt-3 space-y-3">
                  {activeSources.map((source) => {
                    const state = feedStates[source.id]
                    return (
                      <Card key={source.id} className="p-4 sm:p-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h2 className="text-[14px] font-semibold">{source.name}</h2>
                              <Badge tone="info" dot>
                                RSS
                              </Badge>
                              <span className="text-[11.5px] text-faint">{NEWS_SOURCE_GROUP_LABEL[source.group]}</span>
                            </div>
                            <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{source.note}</p>
                          </div>
                          <Button size="sm" loading={state?.status === 'loading'} onClick={() => void loadSource(source.id)}>
                            {state?.status !== 'loading' && (state?.status === 'done' ? <RefreshCw /> : <Rss />)}
                            {state?.status === 'loading' ? 'Chargement…' : state?.status === 'done' ? 'Actualiser' : 'Charger'}
                          </Button>
                        </div>

                        {state?.status === 'error' && (
                          <p className="mt-3 rounded-tile bg-danger-soft px-3 py-2 text-[12.5px] leading-relaxed text-danger">{state.error}</p>
                        )}

                        {state?.status === 'done' && (
                          <>
                            <p className="mt-3 text-[12px] text-faint">
                              {state.items && state.items.length > 0
                                ? `${state.items.length} article${state.items.length > 1 ? 's' : ''} dans le flux`
                                : 'Aucun article dans ce flux pour l’instant'}
                              {state.fetchedAt ? ` · lu le ${formatDateTime(Date.parse(state.fetchedAt))}` : ''}
                            </p>
                            {state.items && state.items.length > 0 && (() => {
                              const rows = state.items.map((feedItem) => {
                                const saved = findDuplicate(items, { title: feedItem.title, url: feedItem.url })
                                const relevance = analyzeNewsRelevance(feedItem.title, feedItem.excerpt, feedItem.categories)
                                return { feedItem, saved, relevance }
                              })
                              const visible = relatedOnly ? rows.filter((row) => row.relevance.subjects.length > 0) : rows
                              if (visible.length === 0) {
                                return (
                                  <p className="mt-2 border-t border-line pt-3 text-[12.5px] text-faint">
                                    Aucun article de ce flux ne correspond aux mots-clés du programme pour l’instant.
                                  </p>
                                )
                              }
                              return (
                              <ul className="mt-2 divide-y divide-line border-t border-line">
                                {visible.map(({ feedItem, saved, relevance }) => {
                                  const key = feedItemKey(source.id, feedItem.id)
                                  const related = relevance.subjects.length > 0
                                  const checked = selected.has(key)
                                  return (
                                    <li key={feedItem.id} className="py-3">
                                      <div
                                        className={cx(
                                          'flex flex-wrap items-start justify-between gap-2',
                                          related && 'rounded-tile border-l-2 border-accent bg-accent-soft/50 py-2 pl-2.5 pr-2',
                                        )}
                                      >
                                        <div className="flex min-w-0 flex-1 items-start gap-2.5">
                                          {saved ? (
                                            <span className="mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-[6px] bg-success-soft text-success" aria-hidden>
                                              <Check className="size-3" />
                                            </span>
                                          ) : (
                                            <Checkbox
                                              checked={checked}
                                              onChange={() => toggleSelect(key)}
                                              aria-label={`Sélectionner ${feedItem.title}`}
                                              className="mt-0.5"
                                            />
                                          )}
                                          <div className="min-w-0 flex-1">
                                            <a
                                              href={feedItem.url}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="text-[13.5px] font-medium leading-snug hover:text-accent"
                                            >
                                              {feedItem.title}
                                              <ExternalLink className="ml-1 inline size-3.5 opacity-60" aria-hidden />
                                            </a>
                                            {related && (
                                              <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                                                {relevance.subjects.map((subject: ExamSubjectId) => (
                                                  <Badge key={subject} tone="accent">
                                                    {EXAM_SUBJECT_LABEL[subject]}
                                                  </Badge>
                                                ))}
                                                <span className="text-[11.5px] text-faint">
                                                  Mots-clés : {relevance.matchedTerms.slice(0, 4).join(', ')}
                                                </span>
                                              </div>
                                            )}
                                            <p className="mt-0.5 text-[11.5px] text-faint">
                                              {feedItem.publishedAt ? formatDateTime(Date.parse(feedItem.publishedAt)) : 'Date non communiquée'}
                                            </p>
                                            {feedItem.excerpt && <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{feedItem.excerpt}</p>}
                                          </div>
                                        </div>
                                        {saved ? (
                                          <Badge tone="success" className="shrink-0">
                                            <Check className="size-3.5" aria-hidden />
                                            Enregistrée
                                          </Badge>
                                        ) : (
                                          <Button size="sm" onClick={() => saveFeedItem(feedItem, source)}>
                                            <Plus />
                                            Enregistrer
                                          </Button>
                                        )}
                                      </div>
                                    </li>
                                  )
                                })}
                              </ul>
                              )
                            })()}
                          </>
                        )}
                      </Card>
                    )
                  })}
                </div>
              )}
            </>
          )}
        </section>
      )}

      {tab === 'sources' && (
        <section className="mt-5 space-y-3" aria-label="Sources">
          <Card className="p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold">Contrôle des sources</h2>
              <Badge tone="neutral">Vérifié le {CHECKED_DATE}</Badge>
            </div>
            <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
              Une source est active seulement si un flux RSS public, déclaré par le site, a répondu correctement au contrôle. Les
              sources sans flux vérifié restent accessibles par la saisie manuelle. Aucune adresse n’est devinée ni contournée.
            </p>
            {sourcesState.status === 'error' && (
              <p className="mt-3 rounded-tile bg-warning-soft px-3 py-2 text-[12.5px] text-warning">
                La liste dynamique du Worker n’a pas pu être lue ({sourcesState.error}). Les informations ci-dessous viennent du
                registre intégré.
              </p>
            )}
          </Card>

          <Card className="p-4 sm:p-5">
            <h2 className="text-[14px] font-semibold">Connecteurs actifs ({NEWS_SOURCES.filter((source) => source.active).length})</h2>
            <ul className="mt-3 divide-y divide-line">
              {NEWS_SOURCES.filter((source) => source.active).map((source) => (
                <li key={source.id} className="flex flex-wrap items-start gap-3 py-3 first:pt-0 last:pb-0">
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      {source.siteUrl ? (
                        <a href={source.siteUrl} target="_blank" rel="noopener noreferrer" className="text-[13.5px] font-medium hover:text-accent">
                          {source.name}
                          <ExternalLink className="ml-1 inline size-3.5 opacity-60" aria-hidden />
                        </a>
                      ) : (
                        <span className="text-[13.5px] font-medium">{source.name}</span>
                      )}
                      <span className="text-[11.5px] text-faint">{NEWS_SOURCE_GROUP_LABEL[source.group]}</span>
                    </span>
                    <span className="mt-0.5 block text-[12.5px] leading-relaxed text-muted">{source.note}</span>
                  </span>
                  <Badge tone="success" dot className="shrink-0">
                    RSS actif
                  </Badge>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-4 sm:p-5">
            <h2 className="text-[14px] font-semibold">Sans connecteur vérifié — saisie manuelle uniquement ({NEWS_SOURCES.filter((source) => !source.active).length})</h2>
            <ul className="mt-3 divide-y divide-line">
              {NEWS_SOURCES.filter((source) => !source.active).map((source) => (
                <li key={source.id} className="flex flex-wrap items-start gap-3 py-3 first:pt-0 last:pb-0">
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      {source.siteUrl ? (
                        <a href={source.siteUrl} target="_blank" rel="noopener noreferrer" className="text-[13.5px] font-medium hover:text-accent">
                          {source.name}
                          <ExternalLink className="ml-1 inline size-3.5 opacity-60" aria-hidden />
                        </a>
                      ) : (
                        <span className="text-[13.5px] font-medium">{source.name}</span>
                      )}
                      <span className="text-[11.5px] text-faint">{NEWS_SOURCE_GROUP_LABEL[source.group]}</span>
                    </span>
                    <span className="mt-0.5 block text-[12.5px] leading-relaxed text-muted">{source.note}</span>
                  </span>
                  <Badge tone="neutral" dot className="shrink-0">
                    Saisie manuelle
                  </Badge>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-4 sm:p-5">
            <h2 className="text-[14px] font-semibold">Règles de collecte</h2>
            <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-muted">
              <li>Seuls les flux RSS publics des sources actives sont lus, et uniquement par le Worker.</li>
              <li>Le navigateur ne choisit jamais d’adresse : il demande une source par son identifiant. Le Worker n’accepte que sa liste blanche.</li>
              <li>Aucun scraping et aucun contournement des restrictions d’un site (pages bloquées, paywalls ou vérifications anti-robot).</li>
              <li>Aucun article n’est recopié en entier : titre, date, court extrait et lien vers l’article d’origine sont affichés.</li>
              <li>Aucune clé n’est utilisée dans le navigateur. Si une API autorisée avec clé est ajoutée plus tard, la clé sera un secret du Worker.</li>
              <li>Aucune API d’actualités publique autorisée n’est branchée aujourd’hui : les sources institutionnelles listées restent en saisie manuelle.</li>
            </ul>
          </Card>
        </section>
      )}

      <NewsFormDialog
        open={formOpen}
        item={editing}
        items={items}
        onClose={() => setFormOpen(false)}
        onSaved={(mode) => {
          setFormOpen(false)
          if (mode === 'created') setTab('reviser')
          toast(mode === 'created' ? 'Actualité enregistrée' : 'Actualité modifiée')
        }}
      />

      <ConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteNews(deleteTarget.id)
            toast('Actualité supprimée')
          }
          setDeleteTarget(null)
        }}
        title="Supprimer cette actualité ?"
        description={deleteTarget ? `« ${deleteTarget.title} » sera supprimée de ce navigateur.` : ''}
        confirmLabel="Supprimer"
      />
    </div>
  )
}

function NewsFormDialog({
  open,
  item,
  items,
  onClose,
  onSaved,
}: {
  open: boolean
  item: NewsItem | null
  items: NewsItem[]
  onClose: () => void
  onSaved: (mode: 'created' | 'updated') => void
}) {
  const [title, setTitle] = useState('')
  const [sourceName, setSourceName] = useState('')
  const [publishedDate, setPublishedDate] = useState('')
  const [url, setUrl] = useState('')
  const [theme, setTheme] = useState<NewsTheme>('autre')
  const [summary, setSummary] = useState('')
  const [question, setQuestion] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return
    setTitle(item?.title ?? '')
    setSourceName(item?.sourceName ?? '')
    setPublishedDate(item ? tsToDateInput(item.publishedAt) : tsToDateInput(Date.now()))
    setUrl(item?.url ?? '')
    setTheme(item?.theme ?? 'autre')
    setSummary(item?.summary ?? '')
    setQuestion(item?.question ?? '')
    setError('')
  }, [open, item])

  const trimmedUrl = url.trim()
  const urlValid = trimmedUrl === '' || /^https?:\/\/[^\s]+$/i.test(trimmedUrl)
  const duplicate = findDuplicate(items, { title, url: urlValid ? trimmedUrl : undefined }, item?.id)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanTitle = title.trim()
    const cleanSource = sourceName.trim()
    const cleanSummary = summary.trim()
    if (!cleanTitle) {
      setError('Indiquez un titre.')
      return
    }
    if (!cleanSource) {
      setError('Indiquez la source (média ou institution).')
      return
    }
    if (!urlValid) {
      setError('Le lien doit commencer par http:// ou https://.')
      return
    }
    if (!cleanSummary) {
      setError('Rédigez un résumé original, même court.')
      return
    }
    const payload = {
      title: cleanTitle,
      sourceName: cleanSource,
      publishedAt: dateInputToTs(publishedDate),
      url: trimmedUrl || undefined,
      theme,
      summary: cleanSummary,
      question: question.trim() || undefined,
    }
    if (item) {
      updateNews(item.id, payload)
      onSaved('updated')
    } else {
      addNews({ ...payload, origin: 'manuelle' })
      onSaved('created')
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={item ? 'Modifier l’actualité' : 'Ajouter une actualité'}
      description="Elle est enregistrée dans ce navigateur. Rédigez le résumé avec vos propres mots ; ne recopiez pas l’article."
      width={580}
      footer={
        <>
          <Button onClick={onClose}>Annuler</Button>
          <Button variant="primary" type="submit" form="news-form">
            {item ? 'Enregistrer les modifications' : 'Enregistrer l’actualité'}
          </Button>
        </>
      }
    >
      <form id="news-form" onSubmit={handleSubmit} className="space-y-4" noValidate>
        {item?.origin === 'rss' && (
          <p className="rounded-tile bg-info-soft px-3 py-2 text-[12.5px] leading-relaxed text-info">
            Article importé d’un flux RSS : l’extrait d’origine est court. Complétez le résumé et choisissez le thème.
          </p>
        )}

        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] font-medium text-fg">Titre</span>
          <Input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Titre de l’actualité" autoFocus />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-fg">Source</span>
            <Input value={sourceName} onChange={(event) => setSourceName(event.target.value)} placeholder="Média ou institution" list="news-source-names" />
            <datalist id="news-source-names">
              {NEWS_SOURCES.map((source) => (
                <option key={source.id} value={source.name} />
              ))}
            </datalist>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-fg">Date de publication</span>
            <Input type="date" value={publishedDate} onChange={(event) => setPublishedDate(event.target.value)} />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-fg">Thème</span>
            <Select value={theme} onChange={(event) => setTheme(event.target.value as NewsTheme)}>
              {NEWS_THEMES.map((entry) => (
                <option key={entry.value} value={entry.value}>
                  {entry.label}
                </option>
              ))}
            </Select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-fg">Lien vers l’article (facultatif)</span>
            <Input value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://…" inputMode="url" />
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] font-medium text-fg">Résumé original</span>
          <Textarea value={summary} onChange={(event) => setSummary(event.target.value)} rows={4} placeholder="Ce qu’il faut retenir, avec vos propres mots…" />
          <span className="text-[12px] text-faint">Ne recopiez pas l’article : résumez-le et rattachez-le au programme du concours.</span>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] font-medium text-fg">Question de révision (facultative)</span>
          <Textarea value={question} onChange={(event) => setQuestion(event.target.value)} rows={2} placeholder="Exemple : Quelle institution intervient et pour quelle compétence ?" />
        </label>

        {duplicate && (
          <p className="flex gap-2 rounded-tile bg-warning-soft px-3 py-2 text-[12.5px] leading-relaxed text-warning">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
            <span>
              Une actualité proche est déjà enregistrée : « {duplicate.title} ». Vous pouvez continuer si c’est un autre angle ou une
              mise à jour.
            </span>
          </p>
        )}

        {error && (
          <p role="alert" className="rounded-tile bg-danger-soft px-3 py-2 text-[12.5px] text-danger">
            {error}
          </p>
        )}
      </form>
    </Dialog>
  )
}
