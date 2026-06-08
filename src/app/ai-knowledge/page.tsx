import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function AiKnowledgePage() {
  return (
    <main className="min-h-screen bg-[#050307] px-5 py-6 text-[#F2F0E8] sm:px-8 lg:px-10">
      <div className="pointer-events-none fixed left-1/2 top-0 -z-0 h-[620px] w-[920px] -translate-x-1/2 rounded-full bg-[#AE27DE]/16 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-[1180px]">
        <Link
          href="/#portfolio"
          className="inline-flex h-12 items-center gap-2 rounded-full border border-white/12 bg-white/[0.025] px-5 text-sm text-white/62 transition-all duration-300 hover:border-[#AE27DE]/45 hover:text-white"
        >
          <ArrowLeft className="size-4" strokeWidth={1.8} />
          返回作品集
        </Link>

        <section className="py-12 lg:py-16">
          <p className="text-sm uppercase tracking-[0.24em] text-[#C767FF]">AI Knowledge Base</p>
          <h1 className="mt-5 text-[clamp(2.5rem,7vw,5rem)] font-semibold leading-none tracking-[-0.06em]">
            AI知了知识库
          </h1>

          <figure className="mt-10 overflow-hidden rounded-[28px] border border-white/12 bg-white/[0.025] shadow-[0_28px_90px_rgba(0,0,0,0.42)]">
            <img
              src="/ai-knowledge/pages/cover.png"
              alt="AI知了知识库作品集"
              className="block h-auto w-full"
            />
          </figure>
        </section>
      </div>
    </main>
  )
}
