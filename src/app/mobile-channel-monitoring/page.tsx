import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function MobileChannelMonitoringPage() {
  return (
    <main className="min-h-screen bg-[#050307] px-5 py-6 text-[#F2F0E8] sm:px-8 lg:px-10">
      <div className="pointer-events-none fixed left-1/2 top-0 -z-0 h-[620px] w-[980px] -translate-x-1/2 rounded-full bg-[#42BFEA]/12 blur-[150px]" />
      <div className="pointer-events-none fixed right-[-160px] bottom-[-160px] -z-0 h-[460px] w-[520px] rounded-full bg-[#AE27DE]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1180px]">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#portfolio"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/12 bg-white/[0.025] px-5 text-sm text-white/62 transition-all duration-300 hover:border-[#AE27DE]/50 hover:text-white"
          >
            <ArrowLeft className="size-4" strokeWidth={1.8} />
            返回作品集
          </Link>

          <span className="rounded-full border border-[#AE27DE]/40 bg-[#AE27DE]/12 px-5 py-2 text-sm text-[#C767FF]">
            可视化作品
          </span>
        </div>

        <section className="mb-10">
          <p className="text-sm uppercase tracking-[0.22em] text-[#82DDF5]/80">Mobile Channel Monitoring</p>
          <h1 className="mt-4 text-[clamp(2.6rem,6vw,5.8rem)] font-semibold leading-[0.96] tracking-[-0.07em]">
            移动渠道检测平台
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/50">
            围绕移动渠道应用管理与检测流程，梳理项目概况、产品架构、功能模块和后台页面展示，让复杂平台能力以清晰的视觉层级呈现。
          </p>
        </section>

        <section className="overflow-hidden rounded-[30px] border border-white/12 bg-white/[0.035] p-3 shadow-[0_40px_130px_rgba(0,0,0,0.34),inset_0_1px_0_rgba(255,255,255,0.1)] sm:p-5">
          <img
            src="/mobile-channel-monitoring/mobile-channel-monitoring-long.png"
            alt="移动渠道检测平台长图作品"
            className="h-auto w-full rounded-[22px]"
            draggable={false}
          />
        </section>
      </div>
    </main>
  )
}
