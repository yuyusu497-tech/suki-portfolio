import Link from 'next/link'
import { ArrowLeft, Database, Download, Images } from 'lucide-react'
import promptLibrary from '@/data/prompt-library.json'
import PromptLibraryBrowser from '@/components/prompt-library-browser'

export default function PromptLibraryPage() {
  return (
    <main className="min-h-screen bg-[#050307] px-5 py-6 text-[#F2F0E8] sm:px-8 lg:px-10">
      <div className="pointer-events-none fixed left-1/2 top-0 -z-0 h-[620px] w-[920px] -translate-x-1/2 rounded-full bg-[#AE27DE]/16 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-[1680px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#portfolio"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/12 bg-white/[0.025] px-5 text-sm text-white/62 transition-all duration-300 hover:border-[#AE27DE]/45 hover:text-white"
          >
            <ArrowLeft className="size-4" strokeWidth={1.8} />
            返回作品集
          </Link>

          <div className="inline-flex h-12 items-center gap-2 rounded-full border border-[#AE27DE]/36 bg-[#AE27DE]/12 px-5 text-sm text-[#C767FF]">
            <Database className="size-4" strokeWidth={1.8} />
            Local Prompt Archive
          </div>
        </div>

        <section className="grid gap-10 py-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:py-16">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-[#C767FF]">GPT Image 2 Prompts</p>
            <h1 className="mt-6 text-[clamp(3rem,5.3vw,4.375rem)] font-semibold leading-[1.08] tracking-[-0.06em]">
              提示词图像库
            </h1>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-[22px] border border-white/10 bg-white/[0.025] p-5">
              <Database className="size-5 text-[#C767FF]" strokeWidth={1.8} />
              <p className="mt-5 text-3xl font-semibold tracking-[-0.05em]">{promptLibrary.count}</p>
              <p className="mt-1 text-sm text-white/42">提示词条目</p>
            </div>
            <div className="rounded-[22px] border border-white/10 bg-white/[0.025] p-5">
              <Images className="size-5 text-[#C767FF]" strokeWidth={1.8} />
              <p className="mt-5 text-3xl font-semibold tracking-[-0.05em]">{promptLibrary.count}</p>
              <p className="mt-1 text-sm text-white/42">本地图片</p>
            </div>
            <div className="rounded-[22px] border border-white/10 bg-white/[0.025] p-5">
              <Download className="size-5 text-[#C767FF]" strokeWidth={1.8} />
              <p className="mt-5 text-sm font-medium leading-relaxed text-white/70">支持一键复制</p>
            </div>
          </div>
        </section>

        <PromptLibraryBrowser items={promptLibrary.items} categories={promptLibrary.categories} />
      </div>
    </main>
  )
}
