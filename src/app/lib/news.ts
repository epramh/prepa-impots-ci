import { useSyncExternalStore } from 'react'

import type { NewsSourceGroup, NewsSourceKind } from '../../shared/newsSources'

// Actualités enregistrées dans le navigateur (localStorage). La saisie
// manuelle et les articles conservés depuis les flux RSS vivent ici ; les flux
// eux-mêmes sont lus par le Worker à la demande, sans scraping ni clé exposée.

const KEY = 'prepa-ci:news:v1'
const MAX_ITEMS = 300

export type NewsTheme = 'economie' | 'politique' | 'social' | 'international' | 'institutions' | 'environnement' | 'autre'
export type NewsOrigin = 'manuelle' | 'rss'

export const NEWS_THEMES: { value: NewsTheme; label: string }[] = [
  { value: 'economie', label: 'Économie et finances' },
  { value: 'politique', label: 'Politique et institutions' },
  { value: 'international', label: 'International' },
  { value: 'social', label: 'Social et société' },
  { value: 'institutions', label: 'Administration et droit' },
  { value: 'environnement', label: 'Environnement et ressources' },
  { value: 'autre', label: 'Autre' },
]

export const NEWS_THEME_LABEL: Record<NewsTheme, string> = Object.fromEntries(
  NEWS_THEMES.map((theme) => [theme.value, theme.label]),
) as Record<NewsTheme, string>

export interface NewsItem {
  id: string
  title: string
  sourceName: string
  sourceUrl?: string
  url?: string
  /** Date de publication de l'article (ms), si connue. */
  publishedAt?: number
  /** Résumé rédigé par l'utilisateur, ou court extrait du flux à compléter. */
  summary: string
  /** Question de révision facultative. */
  question?: string
  theme: NewsTheme
  origin: NewsOrigin
  studied: boolean
  studiedAt?: number
  createdAt: number
  updatedAt?: number
}

export type NewsInput = Omit<NewsItem, 'id' | 'createdAt' | 'studied' | 'studiedAt' | 'updatedAt'>

// --- Stockage local, même principe que progress.ts -------------------------

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

const THEME_VALUES = new Set<string>(NEWS_THEMES.map((theme) => theme.value))

function sanitizeItem(value: unknown): NewsItem | null {
  if (!isRecord(value)) return null
  if (typeof value.id !== 'string' || typeof value.title !== 'string' || typeof value.createdAt !== 'number') return null
  if (typeof value.sourceName !== 'string' || typeof value.summary !== 'string') return null
  if (!value.title.trim()) return null
  const theme = typeof value.theme === 'string' && THEME_VALUES.has(value.theme) ? (value.theme as NewsTheme) : 'autre'
  return {
    id: value.id,
    title: value.title,
    sourceName: value.sourceName,
    sourceUrl: typeof value.sourceUrl === 'string' && /^https?:\/\//i.test(value.sourceUrl) ? value.sourceUrl : undefined,
    url: typeof value.url === 'string' && /^https?:\/\//i.test(value.url) ? value.url : undefined,
    publishedAt: typeof value.publishedAt === 'number' && Number.isFinite(value.publishedAt) ? value.publishedAt : undefined,
    summary: value.summary,
    question: typeof value.question === 'string' && value.question.trim() ? value.question : undefined,
    theme,
    origin: value.origin === 'rss' ? 'rss' : 'manuelle',
    studied: value.studied === true,
    studiedAt: typeof value.studiedAt === 'number' ? value.studiedAt : undefined,
    createdAt: value.createdAt,
    updatedAt: typeof value.updatedAt === 'number' ? value.updatedAt : undefined,
  }
}

function read(): NewsItem[] {
  try {
    if (typeof localStorage === 'undefined') return []
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    const list = isRecord(parsed) ? parsed.items : null
    if (!Array.isArray(list)) return []
    return list.map(sanitizeItem).filter((item): item is NewsItem => item !== null)
  } catch {
    return []
  }
}

let state: NewsItem[] = read()
const listeners = new Set<() => void>()
const EMPTY: NewsItem[] = []

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function persist(next: NewsItem[]) {
  state = next
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(KEY, JSON.stringify({ items: next }))
  } catch {
    /* stockage indisponible : les actualités restent en mémoire pour cette session */
  }
  for (const listener of listeners) listener()
}

export function useNews(): NewsItem[] {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => EMPTY,
  )
}

export function addNews(input: NewsInput): NewsItem {
  const now = Date.now()
  const item: NewsItem = {
    ...input,
    id: crypto.randomUUID(),
    studied: false,
    createdAt: now,
  }
  persist([item, ...state].slice(0, MAX_ITEMS))
  return item
}

export function updateNews(id: string, patch: Partial<NewsInput>): void {
  persist(state.map((item) => (item.id === id ? { ...item, ...patch, updatedAt: Date.now() } : item)))
}

export function setNewsStudied(id: string, studied: boolean): void {
  const item = state.find((entry) => entry.id === id)
  persist(
    state.map((entry) =>
      entry.id === id ? { ...entry, studied, studiedAt: studied ? Date.now() : undefined } : entry,
    ),
  )
  void item
}

export function deleteNews(id: string): void {
  persist(state.filter((item) => item.id !== id))
}

// --- Doublons ---------------------------------------------------------------

/** Compare deux adresses sans tenir compte du protocole, du « www », d'une barre finale, du fragment ni des paramètres de suivi. */
export function normalizeUrl(value: string | undefined): string | null {
  if (!value) return null
  try {
    const url = new URL(value.trim())
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null
    const host = url.hostname.toLowerCase().replace(/^www\./, '')
    const params = [...url.searchParams.entries()]
      .filter(([key]) => !/^(utm_|fbclid$|gclid$|ref$)/i.test(key))
      .sort(([a], [b]) => a.localeCompare(b))
    const query = params.length ? `?${new URLSearchParams(params).toString()}` : ''
    const path = url.pathname.replace(/\/+$/, '')
    return `${host}${path}${query}`.toLowerCase()
  } catch {
    return null
  }
}

export function normalizeTitle(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

/** Retourne l'actualité déjà enregistrée qui ressemble à la candidate (même lien ou même titre). */
export function findDuplicate(
  items: NewsItem[],
  candidate: { title: string; url?: string },
  ignoreId?: string,
): NewsItem | undefined {
  const candidateUrl = normalizeUrl(candidate.url)
  const candidateTitle = normalizeTitle(candidate.title)
  return items.find((item) => {
    if (item.id === ignoreId) return false
    const itemUrl = normalizeUrl(item.url)
    if (candidateUrl && itemUrl && candidateUrl === itemUrl) return true
    return candidateTitle.length > 0 && normalizeTitle(item.title) === candidateTitle
  })
}

// --- Connecteurs (Worker) ---------------------------------------------------

export interface NewsSourceStatus {
  id: string
  name: string
  kind: NewsSourceKind
  active: boolean
  siteUrl?: string
  group: NewsSourceGroup
  note: string
}

export interface NewsSourcesResponse {
  checkedAt: string
  sources: NewsSourceStatus[]
}

export interface FeedItem {
  id: string
  title: string
  url: string
  publishedAt: string | null
  excerpt: string
  categories: string[]
}

export interface FeedResponse {
  sourceId: string
  sourceName: string
  fetchedAt: string
  items: FeedItem[]
}

async function readJson<T>(response: Response): Promise<T> {
  let payload: unknown = null
  try {
    payload = await response.json()
  } catch {
    /* réponse non JSON */
  }
  if (!response.ok) {
    const message = isRecord(payload) && typeof payload.error === 'string' ? payload.error : `Le serveur a répondu HTTP ${response.status}.`
    throw new Error(message)
  }
  if (payload === null) throw new Error('Réponse illisible du serveur.')
  return payload as T
}

export async function fetchNewsSources(): Promise<NewsSourcesResponse> {
  const response = await fetch('/api/news/sources', { headers: { accept: 'application/json' } })
  const payload = await readJson<NewsSourcesResponse>(response)
  if (!Array.isArray(payload.sources)) throw new Error('Liste des sources illisible.')
  return payload
}

export async function fetchNewsFeed(sourceId: string): Promise<FeedResponse> {
  const response = await fetch(`/api/news/feed/${encodeURIComponent(sourceId)}`, { headers: { accept: 'application/json' } })
  const payload = await readJson<FeedResponse>(response)
  if (!Array.isArray(payload.items)) throw new Error('Flux illisible.')
  return payload
}
