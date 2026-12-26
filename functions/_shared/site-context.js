// Picks the parts of /site-index.json worth sending to the chat model.
//
// The full index is over 200 KB. Sending all of it with every chat message costs
// tens of thousands of tokens, which uses up a free daily AI allowance in a
// handful of messages. This sends the short lists in full, plus only the
// calculators that match what the visitor is asking about.

const MAX_CALCULATORS = 20
const MAX_POSTS = 10

// Words that appear in most questions here and say nothing about the topic.
const STOP_WORDS = new Set(
  ('a an and any are as at be by calculate calculator calculators can could do does find for from get give have help how i in is it ' +
    'me my need of on one or please show site some tell that the there this to tool use want what when where which who why with you your')
    .split(' ')
)

function words(text) {
  return (String(text || '').toLowerCase().match(/[a-z0-9]+/g) || [])
}

function searchTerms(text) {
  return [...new Set(words(text).filter((w) => w.length > 1 && !STOP_WORDS.has(w)))]
}

/** Matches whole words, and longer words by prefix so "roofing" finds "roof". */
function matches(word, term) {
  if (word === term) return true
  if (word.length < 4 || term.length < 4) return false
  return word.startsWith(term) || term.startsWith(word)
}

function score(calc, terms) {
  const fields = [
    [words(`${calc.name} ${calc.shortName} ${calc.slug}`), 4],
    [words((calc.keywords || []).join(' ')), 2],
    [words(`${calc.description} ${calc.categoryLabel}`), 1],
  ]
  let total = 0
  for (const term of terms) {
    for (const [fieldWords, weight] of fields) {
      if (fieldWords.includes(term)) total += weight * 2
      else if (fieldWords.some((w) => matches(w, term))) total += weight
    }
  }
  return total
}

/**
 * @param {object} index  Parsed site-index.json.
 * @param {string} query  The visitor's message plus recent conversation.
 * @returns {string} Markdown lists for the system prompt.
 */
export function buildSiteContext(index, query) {
  const terms = searchTerms(query)
  const found = (index.calculators || [])
    .map((calc) => ({ calc, score: score(calc, terms) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_CALCULATORS)
    .map((r) => r.calc)

  const link = (name, url) => `- [${name}](${url})`
  const sections = [
    found.length
      ? `CALCULATORS MATCHING THIS CONVERSATION (best match first; the site has more):\n${found
          .map((c) => `${link(c.name, c.url)}: ${c.description}`)
          .join('\n')}`
      : 'CALCULATORS: nothing matched this conversation. Suggest a category below, or ask what they want to work out.',
    `CATEGORIES:\n${(index.categories || []).map((c) => `${link(c.label, c.url)} (${c.count})`).join('\n')}`,
    `PAGES:\n${(index.staticPages || []).map((p) => link(p.title || p.name || p.label || p.slug, p.url)).join('\n')}`,
  ]
  const posts = (index.posts || []).slice(0, MAX_POSTS)
  if (posts.length) sections.push(`BLOG POSTS:\n${posts.map((p) => link(p.title, p.url)).join('\n')}`)
  return sections.join('\n\n')
}
