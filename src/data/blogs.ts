import { BlogPost } from '@/types/blog'

export const blogs: BlogPost[] = [
  // Posts about the apps I build. Each lives on the app's own site (its canonical), so they link there rather than to Medium.
  {
    id: 'why-i-built-revert',
    title: 'Why I built Revert',
    readTime: '3 min read',
    externalUrl: 'https://revert.minianon.in/blog/why-i-built-revert'
  },
  {
    id: 'why-i-built-clackboard',
    title: 'I made my laptop keyboard sound like a mechanical one',
    readTime: '3 min read',
    externalUrl: 'https://clackboard.minianon.in/blog/why-i-built-clackboard/'
  },
  {
    id: 'shortlistme-not-getting-shortlisted',
    title: 'You’re Not Getting Shortlisted — And You Don’t Even Know Why',
    readTime: '3 min read',
    externalUrl: 'https://shortlistme.site/blog/not-getting-shortlisted'
  },
  {
    id: 'minilink-for-developers',
    title: 'MiniLink: The Most Customizable Link-in-Bio Platform for Developers (2026)',
    readTime: '3 min read',
    externalUrl: 'https://link.minianon.in/blog/minilink-customizable-link-in-bio-for-developers'
  },
  {
    id: 'minilink-best-free-link-in-bio',
    title: 'Best Free Link-in-Bio Platform in 2026',
    readTime: '3 min read',
    externalUrl: 'https://link.minianon.in/blog/best-free-link-in-bio-platform-2026'
  }
]

export const interviewExperiences: BlogPost[] = [
  {
    id: 'eightfold-ai-internship',
    title: 'Inside Eightfold.ai’s Agentic AI Internship Hiring Process (2026)',
    readTime: '4 min read',
    externalUrl: 'https://medium.com/@minianon/inside-eightfold-ais-agentic-ai-internship-hiring-process-2026-f86dcb625aa8',
    claps: 180
  },
  {
    id: 'stripe-interview',
    title: 'Stripe Technical Team Screen Interview Experience',
    readTime: '3 min read',
    externalUrl: 'https://medium.com/@minianon/stripe-technical-team-screen-interview-experience-3a6a9f958075',
    claps: 150
  },
  {
    id: 'trilogy-interview',
    title: 'Trilogy Innovations Winter Internship 2026: On-Campus Interview Experience',
    readTime: '3 min read',
    externalUrl: 'https://medium.com/@minianon/trilogy-innovations-winter-internship-2026-on-campus-interview-experience-7f2e243ac1c6',
    claps: 155
  },
  {
    id: 'cred-machine-coding',
    title: 'CRED Backend Intern: Machine Coding Round Interview Experience',
    readTime: '4 min read',
    externalUrl: 'https://medium.com/@minianon/cred-backend-intern-machine-coding-round-interview-experience-66a3e28abb90',
    claps: 173
  },
  {
    id: 'optum-interview',
    title: 'Optum Data Engineering Interview Experience (Mumbai)',
    readTime: '4 min read',
    externalUrl: 'https://medium.com/@minianon/optum-data-engineering-interview-experience-mumbai-818b53371fde',
    claps: 158
  },
  {
    id: 'microsoft-internship',
    title: 'How I Secured a Microsoft Software Engineer Internship (2025)',
    readTime: '4 min read',
    externalUrl: 'https://medium.com/@minianon/microsoft-swe-intern-hyderabad-bengaluru-noida-sep-2024-offer-28f71a07adce',
    claps: 157
  }
]

export const getBlogById = (id: string): BlogPost | undefined => {
  return blogs.find(blog => blog.id === id) ?? interviewExperiences.find(blog => blog.id === id)
}
