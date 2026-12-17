function InventoryVisual() {
  return (
    <div className="relative z-10 w-[78%] max-w-[660px] -rotate-2 bg-[#f7f8f3] shadow-[0_18px_50px_#27352a24] transition-transform duration-300 group-hover:rotate-0 group-hover:-translate-y-1">
      <div className="flex h-7 items-center gap-1.5 bg-[#eceee7] px-3">
        <i className="size-[5px] rounded-full bg-[#aeb5a7]" />
        <i className="size-[5px] rounded-full bg-[#aeb5a7]" />
        <i className="size-[5px] rounded-full bg-[#aeb5a7]" />
        <span className="ml-auto font-mono text-[7px] text-[#879086]">inventory / dashboard</span>
      </div>
      <div className="grid min-h-40 grid-cols-[18%_1fr] sm:min-h-52">
        <div className="flex flex-col gap-3.5 bg-[#26312d] p-3 sm:p-5">
          <b className="mb-1 size-5 rounded-md bg-lime" />
          <i className="h-1 w-[70%] bg-[#59665e]" />
          <i className="h-1 w-[70%] bg-[#59665e]" />
          <i className="h-1 w-[70%] bg-[#59665e]" />
        </div>
        <div className="p-3 sm:p-6">
          <div className="mb-4 h-2 w-[35%] bg-[#414c44]" />
          <div className="flex gap-2">
            <i className="h-9 flex-1 bg-[#e8eadf] sm:h-11" />
            <i className="h-9 flex-1 bg-[#e8eadf] sm:h-11" />
            <i className="h-9 flex-1 bg-[#e8eadf] sm:h-11" />
          </div>
          <div className="mt-3 flex h-14 items-end justify-around bg-[#f0f1eb] px-3 sm:h-20">
            {[32, 59, 44, 82, 32, 59, 44].map((height, index) => (
              <i className="w-[6%] bg-[#9abe5a]" key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function CarWashVisual() {
  return (
    <div className="relative z-10 h-[202px] w-[116px] rotate-[8deg] rounded-[20px] border-4 border-[#29322c] bg-[#f5f4ee] p-[9px] shadow-[12px_15px_0_#8e9484] transition-transform duration-300 group-hover:rotate-2 group-hover:-translate-y-1">
      <div className="mx-auto mb-3 h-1 w-[31px] rounded bg-[#29322c]" />
      <div className="p-1">
        <span className="font-mono text-[6px] text-[#6e7867]">CAR WASH</span>
        <div className="mx-auto my-3 h-[62px] w-[62px] rounded-[50%_50%_48%_40%] bg-[#c5e77d]" />
        <div className="my-[7px] h-1 bg-[#d7d9cf]" />
        <div className="my-[7px] h-1 w-[64%] bg-[#d7d9cf]" />
        <div className="mt-3 h-[17px] rounded-full bg-[#29322c]" />
      </div>
    </div>
  )
}

export function ProjectVisual({ type }) {
  return (
    <div
      aria-label={type === 'inventory' ? 'Illustration of an inventory dashboard' : 'Illustration of a car wash booking interface'}
      className={`project-lines relative flex h-[230px] items-center justify-center overflow-hidden sm:h-[330px] ${type === 'inventory' ? 'bg-[#d8e1ce]' : 'bg-[#d9d5c8]'}`}
      role="img"
    >
      {type === 'inventory' ? <InventoryVisual /> : <CarWashVisual />}
      <span className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full border border-[#26312d55] text-base transition-colors group-hover:bg-ink group-hover:text-white">
        ↗
      </span>
    </div>
  )
}

export default function ProjectCard({ project }) {
  return (
    <article className="group">
      <ProjectVisual type={project.visual} />
      <div className="flex items-start justify-between gap-4 pt-4">
        <div>
          <p className="mb-2 font-mono text-[9px] tracking-wide text-muted">{project.number} / {project.type}</p>
          <h2 className="font-display text-xl font-semibold tracking-[-0.04em]">{project.title}</h2>
          <p className="mt-2 max-w-2xl text-[12px] leading-6 text-muted">{project.description}</p>
          <ul aria-label={`${project.title} technologies`} className="mt-3 flex flex-wrap gap-1.5">
            {project.technologies.map((technology) => (
              <li className="border border-[#d4d8ce] px-2 py-1 font-mono text-[8px] text-[#606960]" key={technology}>
                {technology}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
