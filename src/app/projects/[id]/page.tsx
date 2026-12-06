import { getProjectById, getAllProjects, projectGroups } from '@/data/projects'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import ProjectDetailClient from '@/components/ProjectDetailClient'

type Props = {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const project = getProjectById(id)
  
  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }
  
  const images = project.image ? [{ url: project.image, alt: `${project.title} by Tushar Bhardwaj` }] : undefined
  return {
    title: `${project.title} | Tushar Bhardwaj`,
    description: project.description,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      title: project.title,
      description: project.description,
      type: 'article',
      url: `/projects/${project.id}`,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.description,
      images: project.image ? [project.image] : undefined,
    }
  }
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params
  const project = getProjectById(id)
  const allProjects = getAllProjects()
  
  if (!project) {
    notFound()
  }
  
  const category = projectGroups.find(group => group.ids.some(projectId => projectId === project.id))?.title

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': project.id === 'revert' || project.status ? 'CreativeWork' : project.id === 'controllersync' ? 'SoftwareSourceCode' : 'SoftwareApplication',
    name: project.title,
    description: project.longDescription ?? project.description,
    url: `https://minianon.in/projects/${project.id}`,
    image: project.image ? `https://minianon.in${project.image}` : undefined,
    ...(!project.status && project.id !== 'controllersync' && project.id !== 'revert' ? { applicationCategory: category ?? 'WebApplication' } : {}),
    genre: category,
    keywords: [category, ...project.tags].filter(Boolean).join(', '),
    sameAs: [project.liveLink, project.githubLink].filter(Boolean),
    author: { '@id': 'https://minianon.in/#person' },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProjectDetailClient project={project} allProjects={allProjects} />
    </>
  )
}
