import { projects as baseProjects } from '../data/siteContent'
import { images } from '../assets/images'
import { SectionHeading } from './SectionHeading'

const extraProjects = [
  { title: 'Garage Framing', category: 'Residential', image: images.projects[0] },
  { title: 'Custom Deck Build', category: 'Outdoor', image: images.projects[1] },
  { title: 'Retail Framing', category: 'Commercial', image: images.projects[2] },
  { title: 'Second Floor Addition', category: 'Remodeling', image: images.projects[3] },
  { title: 'Stone Accent Frame', category: 'Design', image: images.projects[0] },
  { title: 'Porch Extension', category: 'Outdoor', image: images.projects[1] },
  { title: 'Warehouse Wall System', category: 'Industrial', image: images.projects[2] },
  { title: 'Roof Truss Installation', category: 'Structural', image: images.projects[3] },
]

export function Projects() {
  const projects = [...baseProjects, ...extraProjects]

  return (
    <section id="proyectos" className="bg-zinc-100 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our work"
          title="Recent projects"
          titleClassName="text-zinc-950 text-[2.1rem] sm:text-[2.8rem]"
          eyebrowClassName="text-brand-red"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <article className="group overflow-hidden border border-zinc-300 bg-white" key={`${project.title}-${project.category}`}>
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
      </div>
    </section>
  )
}
