import PageHeading from '../components/PageHeading'
import { education, experience, skills } from '../data/portfolio'

function TimelineEntry({ title, subtitle, description }) {
  return (
    <article className="relative ml-1 border-l border-line pb-8 pl-6 last:pb-0">
      <span aria-hidden="true" className="absolute top-1 left-[-4px] size-[7px] rounded-full border border-[#829c4d] bg-paper" />
      <h3 className="font-display text-lg leading-snug font-semibold tracking-[-0.035em]">{title}</h3>
      <p className="mt-1.5 font-mono text-[8px] leading-relaxed tracking-[0.04em] text-muted">{subtitle}</p>
      {description && <p className="mt-3 max-w-2xl text-[12px] leading-6 text-muted">{description}</p>}
    </article>
  )
}

export default function Experience() {
  return (
    <main className="mx-auto min-h-[65vh] w-[min(1160px,calc(100%-40px))] py-16 sm:w-[min(1160px,calc(100%-64px))] sm:py-24" id="main">
      <PageHeading
        accent="doing."
        description="My experience spans software development and practical IT support, supported by formal ICT and software engineering training."
        eyebrow="02 / EXPERIENCE & EDUCATION"
        title="Learning by"
      />
      <div className="grid gap-12 md:grid-cols-2 md:gap-[8%]">
        <section className="border-t border-line pt-5" aria-labelledby="experience-heading">
          <h2 className="mb-7 font-mono text-[9px] tracking-[0.08em] text-muted" id="experience-heading">EXPERIENCE</h2>
          <div className="space-y-8">
            {experience.map((item) => (
              <TimelineEntry description={item.description} key={item.role} subtitle={item.organization} title={item.role} />
            ))}
          </div>
        </section>
        <section className="border-t border-line pt-5" aria-labelledby="education-heading">
          <h2 className="mb-7 font-mono text-[9px] tracking-[0.08em] text-muted" id="education-heading">EDUCATION</h2>
          <div className="space-y-8">
            {education.map((item) => (
              <TimelineEntry
                description={item.description}
                key={item.institution}
                subtitle={`${item.institution} · ${item.dates}`}
                title={item.qualification}
              />
            ))}
          </div>
        </section>
      </div>
      <section className="mt-14 border-t border-line pt-5" aria-labelledby="skills-heading">
        <h2 className="font-mono text-[9px] tracking-[0.08em] text-muted" id="skills-heading">TECHNICAL SKILLS</h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li className="border border-line px-3 py-2 font-mono text-[9px] tracking-wide text-[#5f675f]" key={skill}>{skill.toUpperCase()}</li>
          ))}
        </ul>
      </section>
      <section className="mt-12 border-t border-line pt-5" aria-labelledby="strengths-heading">
        <h2 className="font-mono text-[9px] tracking-[0.08em] text-muted" id="strengths-heading">PROFESSIONAL STRENGTHS</h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">
          Problem-solving and troubleshooting · Full-stack development · Technical and user support · Team collaboration · Adaptability · Attention to detail · Communication
        </p>
      </section>
    </main>
  )
}
