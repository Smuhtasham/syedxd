import SplitReveal from './SplitReveal'

export default function SectionHeading({ index, label, title, className = '' }) {
  return (
    <div className={className}>
      <p className="label flex items-center gap-3">
        <span className="text-violet-soft">({index})</span>
        <span>{label}</span>
        <span className="h-px w-10 bg-line-strong" />
      </p>
      {title && (
        <SplitReveal
          as="h2"
          className="mt-5 font-display text-[clamp(2.5rem,6.5vw,6rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
        >
          {title}
        </SplitReveal>
      )}
    </div>
  )
}
