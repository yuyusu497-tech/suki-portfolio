import Link from 'next/link'
import { ArrowLeft, Bot, CalendarClock, Database, ExternalLink, ShieldCheck, Store } from 'lucide-react'

const capabilityGroups = [
  ['Marketing', '弃购召回、复购唤回、VIP 识别、优惠码批量生成、归因分析'],
  ['Merchandising', '库存、价格、商品数据完整度、SEO、变体表现、滞销品识别'],
  ['Customer Support', '订单查询、退款重下单、退货发起、地址修正、客户合并'],
  ['Fulfillment Ops', '履约摘要、发货路由、拆单计划、物流时效、运费审计'],
  ['Finance', '利润率、结算对账、税费、退款率、AOV、礼品卡负债'],
  ['Order Intelligence', '风险订单、自动打标、交叉销售、取消原因、复购率'],
]

const routines = [
  'morning-store-briefing',
  'low-stock-watchdog',
  'abandoned-cart-patrol',
  'fraud-sentinel',
  'fulfillment-sla-watchdog',
  'price-anomaly-scanner',
  'weekly-business-review',
  'monthly-financial-close',
]

export default function ShopifyAdminSkillsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050307] px-5 py-6 text-[#F2F0E8] sm:px-8 lg:px-10">
      <div className="pointer-events-none fixed left-1/2 top-0 -z-0 h-[620px] w-[980px] -translate-x-1/2 rounded-full bg-[#95BF47]/16 blur-[150px]" />
      <div className="pointer-events-none fixed right-[-160px] bottom-[-160px] -z-0 h-[460px] w-[520px] rounded-full bg-[#AE27DE]/12 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1500px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#portfolio"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/12 bg-white/[0.025] px-5 text-sm text-white/62 transition-all duration-300 hover:border-[#95BF47]/50 hover:text-white"
          >
            <ArrowLeft className="size-4" strokeWidth={1.8} />
            返回作品集
          </Link>

          <a
            href="https://github.com/40RTY-ai/shopify-admin-skills"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-[#95BF47]/36 bg-[#95BF47]/12 px-5 text-sm text-[#B8F36B] transition-all duration-300 hover:bg-[#95BF47]/18 hover:text-white"
          >
            GitHub
            <ExternalLink className="size-4" strokeWidth={1.8} />
          </a>
        </div>

        <section className="grid min-h-[calc(100vh-7rem)] gap-10 py-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:py-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#95BF47]/40 bg-[#95BF47]/13 px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#B8F36B]">
              <ShieldCheck className="size-4" strokeWidth={1.7} />
              Installed locally
            </div>

            <h1 className="mt-7 text-[clamp(3rem,7vw,6.8rem)] font-semibold leading-[0.9] tracking-[-0.08em]">
              Shopify
              <br />
              Admin Skills
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/50">
              已安装到本地 agent skills：覆盖商品、营销、客服、履约、财务、退货与订单智能分析。它不是一个独立网页应用，而是一组让 agent 操作 Shopify 后台的工作流能力。
            </p>

            <div className="mt-10 grid max-w-xl gap-3 sm:grid-cols-3">
              <div className="rounded-[22px] border border-white/10 bg-white/[0.025] p-5">
                <Bot className="size-5 text-[#B8F36B]" strokeWidth={1.8} />
                <p className="mt-5 text-3xl font-semibold tracking-[-0.05em]">106</p>
                <p className="mt-1 text-sm text-white/42">skills</p>
              </div>
              <div className="rounded-[22px] border border-white/10 bg-white/[0.025] p-5">
                <Store className="size-5 text-[#B8F36B]" strokeWidth={1.8} />
                <p className="mt-5 text-3xl font-semibold tracking-[-0.05em]">10</p>
                <p className="mt-1 text-sm text-white/42">categories</p>
              </div>
              <div className="rounded-[22px] border border-white/10 bg-white/[0.025] p-5">
                <CalendarClock className="size-5 text-[#B8F36B]" strokeWidth={1.8} />
                <p className="mt-5 text-3xl font-semibold tracking-[-0.05em]">20</p>
                <p className="mt-1 text-sm text-white/42">routines</p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[30px] border border-[#95BF47]/24 bg-[linear-gradient(145deg,rgba(149,191,71,0.13),rgba(174,39,222,0.07)_52%,rgba(255,255,255,0.035))] p-6 shadow-[0_40px_130px_rgba(0,0,0,0.32),inset_0_1px_0_rgba(255,255,255,0.12)]">
            <div className="relative min-h-[360px] overflow-hidden rounded-[24px] border border-white/10 bg-[#060807]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_22%,rgba(149,191,71,0.28),transparent_0_30%),radial-gradient(circle_at_80%_70%,rgba(174,39,222,0.18),transparent_0_28%)]" />
              <img
                src="/shopify-admin-skills/shopify-mono-white.png"
                alt="Shopify logo"
                className="absolute left-8 top-8 h-auto w-44 opacity-90"
                draggable={false}
              />
              <img
                src="/shopify-admin-skills/40rty-logo-white.png"
                alt="40RTY logo"
                className="absolute right-8 top-8 h-auto w-28 opacity-72"
                draggable={false}
              />
              <div className="absolute inset-x-8 bottom-8">
                <p className="text-sm uppercase tracking-[0.22em] text-[#B8F36B]">Local path</p>
                <code className="mt-4 block rounded-2xl border border-white/10 bg-black/36 px-4 py-4 text-sm leading-relaxed text-white/62">
                  .agents/skills/shopify-admin-skills
                </code>
              </div>
            </div>

            <div className="mt-5 rounded-[22px] border border-white/10 bg-black/20 p-5">
              <div className="flex items-center gap-3 text-white/78">
                <Database className="size-5 text-[#B8F36B]" strokeWidth={1.8} />
                <h2 className="text-lg font-medium">使用提醒</h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/44">
                当前会话已经完成文件安装。要让 Codex 在后续任务里自动识别这些新 skills，通常需要重启 Codex 或开启新的会话。
              </p>
            </div>
          </div>
        </section>

        <section className="pb-24">
          <div className="grid gap-5 lg:grid-cols-2">
            {capabilityGroups.map(([title, desc]) => (
              <div key={title} className="rounded-[22px] border border-white/10 bg-white/[0.025] p-6">
                <h2 className="text-xl font-medium tracking-[-0.04em] text-[#F2F0E8]">{title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/44">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[24px] border border-white/10 bg-white/[0.025] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-2xl font-medium tracking-[-0.05em]">Scheduled routines</h2>
              <span className="text-sm text-white/40">示例展示 8 / 20</span>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              {routines.map((routine) => (
                <span key={routine} className="rounded-full border border-[#95BF47]/22 bg-[#95BF47]/8 px-4 py-2 text-sm text-[#B8F36B]/82">
                  {routine}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
