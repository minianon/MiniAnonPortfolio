'use client'

import { MasonryProjectCard } from '@/components/MasonryProjectCard'
import { projectGroups } from '@/data/projects'
import FadeIn from '@/components/FadeIn'
import DiagonalPattern from '@/components/DiagonalPattern'
import PageNavigation from '@/components/Navigation'
import { Project } from '@/types/project'
import NeumorphButton from '@/components/NeumorphButton'

interface ProjectsListClientProps {
  projects: Project[]
}

const showcaseIds = new Set<string>(['weaave', 'autopress', 'revert', 'shortlistme', 'hirelens', 'pulseai-prep', 'minilink', 'minimock', 'controllersync'])

export default function ProjectsListClient({ projects }: ProjectsListClientProps) {
  const groupedProjects = projectGroups.map(group => ({
    ...group,
    projects: group.ids.flatMap(id => projects.filter(project => project.id === id)),
  }))
  const otherProjects = groupedProjects.flatMap(group => group.projects.filter(project => !showcaseIds.has(project.id)))

  return (
    <div className="min-h-screen transition-colors duration-300 relative" style={{ fontFamily: 'var(--font-hk-grotesk)' }}>
      <div className="relative mx-auto max-w-4xl">
        <DiagonalPattern side="left" topOffset="0" />
        <DiagonalPattern side="right" topOffset="0" />
        
        <div className="mx-auto sm:w-[calc(100%-120px)] w-full max-w-4xl sm:px-0">
          <div className="prose dark:prose-invert max-w-none">
            <div className="text-base">
              <FadeIn delay={0.1} duration={0.5}>
                <div className="sm:px-12 py-2">
                  <div className="px-4 mb-4 sm:mb-6 pt-4 sm:pt-6">
                    <div className="mb-4 sm:mb-6">
                      <PageNavigation />
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-[family-name:var(--font-instrument-serif)] italic font-medium mb-4 text-neutral-900 dark:text-neutral-100 tracking-tight">
                      Projects
                    </h1>
                    <p className="text-lg text-neutral-500 dark:text-neutral-400 tracking-wide">
                      A selection of products and engineering projects I've built.
                    </p>
                  </div>
                </div>
              </FadeIn>
              
              <div className="sm:px-12 py-2">
                <div className="px-4">
                  {groupedProjects.map(group => {
                    const featured = group.projects.filter(project => showcaseIds.has(project.id))
                    if (!featured.length) return null
                    return (
                    <section key={group.title} className="mb-8">
                      <h2 className="text-xl font-[family-name:var(--font-instrument-serif)] text-neutral-900 dark:text-neutral-100">{group.title === 'Engineering & Experiments' ? 'Engineering' : group.title}</h2>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 mb-4">{group.title === 'Engineering & Experiments' ? 'Systems engineering and distributed infrastructure.' : group.description}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 group">
                        {featured.map(project => <MasonryProjectCard key={project.id} project={project} />)}
                      </div>
                    </section>
                    )
                  })}

                  {otherProjects.length > 0 && (
                    <details className="group/other rounded-xl border border-neutral-200 dark:border-white/10 p-4 sm:p-5 mb-8">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-neutral-900 dark:text-neutral-100 [&::-webkit-details-marker]:hidden">
                        <span className="font-medium">Other projects <span className="ml-1 text-sm font-normal text-neutral-500 dark:text-neutral-400">({otherProjects.length})</span></span>
                        <span aria-hidden="true" className="text-xl leading-none transition-transform group-open/other:rotate-45">+</span>
                      </summary>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-3 mb-4">More tools, prototypes and experiments.</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 group">
                        {otherProjects.map(project => <MasonryProjectCard key={project.id} project={project} />)}
                      </div>
                    </details>
                  )}
                  
                  {/* More on GitHub button */}
                  <FadeIn delay={0.5}>
                    <div className="flex justify-center mt-8 sm:mt-10">
                      <a 
                        href="https://github.com/minianon" 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        <NeumorphButton className="inline-flex items-center px-5 py-2.5 text-xs sm:text-sm text-neutral-800 dark:text-white/80 hover:text-neutral-900 dark:hover:text-white">
                          More on → GitHub
                        </NeumorphButton>
                      </a>
                    </div>
                  </FadeIn>
                </div>
              </div>
              <div className="pb-24 sm:pb-28" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
