// 扇形卡片：精确复刻原版定位（两组弧形，上弧 + 下弧构成圆形布局）
const TOP_CARDS = [
  { src: '/assets/collage-cards/card-04.webp', left: '-6.84%',  top: '6.88%',  rotate: -28, z: 28 },
  { src: '/assets/collage-cards/card-01.webp', left: '14.44%',  top: '-3.76%', rotate: -12, z: 29 },
  { src: '/assets/collage-cards/card-08.webp', left: '37.96%',  top: '-9.92%', rotate:   0, z: 30 },
  { src: '/assets/collage-cards/card-03.webp', left: '61.48%',  top: '-3.76%', rotate:  12, z: 22 },
  { src: '/assets/collage-cards/card-05.webp', left: '82.76%',  top: '6.88%',  rotate:  28, z: 21 },
]

const BOTTOM_CARDS = [
  { src: '/assets/collage-cards/card-07.webp', left: '-6.84%',  top: '69.04%', rotate:  28, z: 27 },
  { src: '/assets/collage-cards/card-10.webp', left: '14.44%',  top: '80.24%', rotate:  12, z: 26 },
  { src: '/assets/collage-cards/card-02.webp', left: '37.96%',  top: '86.4%',  rotate:   0, z: 25 },
  { src: '/assets/collage-cards/card-06.webp', left: '61.48%',  top: '80.24%', rotate: -12, z: 24 },
  { src: '/assets/collage-cards/card-09.webp', left: '82.76%',  top: '69.04%', rotate: -28, z: 23 },
]

function CollageCard({ src, left, top, rotate, z }: {
  src: string; left: string; top: string; rotate: number; z: number
}) {
  return (
    <div className="absolute" style={{ left, top, width: '23.5%', zIndex: z }}>
      <div
        className="overflow-hidden rounded-[24px] bg-[#1B1B1B] shadow-[0_18px_40px_rgba(0,0,0,0.18)]"
        style={{ transform: `perspective(1200px) rotate(${rotate}deg)` }}
      >
        <div className="relative aspect-square w-full bg-[#1B1B1B]">
          <img
            src={`https://www.lu78.art${src}`}
            alt=""
            className="h-full w-full object-contain"
            loading="lazy"
            draggable={false}
          />
        </div>
      </div>
    </div>
  )
}

export default function CollageFan() {
  return (
    <div className="relative mx-auto px-2 py-4 md:px-0">
      {/* 扇形卡片容器（正方形，卡片溢出可见） */}
      <div className="relative mx-auto aspect-square w-full max-w-[760px] md:max-w-[820px]">
        <div className="absolute inset-0 scale-[1.16] md:scale-[1.2]">
          {[...TOP_CARDS, ...BOTTOM_CARDS].map((card, i) => (
            <CollageCard key={i} {...card} />
          ))}
        </div>
      </div>

      {/* CREATIVE AI */}
      <div className="relative z-10 mx-auto mt-8 max-w-4xl px-6 text-center">
        <img
          src="https://www.lu78.art/assets/creativeAI.svg"
          alt="Creative AI"
          className="mx-auto w-full max-w-2xl"
          draggable={false}
        />
      </div>
    </div>
  )
}
