// 77 张 3D 插画，来自原站 more-gallery 画廊
const IMAGES = Array.from({ length: 77 }, (_, i) => {
  const n = String(i + 1).padStart(2, '0')
  return `https://www.lu78.art/assets/more-gallery-placeholders/canvas-${n}.webp?v=20260423-1`
})

export default function GalleryGrid() {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
      <div
        className="grid p-[40px] gap-[80px]"
        style={{ gridTemplateColumns: 'repeat(6, 188px)' }}
      >
        {IMAGES.map((src, i) => (
          <article
            key={i}
            className="group w-[188px] h-[188px] flex items-center justify-center"
          >
            <img
              src={src}
              alt={`作品 ${i + 1}`}
              loading="lazy"
              className="block max-h-full max-w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.14] group-hover:rotate-[-4deg]"
            />
          </article>
        ))}
      </div>
    </div>
  )
}
