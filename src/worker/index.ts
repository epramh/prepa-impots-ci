import { Hono } from 'hono'

import { NEWS_SOURCES, NEWS_SOURCE_CHECKED_AT, findNewsSource } from '../shared/newsSources'
import type { Env } from './env'
import { parseFeed, type FeedItem } from './rss'

// L'application reste locale d'abord : la progression et les actualités
// enregistrées vivent dans le navigateur. Le Worker sert les fichiers et lit
// uniquement les flux RSS des sources vérifiées (liste blanche ci-dessous).
// Aucune adresse n'est fournie par le navigateur et aucune clé n'est exposée.
const app = new Hono<{ Bindings: Env }>()

const FEED_TIMEOUT_MS = 10_000
const FEED_MAX_CHARS = 400_000
const FEED_CACHE_SECONDS = 600
const USER_AGENT = "PrepaImpotsCI/1.0 (lecteur RSS; contact via l'application)"

app.get('/api/health', (c) => c.json({ ok: true }))

app.get('/api/news/sources', (c) =>
  c.json(
    {
      checkedAt: NEWS_SOURCE_CHECKED_AT,
      sources: NEWS_SOURCES.map(({ feedUrl: _feedUrl, ...source }) => source),
    },
    200,
    { 'Cache-Control': 'public, max-age=3600' },
  ),
)

app.get('/api/news/feed/:sourceId', async (c) => {
  const source = findNewsSource(c.req.param('sourceId'))
  if (!source) return c.json({ error: 'Source inconnue.' }, 404)
  if (!source.active || source.kind !== 'rss' || !source.feedUrl) {
    return c.json({ error: `Aucun connecteur actif pour ${source.name}. Utilisez la saisie manuelle.` }, 400)
  }

  // `caches.default` existe dans l’exécution Workers ; le type fourni ne le déclare pas.
  const cache = typeof caches !== 'undefined' ? (caches as unknown as { default?: Cache }).default : undefined
  const cacheKey = new Request(new URL(`/api/news/feed/${source.id}`, c.req.url).toString())
  if (cache) {
    try {
      const cached = await cache.match(cacheKey)
      if (cached) return cached
    } catch {
      /* cache indisponible : on lit le flux directement */
    }
  }

  try {
    const response = await fetch(source.feedUrl, {
      headers: {
        accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml;q=0.9, */*;q=0.1',
        'user-agent': USER_AGENT,
      },
      redirect: 'follow',
      signal: AbortSignal.timeout(FEED_TIMEOUT_MS),
    })
    if (!response.ok) {
      return c.json({ error: `Le flux de ${source.name} a répondu HTTP ${response.status}. Réessayez plus tard ou utilisez la saisie manuelle.` }, 502)
    }

    const text = (await response.text()).slice(0, FEED_MAX_CHARS)
    const items = parseFeed(text)
    if (items === null) {
      return c.json({ error: `Le contenu reçu de ${source.name} n’est pas un flux RSS reconnu.` }, 502)
    }

    const payload: { sourceId: string; sourceName: string; fetchedAt: string; items: FeedItem[] } = {
      sourceId: source.id,
      sourceName: source.name,
      fetchedAt: new Date().toISOString(),
      items,
    }
    const reply = c.json(payload, 200, { 'Cache-Control': `public, max-age=${FEED_CACHE_SECONDS}` })
    if (cache) {
      try {
        c.executionCtx.waitUntil(cache.put(cacheKey, reply.clone()))
      } catch {
        /* pas de contexte d'exécution : la réponse part sans mise en cache */
      }
    }
    return reply
  } catch (error) {
    const timedOut =
      error instanceof Error && (error.name === 'TimeoutError' || error.name === 'AbortError' || /timeout|aborted/i.test(error.message))
    return c.json(
      {
        error: timedOut
          ? `Le flux de ${source.name} n’a pas répondu à temps. Réessayez plus tard ou utilisez la saisie manuelle.`
          : `Impossible de joindre le flux de ${source.name}. Utilisez la saisie manuelle en attendant.`,
      },
      502,
    )
  }
})

app.notFound((c) => {
  if (c.req.path.startsWith('/api/')) return c.json({ error: 'Route inconnue.' }, 404)
  return c.env.ASSETS.fetch(c.req.raw)
})

export default app
