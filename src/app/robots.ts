import { MetadataRoute } from 'next'

// Public pages are open to search and AI crawlers. API responses are not landing pages.
const agents = ['*', 'Googlebot', 'Bingbot', 'Google-Extended', 'OAI-SearchBot', 'GPTBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Applebot', 'Applebot-Extended', 'Amazonbot', 'CCBot', 'Bytespider']

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: agents, allow: '/', disallow: '/api/' }],
    sitemap: 'https://minianon.in/sitemap.xml',
  }
}
