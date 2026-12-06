import type { Metadata } from 'next'
import { projects, getProjectSections } from '@/data/projects'
import ProjectsListClient from '@/components/ProjectsListClient'

const description = 'AI products and developer tools built by Tushar Bhardwaj (Mini Anon) — Weaave, ShortlistMe, HireLens, MiniLink and more, with live demos and source code.'

export const metadata: Metadata = {
  title: 'Projects | Tushar Bhardwaj',
  description,
  alternates: { canonical: '/projects' },
  openGraph: { title: 'Projects | Tushar Bhardwaj', description, url: '/projects', type: 'website', images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Tushar Bhardwaj — Mini Anon' }] },
  twitter: { card: 'summary_large_image', title: 'Projects | Tushar Bhardwaj', description, images: ['/opengraph-image'] },
}

export default function ProjectsPage() {
  const { featuredGroups, otherProjects } = getProjectSections()
  const groups = [
    ...featuredGroups.map(group => ({
      title: group.title === 'Engineering & Experiments' ? 'Engineering' : group.title,
      description: group.title === 'Engineering & Experiments' ? 'Systems engineering and distributed infrastructure.' : group.description,
      projects: group.projects,
    })),
    { title: 'Other Projects', description: 'More tools, prototypes and experiments.', projects: otherProjects },
  ]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Mini Anon projects',
    description,
    url: 'https://minianon.in/projects',
    mainEntity: {
      '@type': 'ItemList',
      name: 'Project categories',
      itemListElement: groups.map((group, groupIndex) => ({
        '@type': 'ListItem',
        position: groupIndex + 1,
        item: {
          '@type': 'ItemList',
          name: group.title,
          description: group.description,
          numberOfItems: group.projects.length,
          itemListElement: group.projects.map((project, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'CreativeWork',
                name: project.title,
                description: project.description,
                url: `https://minianon.in/projects/${project.id}`,
                genre: group.title,
                image: project.image ? `https://minianon.in${project.image}` : undefined,
              },
          })),
        },
      })),
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProjectsListClient projects={projects} />
    </>
  )
}
