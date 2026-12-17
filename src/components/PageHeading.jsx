export default function PageHeading({ eyebrow, title, accent, description }) {
  return (
    <div className="mb-12 max-w-3xl sm:mb-16">
      <p className="mb-5 font-mono text-[10px] tracking-[0.08em] text-muted">{eyebrow}</p>
      <h1 className="font-display text-5xl leading-[1.02] font-medium tracking-[-0.075em] sm:text-7xl">
        {title} <span className="serif-accent text-forest">{accent}</span>
      </h1>
      {description && <p className="mt-6 max-w-xl text-sm leading-7 text-muted">{description}</p>}
    </div>
  )
}
