'use client'

import { ProjectCard } from '@/components/ProjectCard'
import Link from 'next/link'
import { ProjectNavigation } from '@/components/ProjectNavigation'
import FadeIn from '@/components/FadeIn'
import { FadeInUp } from '@/components/ui/PageTransitions'
import DiagonalPattern from '@/components/DiagonalPattern'
import PageNavigation from '@/components/Navigation'
import { Project } from '@/types/project'
import { caseStudies } from '@/data/caseStudies'

interface ProjectDetailClientProps {
  project: Project;
  allProjects: Project[];
}

export default function ProjectDetailClient({ project, allProjects }: ProjectDetailClientProps) {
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
                  </div>
                </div>
              </FadeIn>
              <FadeInUp delay={0.4}>
                <div className="sm:px-12 py-2">
                  <div className="px-4">
                    <ProjectCard project={project} isDetailed />
                  </div>
                </div>
              </FadeInUp>
              {caseStudies[project.id] && (
                <section className="sm:px-12 px-4 py-8">
                  <h2 className="text-xl font-[family-name:var(--font-instrument-serif)]">Project case study</h2>
                  {Object.entries(caseStudies[project.id]).map(([label, body]) => (
                    <div key={label} className="mt-5">
                      <h3 className="capitalize font-medium">{label}</h3>
                      <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{body}</p>
                    </div>
                  ))}
                </section>
              )}
              {project.id === 'revert' && (
                <section className="sm:px-12 px-4 py-6">
                  <h2 className="text-xl font-[family-name:var(--font-instrument-serif)]">Job-alert community</h2>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">Follow the Mini Anon job-alert channels on your preferred platform.</p>
                  <div className="mt-3 flex flex-wrap gap-4 text-sm">
                    <Link href="/whatsapp" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">WhatsApp job alerts ↗</Link>
                    <Link href="/telegram" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Telegram job alerts ↗</Link>
                  </div>
                </section>
              )}
              <div className="sm:px-12 px-4"><ProjectNavigation currentProject={project} allProjects={allProjects} /></div>
              <div className="pb-16 sm:pb-20" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
