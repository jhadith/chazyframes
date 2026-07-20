import { projects } from '../data/siteContent'
import { Button } from './Button'
import { SectionHeading } from './SectionHeading'

export function Projects() {
  return (
    <section id="proyectos" className="bg-zinc-100 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Our work" title="Recent projects" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <article className="group overflow-hidden border border-zinc-300 bg-white" key={project.title}>
              <div className="aspect-[4/3] overflow-hidden bg-zinc-300">
                <img
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  src={project.image}
                  alt={`${project.title} project`}
                />
              </div>
              <div className="border-t-4 border-brand-red bg-zinc-950 p-4">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-red">
                  {project.category}
                </p>
                <h3 className="mt-1 font-display text-lg font-black uppercase text-white">
                  {project.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button href="#contacto" variant="dark">
            View more projects
          </Button>
        </div>
      </div>
    </section>
  )
}
