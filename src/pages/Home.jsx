import { Link } from 'react-router-dom'
import { projects, skills } from '../data/portfolio'
import ProjectCard from '../components/ProjectCard'

function HeroArt() {
  return (
    <div aria-label="Abstract illustration of ideas taking shape" className="hero-art-grid relative h-[310px] overflow-hidden bg-[#e8e9df] sm:h-[420px]" role="img">
      <div className="absolute left-1/2 top-[51%] h-[160px] w-[370px] -translate-x-1/2 -translate-y-1/2 rotate-[-28deg] rounded-[50%] border border-ink/30" />
      <div className="absolute left-1/2 top-[51%] h-[310px] w-[340px] -translate-x-1/2 -translate-y-1/2 rotate-[46deg] rounded-[50%] border border-ink/30" />
      <div className="absolute left-1/2 top-[21%] size-36 -translate-x-1/2 rounded-full bg-lime shadow-[0_10px_40px_#a8c76555] sm:top-[22%] sm:size-44" />
      <div className="absolute left-1/2 top-[51%] h-[120px] w-[102px] -translate-x-1/2 skew-y-[-25deg] bg-[#29332f] shadow-[18px_14px_0_#b3baaa] sm:h-[142px] sm:w-[123px]" />
      <span className="absolute left-[21%] top-[32%] text-3xl text-[#758b44]">✳</span>
      <span className="absolute bottom-5 left-5 font-mono text-[9px] leading-relaxed tracking-wide text-[#667067]">
        BUILDING WITH<br />INTENTION — NAIROBI
      </span>
      <span className="absolute right-5 top-5 font-mono text-[9px] tracking-wide text-[#667067] [writing-mode:vertical-rl]">
        KENYA · KE
      </span>
    </div>
  )
}

export default function Home() {
  return (
    <main id="main">
      <section className="mx-auto grid w-[min(1160px,calc(100%-40px))] items-center gap-10 py-12 sm:min-h-[590px] sm:w-[min(1160px,calc(100%-64px))] sm:grid-cols-[1.05fr_.95fr] sm:gap-8 sm:py-16">
        <div>
          <p className="font-mono text-[9px] tracking-[0.08em] text-[#606963] sm:text-[10px]">
            <span className="mr-2 inline-block size-[7px] rounded-full bg-[#8baa3e] shadow-[0_0_0_3px_#e5eccf]" />
            SOFTWARE ENGINEERING &amp; ICT <span className="mx-2 text-[#afb3a9]">/</span> NAIROBI, KENYA
          </p>
          <h1 className="mt-7 font-display text-[clamp(3.6rem,8vw,6rem)] leading-[.98] font-semibold tracking-[-0.085em]">
            Building useful<br />things with <span className="serif-accent">care.</span>
          </h1>
          <p className="mt-6 max-w-[420px] text-sm leading-7 text-muted">
            I’m <strong className="font-semibold text-ink">John Kamau</strong>, a software engineering and ICT professional working across full-stack development, REST APIs, and hands-on technical support.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-6">
            <Link className="inline-flex min-h-12 items-center gap-5 bg-ink px-5 text-[11px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#303a35]" to="/projects">
              Explore my work <span aria-hidden="true" className="text-base">↓</span>
            </Link>
            <Link className="inline-flex items-center gap-2 text-[11px] font-semibold" to="/contact">
              Get in touch <span aria-hidden="true" className="text-base">↗</span>
            </Link>
          </div>
          <p className="mt-10 flex items-center gap-2.5 font-mono text-[8px] tracking-[0.07em] text-[#7d837d]">
            <span className="h-px w-7 bg-[#9ba096]" />
            OPEN TO SOFTWARE ENGINEERING &amp; IT ROLES
          </p>
        </div>
        <HeroArt />
      </section>

      <section className="bg-lime">
        <div className="mx-auto grid min-h-36 w-[min(1160px,calc(100%-40px))] grid-cols-[1fr_auto] items-center gap-4 py-7 sm:w-[min(1160px,calc(100%-64px))] sm:grid-cols-[1fr_2.7fr_auto] sm:gap-10">
          <span className="font-mono text-[8px] tracking-wide sm:text-[9px]">A LITTLE ABOUT ME</span>
          <p className="col-span-1 text-[24px] leading-tight font-medium tracking-[-0.055em] sm:text-[clamp(24px,3vw,35px)]">
            Good software should feel <span className="serif-accent">simple</span> on the surface and be <span className="serif-accent">thoughtful</span> underneath.
          </p>
          <span aria-hidden="true" className="row-span-2 text-3xl sm:row-span-1">✳</span>
        </div>
      </section>

      <section className="mx-auto grid w-[min(1160px,calc(100%-40px))] gap-10 py-20 sm:w-[min(1160px,calc(100%-64px))] sm:grid-cols-2 sm:gap-[11%] sm:py-28">
        <div>
          <p className="font-mono text-[10px] tracking-[0.08em] text-muted">01 / THE PERSON BEHIND THE CODE</p>
          <h2 className="mt-6 font-display text-[clamp(2.7rem,5vw,3.7rem)] leading-[1.08] font-medium tracking-[-0.07em]">
            Curious by nature.<br /><span className="serif-accent text-forest">Developer by craft.</span>
          </h2>
        </div>
        <div className="sm:pt-12">
          <p className="max-w-xl font-display text-xl leading-relaxed font-medium tracking-[-0.035em]">
            I combine practical software development experience with a strong foundation in ICT support and troubleshooting.
          </p>
          <p className="mt-4 max-w-xl text-[13px] leading-7 text-muted">
            My software engineering training at Moringa School has covered full-stack development. At Javi Research Support, I’ve contributed to software projects; at the Ministry of Education, I supported staff and users with day-to-day IT needs.
          </p>
          <ul aria-label="Technical skills" className="mt-6 flex flex-wrap gap-2">
            {skills.slice(0, 9).map((skill) => (
              <li className="border border-line px-2.5 py-2 font-mono text-[8px] tracking-wide text-[#5f675f]" key={skill}>{skill.toUpperCase()}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#eeeee8]">
        <div className="mx-auto w-[min(1160px,calc(100%-40px))] py-20 sm:w-[min(1160px,calc(100%-64px))] sm:py-28">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.08em] text-muted">02 / SELECTED PROJECTS</p>
              <h2 className="mt-4 font-display text-5xl font-medium tracking-[-0.07em]">Selected <span className="serif-accent">work.</span></h2>
            </div>
            <Link className="hidden text-[11px] font-semibold sm:inline-flex sm:items-center sm:gap-2" to="/projects">
              All projects <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="grid gap-10 md:grid-cols-2">
            {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
          </div>
          <Link className="mt-8 inline-flex items-center gap-2 text-[11px] font-semibold sm:hidden" to="/projects">
            View all projects <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  )
}
