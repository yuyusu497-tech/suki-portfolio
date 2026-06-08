'use client'

import { useMemo, useState } from 'react'
import { Check, Copy, Search } from 'lucide-react'

type PromptItem = {
  id: string
  title: string
  category: string
  difficulty: string
  duration: string
  tags: string[]
  summary: string
  prompt: string
  image: string
  mediaAlt: string
  sourceUrl: string
}

type PromptLibraryBrowserProps = {
  items: PromptItem[]
  categories: string[]
}

export default function PromptLibraryBrowser({ items, categories }: PromptLibraryBrowserProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('全部')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return items.filter((item) => {
      const matchesCategory = category === '全部' || item.category === category
      const haystack = `${item.title} ${item.category} ${item.summary} ${item.tags.join(' ')} ${item.prompt}`.toLowerCase()
      const matchesQuery = normalizedQuery.length === 0 || haystack.includes(normalizedQuery)

      return matchesCategory && matchesQuery
    })
  }, [category, items, query])

  async function copyPrompt(item: PromptItem) {
    await navigator.clipboard.writeText(item.prompt)
    setCopiedId(item.id)
    window.setTimeout(() => setCopiedId(null), 1600)
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-white/34" strokeWidth={1.8} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索标题、标签或提示词"
            className="h-14 w-full rounded-full border border-white/12 bg-white/[0.035] pl-14 pr-5 text-base text-white outline-none transition-all duration-300 placeholder:text-white/30 focus:border-[#AE27DE]/60 focus:bg-white/[0.055]"
          />
        </label>

        <div className="flex max-w-full gap-2 overflow-x-auto pb-1">
          {['全部', ...categories].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={[
                'h-14 shrink-0 rounded-full border px-5 text-sm transition-all duration-300',
                category === item
                  ? 'border-[#AE27DE]/70 bg-[#AE27DE]/16 text-[#C767FF] shadow-[0_0_26px_rgba(174,39,222,0.2)]'
                  : 'border-white/12 bg-white/[0.025] text-white/48 hover:border-[#AE27DE]/42 hover:text-white/78',
              ].join(' ')}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-y border-white/10 py-4 text-sm text-white/42">
        <span>{filteredItems.length} / {items.length} 条提示词</span>
        <span>图片已本地归档</span>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredItems.map((item) => (
          <article
            key={item.id}
            className="group overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(174,39,222,0.06)_52%,rgba(4,3,8,0.86))] shadow-[0_24px_80px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.12)]"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#09060F]">
              <img
                src={item.image}
                alt={item.mediaAlt || item.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                loading="lazy"
                draggable={false}
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,transparent,rgba(5,3,10,0.78))]" />
              <span className="absolute left-4 top-4 rounded-full border border-[#AE27DE]/44 bg-black/45 px-4 py-2 text-xs text-[#C767FF] backdrop-blur-md">
                {item.category}
              </span>
            </div>

            <div className="space-y-5 p-6">
              <div>
                <h2 className="text-2xl font-normal leading-tight tracking-[-0.05em] text-[#F2F0E8]">
                  {item.title}
                </h2>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-white/42">
                  {item.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {[item.difficulty, item.duration, ...item.tags.slice(0, 3)].map((tag) => (
                  <span key={tag} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/36">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                <p className="line-clamp-5 text-sm leading-relaxed text-white/58">{item.prompt}</p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => copyPrompt(item)}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-[#AE27DE]/40 bg-[#AE27DE]/12 px-4 text-sm text-[#C767FF] transition-all duration-300 hover:bg-[#AE27DE]/18 hover:text-white"
                >
                  {copiedId === item.id ? <Check className="size-4" strokeWidth={1.9} /> : <Copy className="size-4" strokeWidth={1.9} />}
                  {copiedId === item.id ? '已复制' : '复制提示词'}
                </button>
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center rounded-full border border-white/10 px-4 text-sm text-white/42 transition-all duration-300 hover:border-white/24 hover:text-white/76"
                >
                  来源
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
