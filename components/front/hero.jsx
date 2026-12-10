import { HeroSlideshow } from "@/components/front/hero-slideshow"
import { Reveal } from "@/components/front/reveal"

const WAVE_STYLE = `
@keyframes dinkes-wave-x {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
@keyframes dinkes-wave-y {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(8px); }
}
@media (prefers-reduced-motion: reduce) {
  .dinkes-wave-x, .dinkes-wave-y { animation: none !important; }
}
`

function seamlessWavePath({ y, amplitude, period, width = 2400, invert = false }) {
  const half = period / 2
  const controlY = invert ? y + amplitude : y - amplitude
  let d = `M0 ${y} Q${half / 2} ${controlY} ${half} ${y}`
  for (let x = period; x <= width; x += half) {
    d += ` T${x} ${y}`
  }
  d += " V160 H0 Z"
  return d
}

const WAVES = [
  {
    path: seamlessWavePath({ y: 72, amplitude: 52, period: 600 }),
    fillOpacity: "0.45",
    height: "48%",
    duration: "22s",
  },
  {
    path: seamlessWavePath({ y: 88, amplitude: 40, period: 400, invert: true }),
    fillOpacity: "0.7",
    height: "40%",
    duration: "16s",
  },
  {
    path: seamlessWavePath({ y: 104, amplitude: 28, period: 300 }),
    fillOpacity: "0.92",
    height: "32%",
    duration: "11s",
    reverse: true,
  },
]

function WaveLayer({ path, fillOpacity, height, duration, reverse }) {
  return (
    <div
      className="dinkes-wave-y"
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height,
        overflow: "hidden",
        animation: "dinkes-wave-y 7s ease-in-out infinite",
      }}
    >
      <svg
        className="dinkes-wave-x"
        viewBox="0 0 2400 160"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{
          display: "block",
          width: "200%",
          height: "100%",
          animation: `dinkes-wave-x ${duration} linear infinite${reverse ? " reverse" : ""}`,
        }}
      >
        <path d={path} fill="var(--primary)" fillOpacity={fillOpacity} />
      </svg>
    </div>
  )
}

export function Hero() {
  return (
    <section className="relative overflow-hidden text-white">
      <style dangerouslySetInnerHTML={{ __html: WAVE_STYLE }} />

      <HeroSlideshow />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/35 to-black/20" />

      <div className="relative mx-auto max-w-6xl px-4 py-14 md:py-20 lg:py-24 pb-28 md:pb-32">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.22em] text-white/70">
            Pemerintah Kabupaten Boven Digoel
          </p>
        </Reveal>
        <Reveal delay={90}>
          <h1 className="mt-3 max-w-3xl font-display text-[2.05rem] leading-[1.15] sm:text-5xl md:text-[3.15rem] md:leading-[1.12] tracking-[-0.02em]">
            Selamat datang di website resmi{" "}
            <em className="italic font-medium text-white">Dinas Kesehatan Boven Digoel</em>
          </h1>
        </Reveal>
        <Reveal delay={170}>
          <p className="mt-4 max-w-xl text-sm sm:text-base text-white/80 leading-relaxed">
            Pengumuman dinas, data puskesmas, dan program kesehatan masyarakat
            untuk seluruh distrik.
          </p>
        </Reveal>

        <Reveal delay={260}>
        <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-sm border-t border-white/20 pt-5">
          <div>
            <dt className="text-[11px] uppercase tracking-wider text-white/65">
              IGD / ambulans
            </dt>
            <dd className="mt-0.5 font-medium">119 · 24 jam</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-wider text-white/65">
              Kantor dinas
            </dt>
            <dd className="mt-0.5 font-medium">Tanah Merah</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-wider text-white/65">
              Hari kerja
            </dt>
            <dd className="mt-0.5 font-medium">Senin–Jumat, 08.00–15.00</dd>
          </div>
        </dl>
        </Reveal>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] min-h-32">
        {WAVES.map((wave) => (
          <WaveLayer key={wave.path} {...wave} />
        ))}
      </div>
    </section>
  )
}
