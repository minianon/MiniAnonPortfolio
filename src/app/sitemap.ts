import type { MetadataRoute } from 'next'
import { getAllProjects } from '@/data/projects'
import { portfolioPages } from '@/data/portfolioPages'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://minianon.in'
  // Medium article mirrors canonicalize to the original, so they are intentionally omitted.
  const pages = ['', '/projects', '/blogs', '/interview-experiences', '/sponsors', ...Object.keys(portfolioPages).map(slug => '/' + slug)]
  return [
    ...pages.map(path => ({ url: base + (path || '/') })),
    ...getAllProjects().map(project => ({
      url: base + '/projects/' + project.id,
      images: project.image ? [base + project.image] : undefined,
    })),
  ]
}
