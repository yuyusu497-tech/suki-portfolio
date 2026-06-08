export default function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen h-[100dvh] overflow-hidden bg-black">
      {/* 视频背景 */}
      <div className="absolute -inset-px">
        <video
          src="/hero-suki-cover.mp4"
          className="block h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        />
      </div>

      {/* 渐变遮罩 */}
      <div className="pointer-events-none absolute inset-0 z-[2] bg-[linear-gradient(180deg,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.16)_36%,rgba(0,0,0,0.38)_100%)]" />
      <div className="pointer-events-none absolute inset-0 z-[3] bg-[radial-gradient(circle_at_16%_56%,rgba(0,0,0,0.22),transparent_0_34%),radial-gradient(circle_at_24%_40%,rgba(255,255,255,0.04),transparent_0_18%),radial-gradient(circle_at_36%_50%,rgba(173,255,98,0.04),transparent_0_20%)]" />
    </section>
  )
}
