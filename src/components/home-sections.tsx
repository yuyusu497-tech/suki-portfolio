'use client'

import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpenText, Mail, MessageCircle } from 'lucide-react'

const BASE = 'https://www.lu78.art'

// ─── DESIGNER WORDS ───────────────────────────────────────────────────────────
export function DesignerWords() {
  const values = [
    ['01', '把品牌感转化为界面秩序', '建立从品牌识别、组件规范到页面落地的统一视觉语言，让产品既有记忆点，也能支撑长期迭代。'],
    ['02', '把 AI 变成真实产能', '搭建生图、生视频、提示词库和评论分析工具，把一次性创意变成团队可复制的流程。'],
    ['03', '把复杂业务讲清楚', '在金融、SaaS、政企、城市服务等高信息密度场景中，梳理信息架构和关键路径，降低用户认知成本。'],
    ['04', '让AI成为最省助理', '设计并部署Figma插件集成AI生成能力，实现界面元素自动生成，减少人工草图时间。'],
  ]

  const tools = [
    'FIGMA',
    'AI Design Workflow',
    'UI/UX Design',
    '品牌视觉',
    'SaaS Dashboard',
    '电商视觉',
    '金融产品体验',
    'Claude Code/Codex',
    'Photoshop',
    'After Effects',
    'Spline / Jitter',
  ]

  const projects = [
    {
      meta: 'AIGC 工具 · 电商视觉生产',
      title: '电商自动生图平台',
      desc: '打通商品信息、模板系统与 AI 生图流程，沉淀可复用提示词和风格规范，让团队从手工出图转向流程化生产。',
      results: [
        ['2小时 → 5分钟', '单张主图产出'],
        ['200+', '品类提示词模板'],
        ['40% → 85%', '一次合格率提升'],
      ],
    },
    {
      meta: 'B 端 SaaS · AI 会话存档',
      title: '企业微信 AI 会话存档助手',
      desc: '独立负责产品框架、信息架构和多端界面。把会话记录、AI 总结、话术推荐、客户标签组织成可管理的业务资产。',
      results: [
        ['降低风险', '客户资产流失风险'],
        ['话术库', '形成可复用话术库'],
        ['多端统一', '管理端与员工端体验统一'],
      ],
    },
    {
      meta: 'C 端电商 · 微信小程序',
      title: '机旦 3C 数码电商小程序',
      desc: '从品牌 VI 到小程序、后台界面全流程设计。用质检报告、成色展示和步骤化流程降低二手交易的不信任感。',
      results: [
        ['0 → 300万', '年用户增长'],
        ['86%', '成单转化率'],
        ['96%', '质检报告查看率'],
      ],
    },
    {
      meta: 'AI 工具 · 内容工作流',
      title: 'AI 提示词库与内容工具站',
      desc: '搭建提示词库、HTML 生视频网站和评论区数据分析平台，把分散的 AI 尝试整理成可复用、可检索、可部署的工作流。',
      results: [
        ['提示词库', '沉淀可复用创作方法'],
        ['HTML 视频', '扩展内容生成形式'],
        ['评论分析', '辅助洞察用户反馈'],
      ],
    },
  ]

  const roles: Array<[string, string, string, string[]]> = [
    [
      '2025.11 — 2026.06',
      '贵阳智慧城运集团',
      'UI 设计师',
      [
        '主导停车生活 App、黔畅通小程序全链路设计，打通停车导航、缴费、车位查询、车后电商全场景闭环，平台注册用户突破 200 万。',
        '主导集团「数智城投」可视化大屏设计，将集团营收与各子公司核心数据整合为管理层决策界面，AI 辅助出图提升交付效率。',
        '设计支付宝停车省钱卡全套推广物料，贵阳成为全国首批全面铺开该模式的城市，上线首月核销率达 35%。',
      ],
    ],
    [
      '2023.10 — 2025.11',
      '遐宇科技',
      'UI 设计兼产品经理',
      [
        '以设计兼产品双角色，独立完成【企业微信 AI 会话存档】【AI 企业知识库】【发票助手】三款 SaaS 产品从 0 到 1 的全流程交付，涵盖需求调研、产品框架、B 端与 App 双端界面设计。',
        '将 AI 工具引入内容生产流程，统筹品牌 LOGO、数字 IP 形象、官网及推广物料的完整视觉输出，在精简团队配置下保障品牌交付质量。',
        '兼任双角色期间减少设计与产品的对齐成本，缩短项目交付周期，降低跨岗位沟通损耗。',
      ],
    ],
    [
      '2022.07 — 2022.12',
      '广东云林信息',
      'UI 设计师',
      [
        '带领设计团队完成【宁夏沙坡头森林检测云平台】【广东省海洋生物监测平台】可视化大屏及 App 设计，制定 UI 组件规范，统一产品视觉标准。',
        '通过信息架构重组与交互迭代，用户办公效率提升约 90%。',
        '建立在线 UI 走查文档机制，主导与前端开发的对齐流程，降低还原偏差与返工率。',
      ],
    ],
    [
      '2021.05 — 2022.07',
      '北京宇信科技',
      'UI 设计师',
      [
        '参与中国建设银行 Web、iOS、Android、可视化大屏及公众号多端体验设计，独立完成从需求对接到界面上线的完整流程。',
        '主导电子银行频道视觉系统升级，从旧版本跨越式重构，功能层级更清晰，视觉风格对齐当前行业趋势。',
        '以数据可视化设计方法优化建行内部党建项目视觉体系，提升数据对比直观性，为管理层提供可视化决策界面。',
      ],
    ],
    [
      '2017.07 — 2021.04',
      '广州奇点未来科技',
      'UI 设计师',
      [
        '主导 3C 电商小程序及 App、手机回收维修小程序从品牌 VI 到界面上线的完整设计，连续两年获得年度优秀员工。',
      ],
    ],
  ]

  return (
    <div className="relative mx-auto max-w-[1440px] px-0 pb-28 md:pb-48">
      <div className="pointer-events-none absolute inset-x-4 top-0 -z-10 h-[520px] rounded-full bg-[#AE27DE]/16 blur-[100px] sm:inset-x-10 sm:h-[720px] sm:blur-[140px]" />

      <div className="relative overflow-hidden rounded-[24px] border border-white/16 bg-[linear-gradient(145deg,rgba(45,25,58,0.92),rgba(18,8,31,0.96))] text-[#F2F0E8] shadow-[0_24px_72px_rgba(0,0,0,0.34),inset_0_1px_0_rgba(255,255,255,0.12)] sm:rounded-[34px] sm:shadow-[0_30px_100px_rgba(0,0,0,0.36),inset_0_1px_0_rgba(255,255,255,0.12)]">
        <a
          href="#hero"
          className="absolute left-5 top-5 z-10 inline-flex h-10 items-center gap-2 rounded-full border border-white/12 bg-black/24 px-4 text-xs font-semibold text-white/68 backdrop-blur-md transition-all duration-300 hover:border-[#AE27DE]/42 hover:bg-[#AE27DE]/16 hover:text-white sm:left-7 sm:top-7 sm:h-11 sm:px-5 sm:text-sm md:left-12 lg:left-16"
        >
          <ArrowLeft className="size-4" strokeWidth={1.8} />
          返回
        </a>

        <div className="grid gap-7 px-5 pb-9 pt-20 sm:gap-10 sm:px-7 sm:pb-12 sm:pt-24 md:px-12 lg:grid-cols-[1.08fr_0.92fr] lg:px-16 lg:pb-20 lg:pt-24">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-white/62 sm:gap-3 sm:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#AE27DE] shadow-[0_0_18px_rgba(174,39,222,0.78)] sm:h-2 sm:w-2 sm:shadow-[0_0_22px_rgba(174,39,222,0.82)]" />
              Senior Visual Designer · AI Design Workflow
            </p>
            <p className="mt-7 max-w-[760px] text-justify text-base leading-[1.72] text-white/76 sm:mt-12 sm:text-xl sm:leading-[1.76] sm:text-white/78">
              UI 设计是职业的起点，8 年经验覆盖电商、金融、SaaS、城市服务等行业，担任产品与界面设计。近年积极拥抱 AI 技术，以「设计思维 × 算法能力」推动智能系统开发，成功上线亚马逊生图平台、AI 提示词库站、HTML 生视频网站及评论区数据分析平台。在设计经验不断积累的同时，也具备将创意概念通过 AI 工具落地的能力，实现设计与技术的跨界融合。
            </p>
            <div className="mt-8 max-w-[640px] rounded-[22px] border border-white/18 bg-white/[0.025] px-5 py-5 text-sm font-medium leading-[1.8] text-white/64 sm:mt-12 sm:rounded-[34px] sm:px-8 sm:py-8 sm:text-[clamp(1.1rem,1.55vw,1.75rem)] sm:leading-[1.7] md:px-10 md:py-9">
              <p>Phone / WeChat：18620076095</p>
              <p className="mt-3 sm:mt-5">Email：540815945@qq.com</p>
              <p className="mt-3 sm:mt-5">北京理工大学珠海学院·艺术与设计学院</p>
            </div>
          </div>

          <aside className="grid content-stretch gap-7 lg:h-full">
            <figure className="relative m-0 min-h-[300px] overflow-hidden rounded-[22px] border border-white/18 bg-[#18091F] sm:min-h-[420px] sm:rounded-[28px] lg:h-full lg:min-h-[560px]">
              <img
                src="/about-suki-portrait-3.png"
                alt="胡钰素 Suki 的视觉形象照"
                className="absolute inset-0 h-full w-full object-cover object-[52%_36%] contrast-[1.04] saturate-[0.96]"
                loading="lazy"
                draggable={false}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_34%,rgba(10,5,18,0.16)_68%,rgba(7,3,13,0.42)),radial-gradient(circle_at_50%_28%,transparent_28%,rgba(8,4,15,0.28)_82%)]" />
              <div className="absolute inset-4 rounded-[18px] border border-white/16 bg-[linear-gradient(130deg,transparent_0_42%,rgba(255,255,255,0.08)_42%_43%,transparent_43%),repeating-linear-gradient(90deg,transparent_0_26px,rgba(255,255,255,0.045)_26px_27px)] mix-blend-screen sm:inset-6 sm:rounded-[22px]" />
            </figure>
          </aside>
        </div>

        <section className="px-5 py-10 sm:px-7 sm:py-14 md:px-12 lg:px-16 lg:py-20">
          <div className="grid gap-7">
            <h3 className="max-w-none text-[clamp(1.55rem,7.2vw,2.625rem)] font-extrabold leading-[1.18] tracking-[-0.04em] lg:whitespace-nowrap">专业能力和创新思维，在团队中贡献独特价值</h3>
          </div>

          <div className="mt-7 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {values.map(([number, title, desc]) => (
              <article key={number} className="min-h-0 rounded-[18px] border border-white/12 bg-white/[0.04] p-5 sm:min-h-[230px] sm:rounded-[22px] sm:p-7">
                <p className="text-lg font-extrabold text-[#AE27DE] sm:text-xl">{number}</p>
                <h4 className="mt-4 text-xl font-semibold tracking-[-0.04em] sm:mt-6 sm:text-2xl">{title}</h4>
                <p className="mt-4 text-sm leading-relaxed text-white/62 md:text-base">{desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-white/12 px-5 py-10 sm:px-7 sm:py-14 md:px-12 lg:px-16 lg:py-20">
          <div className="grid gap-4 sm:gap-7 lg:grid-cols-[0.34fr_1fr] lg:gap-16">
            <h3 className="text-[clamp(1.55rem,7.2vw,2.625rem)] font-extrabold leading-tight tracking-[-0.045em]">专业工具与能力</h3>
            <p className="max-w-[760px] text-sm leading-relaxed text-white/62 sm:text-base md:text-lg lg:translate-y-1">
              工具是方法的延伸，而不是简历里的装饰。
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-2.5 sm:mt-10 sm:gap-3">
            {tools.map((tool, index) => (
              <span
                key={tool}
                className={[
                  'rounded-full border px-3.5 py-2.5 text-xs font-semibold sm:px-4 sm:py-3 sm:text-sm',
                  index < 2
                    ? 'border-[#AE27DE]/48 bg-[#AE27DE]/18 text-white'
                    : 'border-white/12 bg-white/[0.04] text-white/72',
                ].join(' ')}
              >
                {tool}
              </span>
            ))}
          </div>
        </section>

        <section className="border-t border-white/12 px-5 py-10 sm:px-7 sm:py-14 md:px-12 lg:px-16 lg:py-20">
          <div className="grid gap-4 sm:gap-7 lg:grid-cols-[0.34fr_1fr] lg:gap-16">
            <h3 className="text-[clamp(1.55rem,7.2vw,2.625rem)] font-extrabold leading-tight tracking-[-0.045em]">精选项目</h3>
            <p className="max-w-[760px] text-sm leading-relaxed text-white/62 sm:text-base md:text-lg">
              从0到1主导项目，让业务真实落地。
            </p>
          </div>
          <div className="mt-7 grid gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-2">
            {projects.map((project) => (
              <article key={project.title} className="flex min-h-0 flex-col justify-between rounded-[20px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.025))] p-5 sm:min-h-[410px] sm:rounded-[24px] sm:p-7">
                <div>
                  <p className="text-sm font-semibold text-white/46">{project.meta}</p>
                  <h4 className="mt-4 text-xl font-semibold tracking-[-0.04em] sm:mt-6 sm:text-2xl">{project.title}</h4>
                  <p className="mt-4 text-sm leading-relaxed text-white/62 md:text-base">{project.desc}</p>
                </div>
                <div className="mt-7 border-t border-white/12 pt-5">
                  {project.results.map(([highlight, label]) => (
                    <p key={`${highlight}-${label}`} className="mt-2 text-base font-semibold leading-relaxed text-white first:mt-0">
                      <span className="text-[#9714C6]">{highlight}</span> {label}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-white/12 px-5 py-10 sm:px-7 sm:py-14 md:px-12 lg:px-16 lg:py-20">
          <div className="grid gap-7 lg:grid-cols-[0.34fr_1fr] lg:gap-16">
            <h3 className="text-[clamp(1.55rem,7.2vw,2.625rem)] font-extrabold leading-tight tracking-[-0.045em]">工作经历</h3>
          </div>
          <div className="mt-7 sm:mt-10">
            {roles.map(([date, company, title, desc], index) => (
              <article key={`${date}-${company}-${index}`} className="grid gap-3 border-t border-white/12 py-6 first:border-t-0 first:pt-0 sm:gap-4 sm:py-7 lg:grid-cols-[220px_1fr] lg:gap-8">
                <p className="text-sm font-extrabold text-[#AE27DE] md:text-base">{date}</p>
                <div>
                  <h4 className="text-xl font-semibold tracking-[-0.04em] sm:text-2xl">{company}</h4>
                  <p className="mt-1 text-sm text-white/52">{title}</p>
                  {desc.length > 0 && (
                    <ul className="mt-3 max-w-[900px] list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/62 md:text-base">
                      {desc.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid items-end gap-7 border-t border-white/12 px-5 py-12 sm:gap-12 sm:px-7 sm:py-20 md:px-12 lg:grid-cols-[1fr_0.52fr] lg:px-16 lg:py-28">
          <div className="max-w-[820px]">
            <p className="mb-4 text-xs font-semibold text-[#AE27DE] sm:mb-8 sm:text-sm">Next Collaboration</p>
            <h3 className="text-[clamp(1.55rem,7vw,2.75rem)] font-medium leading-[1.32] tracking-[-0.02em] text-white/88 sm:leading-[1.42]">
              期待为公司团队赋能
            </h3>
          </div>
          <aside className="rounded-[20px] border border-white/18 bg-white/[0.045] p-5 text-sm leading-relaxed text-white/62 sm:rounded-[24px] sm:p-7">
            <p className="text-base font-semibold text-white sm:text-lg">胡钰素 Suki Hu</p>
            <p className="mt-4">Phone / WeChat：18620076095</p>
            <p>Email：540815945@qq.com</p>
            <p className="mt-4">高级 UI 设计师证书 · 工业和信息化部</p>
            <p className="mt-4">荣誉：中国建设银行项目优秀员工，奇点科技连续两年年度优秀员工</p>
          </aside>
        </section>
      </div>
    </div>
  )
}

// ─── CREATIVE WORK GRID ───────────────────────────────────────────────────────
const WORK_CARDS = [
  {
    href: '/amazon-image-studio/index.html',
    category: 'Vibe Coding',
    title: 'AI亚马逊智创工作台',
    desc: '面向 Amazon Listing 与 A+ 内容的智能创作工具，整合产品信息解析、参考图上传、提示词策划与图片生成流程。',
    cover: '/images/amazon-ai-workbench-monitor-cover.png',
    tags: ['Amazon', 'AI工作台', 'A+内容'],
  },
  {
    href: '/hyperframes',
    category: 'AI作品',
    title: 'AI生成视频智台',
    desc: '极简形态下的点线面与多元视觉研究，用版式、色彩和秩序组织信息层级。',
    cover: '/images/hyperframes-suki-cover.png',
    tags: ['平面', '构成', '视觉系统'],
  },
  {
    href: '/prompt-library',
    category: 'Vibe Coding',
    title: 'AI提示词库积累应用',
    desc: '沉淀可复用提示词、参考图与分类标签，支持搜索筛选和一键复制，让 AI 创作灵感被持续整理与复用。',
    cover: '/images/prompt-library-cover.png',
    tags: ['Prompt Library', '一键复制', '图像归档'],
  },
  {
    href: '/review-analyzer',
    category: 'B端作品',
    title: 'VOC亚马逊评论分析',
    desc: '安装 mguozhen VOC Amazon Reviews，输入 ASIN 或评论表格，生成情绪、痛点、卖点与 Listing 优化报告。',
    cover: '/review-analyzer/dashboard.png',
    tags: ['Amazon VOC', 'Review Analyzer', 'ASIN'],
  },
  {
    href: '/ai-knowledge',
    category: 'AI作品',
    title: '知了AI企业知识库',
    desc: '面向企业内部知识沉淀与智能检索场景，整合文档管理、问答助手和权限协作流程，让分散资料转化为可复用的团队知识资产。',
    cover: '/images/ai-enterprise-knowledge-cover.png',
    tags: ['Motion', '动态图形', '叙事'],
  },
  {
    href: '/ai-session-archive/wecom-ai-session-archive.pdf',
    category: 'AI+B端作品',
    title: '企业微信AI会话存档',
    desc: '围绕企业微信会话存档场景的 AI+B 端产品设计作品，呈现从业务理解、信息架构到界面落地的完整内容。',
    cover: '/images/wecom-ai-session-cover.png',
    tags: ['AI会话存档', 'B端产品', '企业微信'],
  },
  {
    href: '/shopify-admin-skills',
    category: 'Vibe Coding',
    title: 'Shopify后台技能中心',
    desc: '围绕 Shopify 运营后台搭建技能学习与任务管理模块，把操作步骤、知识入口和工具说明整理成可浏览的产品界面。',
    cover: '/shopify-admin-skills/shopify-mono-white.png',
    tags: ['Shopify', '后台工具', 'Vibe Coding'],
  },
  {
    href: '/mobile-channel-monitoring',
    category: '可视化作品',
    title: '移动渠道检测平台',
    desc: '围绕移动渠道应用管理与检测流程，梳理项目概况、产品架构、功能模块和后台页面展示，让复杂平台能力以清晰的视觉层级呈现。',
    cover: `${BASE}/assets/showcases/form-design/cover.webp`,
    tags: ['移动检测', '渠道管理', '可视化'],
  },
  {
    href: '#showcase/ccb-channel-upgrade',
    category: 'B端作品',
    title: '建行电子银行频道升级',
    desc: '参与 Web、iOS、Android 与可视化大屏多端体验设计，主导频道视觉系统升级，让功能层级更清晰。',
    cover: `${BASE}/assets/showcases/ip-scenario/cover.webp`,
    tags: ['金融产品', '多端体验', '视觉升级'],
  },
]

const WORK_FILTERS = ['全部', ...Array.from(new Set(WORK_CARDS.map((card) => card.category)))]

export function CreativeWorkGrid() {
  const [activeFilter, setActiveFilter] = useState('全部')
  const visibleCards = useMemo(
    () => (activeFilter === '全部' ? WORK_CARDS : WORK_CARDS.filter((card) => card.category === activeFilter)),
    [activeFilter],
  )

  const selectFilter = (filter: string) => {
    setActiveFilter(filter)
    window.requestAnimationFrame(() => {
      document.getElementById('features-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  return (
    <div id="portfolio" className="relative mx-auto max-w-[1680px] px-4 pb-28 pt-2 sm:px-6 sm:pb-32 sm:pt-3 md:pt-4">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-[#AE27DE]/16 blur-[100px] sm:h-[520px] sm:w-[820px] sm:bg-[#AE27DE]/18 sm:blur-[120px]" />

      <div className="-mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
        <a
          href="#hero"
          className="inline-flex h-11 shrink-0 snap-start items-center gap-2 rounded-full border border-white/12 bg-white/[0.025] px-5 text-sm text-white/58 transition-all duration-300 hover:border-[#AE27DE]/42 hover:text-white/86 sm:h-14 sm:px-7 sm:text-base md:h-16 md:px-8 md:text-lg"
        >
          <ArrowLeft className="size-4 md:size-5" strokeWidth={1.8} />
          返回
        </a>
        {WORK_FILTERS.map((filter, index) => (
          <button
            key={filter}
            type="button"
            aria-pressed={activeFilter === filter}
            onClick={() => selectFilter(filter)}
            className={[
              'h-11 shrink-0 snap-start rounded-full border px-5 text-sm transition-all duration-300 sm:h-14 sm:px-7 sm:text-base md:h-16 md:px-8 md:text-lg',
              activeFilter === filter
                ? 'border-[#AE27DE]/70 bg-[#AE27DE]/14 text-[#C767FF] shadow-[0_0_34px_rgba(174,39,222,0.25)]'
                : 'border-white/12 bg-white/[0.025] text-white/48 hover:border-[#AE27DE]/42 hover:text-white/78',
            ].join(' ')}
          >
            {filter}
          </button>
        ))}
      </div>

      <div id="features-grid" className="mt-7 grid grid-cols-1 gap-5 sm:mt-16 sm:gap-8 lg:grid-cols-3">
        {visibleCards.map((card) => (
          <a
            key={card.href}
            href={card.href}
            className="group relative flex min-h-[500px] flex-col overflow-hidden rounded-[22px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(174,39,222,0.07)_52%,rgba(4,3,8,0.82))] p-1.5 shadow-[0_20px_60px_rgba(0,0,0,0.26),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-[#AE27DE]/46 hover:shadow-[0_29px_90px_rgba(174,39,222,0.09)] sm:min-h-[640px] sm:rounded-[28px] sm:p-2 sm:shadow-[0_24px_80px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.12)]"
          >
            <div className="relative overflow-hidden rounded-[18px] sm:rounded-[22px]" style={{ aspectRatio: '16/10' }}>
              <img
                src={card.cover}
                alt={`${card.title} 封面`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.022]"
                loading="lazy"
                draggable={false}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_46%,rgba(5,3,10,0.16))]" />
            </div>

            <div className="flex flex-1 flex-col px-5 pb-6 pt-7 sm:px-8 sm:pb-8 sm:pt-12">
              <span
                role="button"
                tabIndex={0}
                onClick={(event) => {
                  event.preventDefault()
                  selectFilter(card.category)
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    selectFilter(card.category)
                  }
                }}
                className="inline-flex self-start rounded-full border border-[#AE27DE]/44 bg-[#AE27DE]/12 px-4 py-1.5 text-xs text-[#C767FF] transition-colors hover:border-[#AE27DE]/70 hover:bg-[#AE27DE]/18 sm:px-5 sm:py-2 sm:text-sm"
              >
                {card.category}
              </span>

              <h3 className="mt-6 text-[clamp(1.55rem,7vw,2.4rem)] font-normal leading-tight tracking-[-0.055em] text-[#F2F0E8] sm:mt-8 sm:tracking-[-0.06em]">
                {card.title}
              </h3>

              <p className="mt-5 line-clamp-4 text-sm leading-relaxed text-white/42 sm:mt-7 sm:line-clamp-3 sm:text-base sm:text-white/38">
                {card.desc}
              </p>

              <div className="mt-6 flex flex-wrap gap-2 sm:mt-7 sm:gap-3">
                {card.tags.map((tag) => (
                  <span key={tag} className="rounded-xl border border-white/10 px-3 py-1.5 text-xs text-white/34 sm:px-4 sm:py-2 sm:text-sm">
                    {tag}
                  </span>
                ))}
              </div>

              <span className="mt-auto pt-8 text-sm font-medium text-[#C767FF] transition-colors group-hover:text-white sm:pt-9 sm:text-base">
                查看项目 <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}

// ─── CTA FOOTER ───────────────────────────────────────────────────────────────
export function CtaFooter() {
  const contacts = [
    {
      label: '电子邮件',
      value: '540815945@qq.com',
      href: 'mailto:540815945@qq.com',
      icon: Mail,
    },
    {
      label: '微信',
      value: '540815945',
      href: '#contact',
      icon: MessageCircle,
      featured: true,
    },
    {
      label: '小红书',
      value: '3394314459',
      href: '#contact',
      icon: BookOpenText,
    },
    {
      label: '谷歌邮箱',
      value: 'yuyusu497@gmail.com',
      href: 'mailto:yuyusu497@gmail.com',
      icon: Mail,
    },
  ]

  return (
    <section id="contact" className="relative flex min-h-screen items-start justify-center overflow-hidden px-5 pb-24 pt-10 sm:px-6 sm:pt-12">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[640px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#AE27DE]/18 blur-[130px]" />
        <div className="absolute right-[-140px] bottom-[-120px] h-[320px] w-[360px] rounded-full bg-white/[0.03] blur-[70px]" />
      </div>

      <div className="relative mx-auto w-full max-w-5xl rounded-[30px] border border-[#AE27DE]/30 bg-[linear-gradient(135deg,rgba(255,255,255,0.055),rgba(174,39,222,0.16)_46%,rgba(255,255,255,0.045))] px-6 py-14 text-center shadow-[0_0_120px_rgba(174,39,222,0.24),inset_0_1px_0_rgba(255,255,255,0.13)] backdrop-blur-xl sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#AE27DE]/40 bg-[#AE27DE]/18 px-5 py-2 text-xs uppercase tracking-[0.22em] text-[#C767FF]">
          <span className="size-2 rounded-full bg-[#AE27DE]" />
          Open to opportunities
        </div>

        <h2 className="mt-9 text-[clamp(2.8rem,6vw,5.4rem)] font-semibold leading-none tracking-[-0.08em] text-[#F2F0E8]">
          让我们一起<span className="text-[#AE27DE]">创造</span>
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-white/44 sm:text-lg">
          很高兴遇见你！期待与你共同探索创意的无限可能。
        </p>

        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
          {contacts.map((contact) => {
            const Icon = contact.icon

            return (
              <a
                key={contact.label}
                href={contact.href}
                className={[
                  'group flex min-h-28 items-center gap-5 rounded-[18px] border px-6 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5',
                  contact.featured
                    ? 'border-[#AE27DE]/44 bg-[#AE27DE]/18 hover:bg-[#AE27DE]/24'
                    : 'border-white/10 bg-white/[0.055] hover:border-[#AE27DE]/30 hover:bg-white/[0.08]',
                ].join(' ')}
              >
                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-[#AE27DE]/42 bg-[#AE27DE]/14 text-[#C767FF]">
                  <Icon className="size-6" strokeWidth={1.9} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-white/38">{contact.label}</span>
                  <span className="mt-1 block break-all text-base font-medium text-white/74">{contact.value}</span>
                </span>
                <ArrowRight className="size-5 shrink-0 text-[#AE27DE] transition-transform group-hover:translate-x-0.5" strokeWidth={1.8} />
              </a>
            )
          })}
        </div>

      </div>
    </section>
  )
}
