import { resources } from './highlights'

export type SitePage = { title: string; description: string; intro: string; groups: { heading: string; body: string; links?: { label: string; href: string }[] }[] }

export const portfolioPages: Record<string, SitePage> = {
  resources: {
    title: 'Free developer resources',
    description: 'Free software engineering interview preparation, system design, DSA, Git, operating systems, databases and career learning resources from Mini Anon.',
    intro: 'Start here if you want practical, free learning material. The resources below include curated open-source guides and my own learning resources.',
    groups: [
      { heading: 'Free career resources', body: 'Revision material and opportunities for developers.', links: [{ label: 'Free interview revision kit', href: '/interview-kit' }, { label: 'Career opportunities hub', href: 'https://topmate.io/tusharbhardwaj/1687823' }] },
      ...resources.map(resource => ({ heading: resource.title, body: resource.description, links: [{ label: 'View resource', href: resource.href }] })),
      { heading: 'Need personalized guidance?', body: 'Explore optional one-to-one consultations and original paid toolkits separately.', links: [{ label: 'Mentorship', href: '/mentor' }, { label: 'Digital toolkits', href: '/toolkits' }] },
    ]
  },
  'media-kit': {
    title: 'Media kit & collaborations',
    description: 'Partner with Tushar Bhardwaj (Mini Anon), a software engineer and creator with 27K+ LinkedIn followers and 500+ developers mentored.',
    intro: 'I create practical content about software engineering, developer tools, AI, careers and building products. I work with brands whose products are relevant to my audience.',
    groups: [
      { heading: 'Audience & recognition', body: '27K+ LinkedIn followers, 500+ developers mentored, Top 0.1% Topmate mentor and featured three times on Times Square. My audience includes developers, working professionals, students, creators and aspiring founders.' },
      { heading: 'Collaboration formats', body: 'Sponsored educational posts, product walkthroughs, developer-tool demonstrations, affiliate partnerships and technical content. I discuss deliverables and disclosures before accepting a partnership.' },
      { heading: 'Explore my work', body: 'Find my public content and product demos here.', links: [{ label: 'LinkedIn', href: '/linkedin' }, { label: 'X', href: '/x' }, { label: 'YouTube', href: '/youtube' }, { label: 'Medium', href: '/medium' }] },
      { heading: 'Get in touch', body: 'Share your product, campaign goals, proposed deliverables, timeline and budget. I will review whether the collaboration is a good fit.', links: [{ label: 'Email me', href: 'mailto:tusharbhardwaj2617@gmail.com?subject=Collaboration%20enquiry' }] },
    ]
  },
  uses: {
    title: 'My developer setup',
    description: 'The computers, monitor, languages and developer tools Tushar Bhardwaj uses for software engineering and product development.',
    intro: 'A practical snapshot of the equipment and tools I use for development. I prefer tools that reduce friction and help me ship reliably.',
    groups: [
      { heading: 'Hardware', body: 'Lenovo LOQ with a Ryzen 5 processor, Apple M1 MacBook and a BenQ GW2790Q 27-inch 2560×1440 monitor.' },
      { heading: 'Languages and frameworks', body: 'Python, TypeScript, JavaScript, C++, SQL and Go. I work with React, Next.js, FastAPI, Node.js and PostgreSQL depending on the project.' },
      { heading: 'Development workflow', body: 'Git, GitHub, Docker, Kubernetes, Vercel and cloud services. I explore AI-assisted development and automation while keeping testing and review part of the workflow.', links: [{ label: 'Explore projects', href: '/projects' }, { label: 'GitHub', href: '/github' }] },
    ]
  },
  now: {
    title: 'What I’m exploring',
    description: 'Tushar Bhardwaj’s current interests in software engineering, technical education, AI workflows and building useful products.',
    intro: 'Small steps, every day. This page describes my interests and direction, not a product launch schedule.',
    groups: [
      { heading: 'Engineering', body: 'Full-stack product development, distributed systems, developer experience, AI-assisted development and reliable automation.' },
      { heading: 'Education and mentorship', body: 'Sharing practical interview preparation, software engineering resources, digital toolkits and personalized consultations.', links: [{ label: 'Mentorship', href: '/mentor' }, { label: 'Free interview revision kit', href: '/interview-kit' }] },
      { heading: 'Products and community', body: 'I am exploring better ways for job seekers and professionals to connect. Revert is under development; this page does not announce upcoming capabilities.', links: [{ label: 'Projects', href: '/projects' }, { label: 'Mini Anon Weekly', href: '/newsletter' }] },
    ]
  },
  faq: {
    title: 'Frequently asked questions',
    description: 'Answers about Mini Anon, Tushar Bhardwaj, software engineering mentorship, free resources, digital products and collaborations.',
    intro: 'Quick answers to common questions about my work and offerings.',
    groups: [
      { heading: 'Who is Mini Anon?', body: 'Mini Anon is the online identity of Tushar Bhardwaj, a software engineer and former Microsoft Azure Edge + Platform intern. I share technology, career and product-building resources.' },
      { heading: 'Who can book a session?', body: 'Students, developers, working professionals, creators and aspiring founders can choose a focused consultation based on their goals.', links: [{ label: 'View consultations', href: '/mentor' }] },
      { heading: 'Where can I find free resources?', body: 'My GitHub interview playbooks and the Software Engineering Interview Revision Kit are free learning resources.', links: [{ label: 'GitHub', href: '/github' }, { label: 'Free revision kit', href: '/interview-kit' }] },
      { heading: 'What is Mini Anon Weekly?', body: 'A free email list for practical career, engineering, creator and product-building updates. You can unsubscribe anytime.', links: [{ label: 'Join the newsletter', href: '/newsletter' }] },
      { heading: 'Can I collaborate with you?', body: 'I consider relevant sponsored content, educational product walkthroughs and affiliate partnerships. I do not guarantee outcomes.', links: [{ label: 'Media kit', href: '/media-kit' }] },
    ]
  },
  privacy: {
    title: 'Privacy & analytics',
    description: 'Information about portfolio analytics and optional Google Analytics measurement.',
    intro: 'This website is a personal portfolio. External services have their own privacy policies.',
    groups: [
      { heading: 'Website analytics', body: 'The portfolio uses an existing visitor counter and Databuddy analytics to understand site usage. Optional Google Analytics, if configured, is only loaded after you opt in using the analytics control.' },
      { heading: 'Your choices', body: 'You can decline optional Google Analytics or change your preference at any time using the analytics control. Newsletter subscriptions, payments and bookings are handled by external services.' },
      { heading: 'Contact', body: 'For privacy questions, email me.', links: [{ label: 'Email', href: 'mailto:tusharbhardwaj2617@gmail.com' }] },
    ]
  },
}
