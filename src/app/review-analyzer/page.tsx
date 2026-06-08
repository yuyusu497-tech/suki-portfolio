import Link from 'next/link'
import {
  ArrowLeft,
  BarChart3,
  Database,
  ExternalLink,
  FileSpreadsheet,
  KeyRound,
  LineChart,
  MessagesSquare,
  PackageSearch,
  ShieldCheck,
} from 'lucide-react'

const tools = [
  'fetch_reviews',
  'analyze_reviews',
  'voc_full',
  'extract_listing_improvements',
  'analyze_csv',
  'render_dashboard',
]

const markets = ['US', 'CA', 'MX', 'GB', 'DE', 'FR', 'IT', 'ES', 'JP', 'AU']

const outputs = [
  ['Sentiment', '正中负评价结构、核心情绪与风险信号'],
  ['Pain Points', '高频痛点、退货隐患、差评关键词'],
  ['Selling Points', '真实买家认可的卖点与可转化表达'],
  ['Listing Copy', '标题、五点、描述与优化建议'],
]

export default function ReviewAnalyzerPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050307] px-5 py-6 text-[#F7EFE0] sm:px-8 lg:px-10">
      <div className="pointer-events-none fixed left-1/2 top-[-160px] -z-0 h-[700px] w-[1080px] -translate-x-1/2 rounded-full bg-[#F5A524]/14 blur-[150px]" />
      <div className="pointer-events-none fixed right-[-180px] bottom-[-180px] -z-0 h-[520px] w-[560px] rounded-full bg-[#AE27DE]/12 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#portfolio"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/12 bg-white/[0.025] px-5 text-sm text-white/62 transition-all duration-300 hover:border-[#F5A524]/46 hover:text-white"
          >
            <ArrowLeft className="size-4" strokeWidth={1.8} />
            返回作品集
          </Link>

          <a
            href="https://github.com/mguozhen/voc-amazon-reviews"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-[#F5A524]/34 bg-[#F5A524]/12 px-5 text-sm text-[#FFD37A] transition-all duration-300 hover:bg-[#F5A524]/18 hover:text-white"
          >
            GitHub
            <ExternalLink className="size-4" strokeWidth={1.8} />
          </a>
        </div>

        <section className="grid min-h-[calc(100vh-7rem)] gap-10 py-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:py-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F5A524]/40 bg-[#F5A524]/13 px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#FFD37A]">
              <ShieldCheck className="size-4" strokeWidth={1.7} />
              Installed locally
            </div>

            <h1 className="mt-7 text-[clamp(3rem,7vw,6.9rem)] font-semibold leading-[0.9] tracking-[-0.08em]">
              VOC Amazon
              <br />
              Review Analyzer
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/52">
              输入Amazon ASIN或导入评论CSV，就能生成情绪分布、用户痛点、卖点洞察、Listing优化建议，以及黑金风格HTML看板。
            </p>

            <div className="mt-10 grid max-w-xl gap-3 sm:grid-cols-3">
              <div className="rounded-[22px] border border-white/10 bg-white/[0.025] p-5">
                <PackageSearch className="size-5 text-[#FFD37A]" strokeWidth={1.8} />
                <p className="mt-5 text-3xl font-semibold tracking-[-0.05em]">2</p>
                <p className="mt-1 text-sm text-white/42">inputs</p>
              </div>
              <div className="rounded-[22px] border border-white/10 bg-white/[0.025] p-5">
                <Database className="size-5 text-[#FFD37A]" strokeWidth={1.8} />
                <p className="mt-5 text-3xl font-semibold tracking-[-0.05em]">10</p>
                <p className="mt-1 text-sm text-white/42">markets</p>
              </div>
              <div className="rounded-[22px] border border-white/10 bg-white/[0.025] p-5">
                <BarChart3 className="size-5 text-[#FFD37A]" strokeWidth={1.8} />
                <p className="mt-5 text-3xl font-semibold tracking-[-0.05em]">6</p>
                <p className="mt-1 text-sm text-white/42">MCP tools</p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[30px] border border-[#F5A524]/24 bg-[linear-gradient(145deg,rgba(245,165,36,0.13),rgba(174,39,222,0.07)_48%,rgba(255,255,255,0.035))] p-6 shadow-[0_40px_130px_rgba(0,0,0,0.34),inset_0_1px_0_rgba(255,255,255,0.12)]">
            <div className="relative overflow-hidden rounded-[24px] border border-white/10 bg-[#080604]">
              <img
                src="/review-analyzer/dashboard.png"
                alt="Review Analyzer dashboard preview"
                className="aspect-[16/10] w-full object-cover object-top"
                draggable={false}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_50%,rgba(5,3,7,0.72))]" />
              <img
                src="/review-analyzer/logo-400.png"
                alt="Review Analyzer logo"
                className="absolute left-6 top-6 h-16 w-16 rounded-2xl border border-[#F5A524]/24 bg-black/45 object-contain p-2 shadow-[0_16px_46px_rgba(0,0,0,0.32)]"
                draggable={false}
              />
              <div className="absolute inset-x-6 bottom-6">
                <p className="text-sm uppercase tracking-[0.22em] text-[#FFD37A]">Local path</p>
                <code className="mt-4 block rounded-2xl border border-white/10 bg-black/42 px-4 py-4 text-sm leading-relaxed text-white/68">
                  .agents/skills/review-analyzer
                </code>
              </div>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-[22px] border border-white/10 bg-black/20 p-5">
                <div className="flex items-center gap-3 text-white/80">
                  <KeyRound className="size-5 text-[#FFD37A]" strokeWidth={1.8} />
                  <h2 className="text-lg font-medium">API Key</h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/44">
                  使用前需要配置 VOC_API_KEY。extract_listing_improvements 可选配置 ANTHROPIC_API_KEY。
                </p>
              </div>

              <div className="rounded-[22px] border border-white/10 bg-black/20 p-5">
                <div className="flex items-center gap-3 text-white/80">
                  <MessagesSquare className="size-5 text-[#FFD37A]" strokeWidth={1.8} />
                  <h2 className="text-lg font-medium">Session</h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/44">
                  文件已经安装完成。后续要让 Codex 自动识别新 skill，建议重启 Codex 或开启新会话。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-24">
          <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="rounded-[24px] border border-white/10 bg-white/[0.025] p-6">
              <div className="flex items-center gap-3 text-white/82">
                <FileSpreadsheet className="size-5 text-[#FFD37A]" strokeWidth={1.8} />
                <h2 className="text-2xl font-medium tracking-[-0.05em]">Inputs</h2>
              </div>
              <div className="mt-6 grid gap-3">
                {['Amazon ASIN', 'CSV / Excel reviews'].map((input) => (
                  <div key={input} className="rounded-2xl border border-[#F5A524]/18 bg-[#F5A524]/7 px-4 py-3 text-sm text-[#FFD37A]/88">
                    {input}
                  </div>
                ))}
              </div>

              <h3 className="mt-8 text-sm uppercase tracking-[0.2em] text-white/40">Markets</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {markets.map((market) => (
                  <span key={market} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/52">
                    {market}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-white/[0.025] p-6">
              <div className="flex items-center gap-3 text-white/82">
                <LineChart className="size-5 text-[#FFD37A]" strokeWidth={1.8} />
                <h2 className="text-2xl font-medium tracking-[-0.05em]">Outputs</h2>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {outputs.map(([title, desc]) => (
                  <div key={title} className="rounded-[20px] border border-white/10 bg-black/18 p-5">
                    <h3 className="text-lg font-medium tracking-[-0.04em]">{title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/42">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-[24px] border border-white/10 bg-white/[0.025] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-2xl font-medium tracking-[-0.05em]">Agent tools</h2>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              {tools.map((tool) => (
                <span key={tool} className="rounded-full border border-[#F5A524]/22 bg-[#F5A524]/8 px-4 py-2 text-sm text-[#FFD37A]/84">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
