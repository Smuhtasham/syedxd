import { useId } from 'react'

// Generated, code-only visuals for project cards. Swap for screenshots any time.

const TILE_HUES = ['#5eead4', '#a78bfa', '#f0abfc', '#93c5fd', '#fcd34d', '#fda4af']

function Window({ className = '', children }) {
  return (
    <div className={`absolute flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0b0912]/90 shadow-2xl shadow-black/60 ${className}`}>
      <div className="flex shrink-0 items-center gap-1.5 border-b border-white/5 px-3 py-2">
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="ml-3 h-1.5 w-1/4 rounded-full bg-white/10" />
      </div>
      <div className="min-h-0 flex-1">{children}</div>
    </div>
  )
}

const Bar = ({ w = '60%', o = 0.12, h = 6 }) => (
  <span className="block rounded-full" style={{ width: w, height: h, background: `rgb(255 255 255 / ${o})` }} />
)

function Dashboard({ accent }) {
  const id = useId()
  return (
    <Window className="inset-x-[11%] top-[11%] bottom-[11%]">
      <div className="flex h-full">
        <aside className="hidden w-[20%] space-y-3 border-r border-white/5 p-3 sm:block">
          <span className="block h-2 w-3/4 rounded-full" style={{ background: accent }} />
          {[70, 55, 80, 50, 65].map((w) => <Bar key={w} w={`${w}%`} />)}
        </aside>
        <div className="flex flex-1 flex-col gap-3 p-3 sm:p-4">
          <div className="grid grid-cols-3 gap-2">
            {[0.9, 0.6, 0.75].map((v, i) => (
              <div key={i} className="space-y-2 rounded-lg border border-white/5 bg-white/[0.02] p-2.5">
                <Bar w="45%" o={0.1} h={4} />
                <span className="block h-3 rounded-full" style={{ width: `${v * 70}%`, background: i === 0 ? accent : 'rgb(255 255 255 / 0.25)' }} />
              </div>
            ))}
          </div>
          <div className="relative min-h-0 flex-[1.4] rounded-lg border border-white/5 bg-white/[0.02] p-3">
            <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="h-full w-full">
              <defs>
                <linearGradient id={`${id}-a`} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor={accent} stopOpacity="0.45" />
                  <stop offset="100%" stopColor={accent} stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 80 C 30 70, 50 40, 80 50 S 130 85, 160 55 S 220 15, 250 30 S 285 20, 300 10 L 300 100 L 0 100 Z" fill={`url(#${id}-a)`} />
              <path d="M0 80 C 30 70, 50 40, 80 50 S 130 85, 160 55 S 220 15, 250 30 S 285 20, 300 10" fill="none" stroke={accent} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-[2fr_1fr] gap-2">
            <div className="flex items-end gap-1.5 rounded-lg border border-white/5 bg-white/[0.02] p-3">
              {[40, 65, 50, 85, 60, 75, 45, 90, 70].map((h, i) => (
                <span key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i === 7 ? accent : 'rgb(255 255 255 / 0.14)' }} />
              ))}
            </div>
            <div className="flex items-center justify-center rounded-lg border border-white/5 bg-white/[0.02] p-2">
              <svg viewBox="0 0 36 36" className="h-full max-h-20 w-full">
                <circle cx="18" cy="18" r="14" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="4" />
                <circle cx="18" cy="18" r="14" fill="none" stroke={accent} strokeWidth="4" strokeDasharray="62 88" strokeLinecap="round" transform="rotate(-90 18 18)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Window>
  )
}

function Nft({ accent }) {
  return (
    <>
      <Window className="left-[11%] top-[10%] bottom-[10%] w-[52%]">
        <div className="grid h-full grid-cols-3 content-start gap-2 p-3">
          {TILE_HUES.map((hue, i) => (
            <div key={hue} className="space-y-1.5 rounded-lg border border-white/5 bg-white/[0.02] p-1.5">
              <div
                className="aspect-square rounded-md"
                style={{ background: `radial-gradient(circle at ${30 + i * 8}% ${35 + (i % 3) * 10}%, ${hue}, transparent 62%), #120f1c` }}
              />
              <Bar w="70%" o={0.14} h={4} />
              <span className="block font-mono text-[9px] text-white/40">Ξ 0.{i + 2}{i * 3}</span>
            </div>
          ))}
        </div>
      </Window>
      <div className="animate-float-y absolute bottom-[16%] right-[11%] top-[18%] flex w-[28%] flex-col gap-3 rounded-xl border border-white/10 bg-[#0b0912]/95 p-3 shadow-2xl shadow-black/60">
        <div
          className="aspect-square rounded-lg"
          style={{ background: `conic-gradient(from 200deg at 50% 50%, ${accent}, #a78bfa, #f0abfc, ${accent})` }}
        />
        <Bar w="80%" o={0.2} />
        <Bar w="50%" o={0.1} h={4} />
        <span className="mt-auto rounded-md py-2 text-center font-mono text-[10px] font-semibold uppercase tracking-widest text-ink" style={{ background: accent }}>
          Mint
        </span>
      </div>
    </>
  )
}

function Ai({ accent }) {
  const bubbles = [
    { me: false, w: ['80%', '55%'] },
    { me: true, w: ['70%'] },
    { me: false, w: ['90%', '75%', '40%'] },
    { me: true, w: ['50%'] },
  ]
  return (
    <>
      <Window className="left-[11%] top-[10%] bottom-[10%] w-[52%]">
        <div className="flex h-full flex-col gap-2.5 p-3">
          {bubbles.map((b, i) => (
            <div key={i} className={`flex items-start gap-2 ${b.me ? 'flex-row-reverse' : ''}`}>
              {!b.me && <span className="mt-1 size-4 shrink-0 rounded-full" style={{ background: accent }} />}
              <div
                className="w-[70%] space-y-1.5 rounded-xl p-2.5"
                style={{ background: b.me ? `${accent}26` : 'rgb(255 255 255 / 0.04)' }}
              >
                {b.w.map((w, j) => <Bar key={j} w={w} o={b.me ? 0.3 : 0.14} h={5} />)}
              </div>
            </div>
          ))}
          <div className="mt-auto flex items-center gap-2 rounded-lg border border-white/10 p-2">
            <Bar w="60%" o={0.1} h={5} />
            <span className="ml-auto size-4 rounded-md" style={{ background: accent }} />
          </div>
        </div>
      </Window>
      <div className="animate-float-y absolute right-[11%] top-1/2 flex w-[26%] -translate-y-1/2 flex-col items-center gap-3 rounded-2xl border border-white/10 bg-[#0b0912]/95 p-4 shadow-2xl shadow-black/60">
        <svg viewBox="0 0 36 36" className="w-full">
          <circle cx="18" cy="18" r="15" fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="2.5" />
          <circle cx="18" cy="18" r="15" fill="none" stroke={accent} strokeWidth="2.5" strokeDasharray="68 94" strokeLinecap="round" transform="rotate(-90 18 18)" />
        </svg>
        <Bar w="70%" o={0.2} />
        <Bar w="45%" o={0.1} h={4} />
      </div>
    </>
  )
}

function Orbit({ accent, title }) {
  return (
    <>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative aspect-square h-[82%]">
          {[1, 0.72, 0.46].map((s, i) => (
            <div
              key={s}
              className="animate-spin-slow absolute inset-0 m-auto rounded-full border border-white/10"
              style={{
                width: `${s * 100}%`,
                height: `${s * 100}%`,
                animationDuration: `${22 + i * 9}s`,
                animationDirection: i % 2 ? 'reverse' : 'normal',
              }}
            >
              <span
                className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full"
                style={{ background: accent, boxShadow: `0 0 18px ${accent}` }}
              />
            </div>
          ))}
          <div
            className="absolute inset-0 m-auto size-[24%] rounded-full"
            style={{ background: `radial-gradient(circle at 32% 30%, #fff, ${accent} 42%, transparent 72%)` }}
          />
        </div>
      </div>
      <span className="absolute bottom-[8%] left-[11%] font-display text-[10cqw] font-semibold leading-none tracking-[-0.05em] text-white/90">
        {title}
      </span>
    </>
  )
}

function Type({ accent, title }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <span className="outline-text font-display text-[19cqw] font-bold leading-none tracking-[-0.04em]">{title}</span>
      <span
        className="absolute font-display text-[19cqw] font-bold leading-none tracking-[-0.04em]"
        style={{ color: accent, clipPath: 'inset(52% 0 0 0)' }}
      >
        {title}
      </span>
      <span className="absolute inset-x-[11%] top-1/2 h-px" style={{ background: `${accent}80` }} />
    </div>
  )
}

function Site({ accent }) {
  return (
    <>
      <Window className="left-[11%] top-[10%] bottom-[16%] w-[60%]">
        <div className="flex h-full flex-col gap-4 p-4">
          <div className="flex items-center justify-between">
            <span className="h-2 w-12 rounded-full" style={{ background: accent }} />
            <span className="flex gap-2">
              <Bar w="22px" o={0.14} h={4} />
              <Bar w="22px" o={0.14} h={4} />
              <Bar w="22px" o={0.14} h={4} />
            </span>
          </div>
          <div className="mt-[6%] space-y-2.5">
            <span className="block h-4 w-[85%] rounded-full bg-white/80" />
            <span className="block h-4 w-[62%] rounded-full" style={{ background: accent }} />
            <span className="block h-2 w-[70%] rounded-full bg-white/15" />
            <span className="block h-2 w-[50%] rounded-full bg-white/15" />
          </div>
          <span className="mt-1 w-fit rounded-full px-4 py-1.5 font-mono text-[9px] font-semibold uppercase tracking-widest text-ink" style={{ background: accent }}>
            Enquire
          </span>
          <div className="mt-auto grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="aspect-[4/3] rounded-md border border-white/5 bg-white/[0.03]" />
            ))}
          </div>
        </div>
      </Window>
      <div className="animate-float-y absolute bottom-[10%] right-[11%] w-[38%] rounded-xl border border-white/10 bg-[#0b0912]/95 p-3 shadow-2xl shadow-black/60">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="font-mono text-[9px] uppercase tracking-widest text-white/50">/admin · enquiries</span>
          <span className="size-1.5 shrink-0 rounded-full bg-teal" />
        </div>
        {[0.8, 0.6, 0.7, 0.5].map((w, i) => (
          <div key={i} className="flex items-center gap-2 border-t border-white/5 py-1.5">
            <span className="size-3 shrink-0 rounded-full bg-white/10" />
            <Bar w={`${w * 60}%`} o={0.18} h={4} />
            <span
              className="ml-auto rounded-full px-1.5 py-0.5 font-mono text-[8px]"
              style={i === 0 ? { background: `${accent}33`, color: accent } : { background: 'rgb(255 255 255 / 0.06)', color: 'rgb(255 255 255 / 0.4)' }}
            >
              {i === 0 ? 'new' : 'read'}
            </span>
          </div>
        ))}
      </div>
    </>
  )
}

const ARTS = { dashboard: Dashboard, nft: Nft, ai: Ai, orbit: Orbit, type: Type, site: Site }

export default function ProjectArt({ kind, accent, title }) {
  const Art = ARTS[kind] ?? Orbit
  return (
    <div className="@container relative h-full w-full overflow-hidden bg-ink-3" aria-hidden="true">
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(110% 80% at 85% 0%, ${accent}38, transparent 60%), radial-gradient(80% 60% at 0% 100%, ${accent}1f, transparent 60%)`,
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <Art accent={accent} title={title} />
    </div>
  )
}
