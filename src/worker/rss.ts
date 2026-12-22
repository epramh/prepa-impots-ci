// Lecture minimale des flux RSS 2.0 et Atom. Le Worker ne lit que les adresses
// de la liste blanche (src/shared/newsSources.ts). Le texte renvoyé est un
// court extrait en clair, sans HTML, avec le lien vers l'article d'origine.

export interface FeedItem {
  id: string
  title: string
  url: string
  publishedAt: string | null
  excerpt: string
  categories: string[]
}

const EXCERPT_MAX_CHARS = 240
const MAX_ITEMS = 24

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  laquo: '«',
  raquo: '»',
  rsquo: '’',
  lsquo: '‘',
  ldquo: '“',
  rdquo: '”',
  ndash: '–',
  mdash: '—',
  hellip: '…',
  eacute: 'é',
  egrave: 'è',
  ecirc: 'ê',
  agrave: 'à',
  acirc: 'â',
  ccedil: 'ç',
  ugrave: 'ù',
  ucirc: 'û',
  icirc: 'î',
  ocirc: 'ô',
  iuml: 'ï',
  euml: 'ë',
}

function decodeEntities(input: string): string {
  return input
    .replace(/&#x([0-9a-f]+);/gi, (match, hex: string) => {
      const code = Number.parseInt(hex, 16)
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : match
    })
    .replace(/&#(\d+);/g, (match, dec: string) => {
      const code = Number.parseInt(dec, 10)
      return Number.isFinite(code) && code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : match
    })
    .replace(/&([a-z]+);/gi, (match, name: string) => NAMED_ENTITIES[name.toLowerCase()] ?? match)
}

function unwrapCdata(input: string): string {
  let out = input.trim()
  for (let i = 0; i < 3; i += 1) {
    const match = /^<!\[CDATA\[([\s\S]*?)\]\]>$/.exec(out)
    if (!match) break
    out = match[1].trim()
  }
  return out
}

/** Transforme un extrait HTML ou échappé en texte court, sans balise. */
function plainText(raw: string, maxChars: number): string {
  let text = unwrapCdata(raw)
  // Certains flux échappent le HTML une ou deux fois (ex. &lt;p&gt;).
  for (let i = 0; i < 2; i += 1) {
    const decoded = decodeEntities(text)
    if (decoded === text) break
    text = decoded
  }
  text = text
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/(p|div|li|h[1-6])>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
  text = decodeEntities(text)
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (text.length <= maxChars) return text
  return `${text.slice(0, maxChars - 1).trimEnd()}…`
}

function cleanTitle(raw: string): string {
  return plainText(raw, 200)
}

function extractTag(block: string, tag: string): string | null {
  const escaped = tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${escaped}>`, 'i').exec(block)
  return match ? match[1] : null
}

function extractLink(block: string): string | null {
  const textLink = extractTag(block, 'link')
  const candidate = textLink ? unwrapCdata(textLink).trim() : ''
  if (/^https?:\/\//i.test(candidate)) return decodeEntities(candidate)
  // Atom : <link href="…" rel="alternate" />
  const linkTags = block.match(/<link\b[^>]*>/gi) ?? []
  for (const tag of linkTags) {
    const href = /href\s*=\s*["']([^"']+)["']/i.exec(tag)?.[1]
    const rel = /rel\s*=\s*["']([^"']+)["']/i.exec(tag)?.[1]
    if (!href) continue
    if (/^https?:\/\//i.test(href) && (!rel || rel.toLowerCase() === 'alternate')) return decodeEntities(href)
  }
  const guid = extractTag(block, 'guid')
  const guidText = guid ? unwrapCdata(guid).trim() : ''
  if (/^https?:\/\//i.test(guidText)) return decodeEntities(guidText)
  return null
}

function extractDate(block: string): string | null {
  for (const tag of ['pubDate', 'dc:date', 'published', 'updated']) {
    const raw = extractTag(block, tag)
    if (!raw) continue
    const value = unwrapCdata(raw).trim()
    const timestamp = Date.parse(value)
    if (!Number.isNaN(timestamp)) return new Date(timestamp).toISOString()
  }
  return null
}

function extractCategories(block: string): string[] {
  const out: string[] = []
  const regex = /<category(?:\s[^>]*)?>([\s\S]*?)<\/category>/gi
  let match: RegExpExecArray | null
  while ((match = regex.exec(block)) !== null) {
    const label = plainText(match[1], 60)
    if (label && !out.includes(label)) out.push(label)
    if (out.length >= 4) break
  }
  return out
}

/** Empreinte stable et courte (FNV-1a) pour identifier un article sans stockage serveur. */
function hashId(seed: string): string {
  let hash = 0x811c9dc5
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return (hash >>> 0).toString(16).padStart(8, '0')
}

/**
 * Lit un flux RSS ou Atom. Retourne `null` si le texte n'est pas un flux
 * reconnu. Ne lève pas d'exception sur un article incomplet : il est ignoré.
 */
export function parseFeed(xml: string, limit = MAX_ITEMS): FeedItem[] | null {
  const source = xml.replace(/^\uFEFF/, '').trimStart()
  if (!/<(rss|feed|rdf:RDF)\b/i.test(source.slice(0, 4000))) return null

  const items: FeedItem[] = []
  const seen = new Set<string>()
  const regex = /<(item|entry)\b[^>]*>([\s\S]*?)<\/\1>/gi
  let match: RegExpExecArray | null
  while ((match = regex.exec(source)) !== null && items.length < limit) {
    const block = match[2]
    const rawTitle = extractTag(block, 'title')
    const title = rawTitle ? cleanTitle(rawTitle) : ''
    const url = extractLink(block)
    if (!title || !url) continue
    if (!/^https?:\/\//i.test(url)) continue
    const id = hashId(`${url}|${title}`)
    if (seen.has(id)) continue
    seen.add(id)
    const rawDescription =
      extractTag(block, 'description') ?? extractTag(block, 'summary') ?? extractTag(block, 'content:encoded') ?? extractTag(block, 'content') ?? ''
    items.push({
      id,
      title,
      url,
      publishedAt: extractDate(block),
      excerpt: plainText(rawDescription, EXCERPT_MAX_CHARS),
      categories: extractCategories(block),
    })
  }
  return items
}
