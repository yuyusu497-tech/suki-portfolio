import Link from 'next/link'
import { ArrowLeft, ExternalLink, Film, Play, Terminal } from 'lucide-react'
import HyperframesPreview from '@/components/hyperframes-preview'

const stats = [
  ['Format', 'HTML + CSS + JS'],
  ['Runtime', 'HyperFrames Player'],
  ['Output', 'MP4 / WebM'],
]

export default function HyperframesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050307] px-5 py-6 text-[#F2F0E8] sm:px-8 lg:px-10">
      <div className="pointer-events-none fixed left-1/2 top-0 -z-0 h-[560px] w-[860px] -translate-x-1/2 rounded-full bg-[#AE27DE]/16 blur-[140px]" />

      <div className="relative z-10 mx-auto flex max-w-[1500px] flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#portfolio"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/12 bg-white/[0.025] px-5 text-sm text-white/62 transition-all duration-300 hover:border-[#AE27DE]/45 hover:text-white"
          >
            <ArrowLeft className="size-4" strokeWidth={1.8} />
            返回作品集
          </Link>

          <a
            href="https://github.com/heygen-com/hyperframes"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-[#AE27DE]/36 bg-[#AE27DE]/12 px-5 text-sm text-[#C767FF] transition-all duration-300 hover:bg-[#AE27DE]/18 hover:text-white"
          >
            GitHub
            <ExternalLink className="size-4" strokeWidth={1.8} />
          </a>
        </div>

        <section className="grid min-h-[calc(100vh-8rem)] gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#AE27DE]/40 bg-[#AE27DE]/14 px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#C767FF]">
              <Film className="size-4" strokeWidth={1.7} />
              HyperFrames Installed
            </div>

            <h1 className="mt-7 text-[clamp(3rem,7vw,6.8rem)] font-semibold leading-[0.9] tracking-[-0.08em]">
              HTML
              <br />
              Render Video
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/48">
              将网页式的HTML、CSS和动画时间线变成可预览、可渲染的视频Composition
            </p>

            <div className="mt-10 grid max-w-xl gap-3 sm:grid-cols-3">
              {stats.map(([label, value]) => (
                <div key={label} className="rounded-[18px] border border-white/10 bg-white/[0.025] px-5 py-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-white/30">{label}</p>
                  <p className="mt-2 text-sm text-white/72">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <HyperframesPreview src="/hyperframes/composition/index.html" />

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-[22px] border border-white/10 bg-white/[0.025] p-5">
                <div className="flex items-center gap-3 text-white/78">
                  <Play className="size-5 text-[#C767FF]" strokeWidth={1.8} />
                  <h2 className="text-lg font-medium">网页预览</h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/42">
                  支持播放、暂停、循环播放的时间控制
                </p>
              </div>

              <div className="rounded-[22px] border border-white/10 bg-white/[0.025] p-5">
                <div className="flex items-center gap-3 text-white/78">
                  <Terminal className="size-5 text-[#C767FF]" strokeWidth={1.8} />
                  <h2 className="text-lg font-medium">本地渲染</h2>
                </div>
                <code className="mt-4 block rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-xs leading-relaxed text-white/56">
                  npx hyperframes render public/hyperframes/composition -o hyperframes-demo.mp4
                </code>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
