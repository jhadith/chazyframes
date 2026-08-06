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
    <section id="proyectos" className="bg-zinc-950 bg-texture px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our work"
          title="Recent projects"
          titleClassName="text-white text-[2.1rem] sm:text-[2.8rem]"
          eyebrowClassName="text-brand-red"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <article className="group relative overflow-hidden border border-zinc-800 bg-zinc-950" key={`${project.title}-${project.category}`}>
              <div className="aspect-[4/3] w-full overflow-hidden relative bg-zinc-900">
                <img
                  className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-40 group-hover:delay-150"
                  src={project.image}
                  alt={`${project.title} project`}
                />
                
                {/* Gradient for initial readability */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent transition-opacity duration-500 opacity-0 lg:opacity-100 lg:group-hover:opacity-0 lg:group-hover:delay-150 pointer-events-none" />

                {/* Single unified content container */}
                <div className="absolute inset-x-0 bottom-0 p-4 border-t-4 border-brand-red lg:border-transparent transition-all duration-500 ease-out bg-zinc-950/95 lg:bg-zinc-950/0 lg:group-hover:bg-zinc-950/100 lg:group-hover:border-brand-red translate-y-0 lg:translate-y-2 lg:group-hover:translate-y-0 lg:group-hover:delay-150">
                  
                  {/* Category: Only one instance in the DOM */}
                  <p className="border-l-2 border-brand-red pl-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-red lg:text-white drop-shadow-none lg:drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] transition-colors duration-500 lg:group-hover:text-brand-red lg:group-hover:drop-shadow-none lg:group-hover:delay-150">
                    {project.category}
                  </p>
                  
                  {/* Title: Expands dynamically without breaking layout */}
                  <div className="grid grid-rows-[1fr] lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr] transition-all duration-500 ease-out lg:group-hover:delay-150">
                    <div className="overflow-hidden">
                      <h3 className="mt-1 font-display text-lg font-black uppercase text-white">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
