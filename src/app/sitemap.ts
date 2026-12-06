import type { MetadataRoute } from 'next'
import { projects } from '@/data/projects'
import { portfolioPages } from '@/data/portfolioPages'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://minianon.in'
  // Medium article mirrors canonicalize to the original, so they are intentionally omitted.
  return ['', '/projects', '/blogs', '/sponsors', ...Object.keys(portfolioPages).map(slug => '/' + slug), ...projects.map(p => '/projects/' + p.id)].map(path => ({ url: base + (path || '/') }))
}
