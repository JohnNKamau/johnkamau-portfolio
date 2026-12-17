import PageHeading from '../components/PageHeading'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/portfolio'

export default function Projects() {
  return (
    <main className="mx-auto min-h-[65vh] w-[min(1160px,calc(100%-40px))] py-16 sm:w-[min(1160px,calc(100%-64px))] sm:py-24" id="main">
      <PageHeading
        accent="work."
        description="A couple of practical projects I’ve worked on, combining full-stack development with thoughtful, useful features."
        eyebrow="01 / SELECTED PROJECTS"
        title="Selected"
      />
      <div className="grid gap-12 md:grid-cols-2">
        {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
      </div>
      <p className="mt-12 border-t border-line pt-5 text-xs leading-6 text-muted">
        Project repository links are not listed here yet. Visit my <a className="font-semibold text-ink underline underline-offset-4" href="https://github.com/JohnNKamau" rel="noreferrer" target="_blank">GitHub profile</a> to see my code.
      </p>
    </main>
  )
}
