import { Project } from '@/types/project'

export const projects: Project[] = [
  {
    "id": "revert",
    "title": "Revert",
    "description": "Community-first professional networking project.",
    "longDescription": "Revert is a community-first professional networking project inspired by the challenges faced by job seekers. Its focus is professional connection and career discovery.",
    "liveLink": "https://revert.minianon.in",
    "image": "/images/revert-cover.svg",
    "tags": [
      "Professional Networking",
      "Community"
    ]
  },
  {
    "id": "controllersync",
    "title": "ControllerSync",
    "description": "Shard-aware Kubernetes controller demonstrating distributed reconciliation.",
    "longDescription": "An open-source Kubernetes custom controller that explores sharding and consistent hashing to distribute resource reconciliation across replicas. The public repository describes the Go implementation, shard ownership, rebalancing and testing on Kind clusters.",
    "githubLink": "https://github.com/tbhardwaj20/ControllerSync",
    "tags": [
      "Go",
      "Kubernetes",
      "Distributed Systems",
      "Controller Runtime"
    ]
  },
  {
    "id": "anonvault",
    "title": "AnonVault",
    "description": "Personal workspace for tasks, focus, expenses and deadlines.",
    "longDescription": "A keyboard-first personal workspace designed to organize daily tasks, focus sessions, expenses and deadlines in one place. The public source documents deployment considerations.",
    "liveLink": "https://vault.minianon.in",
    "githubLink": "https://github.com/minianon/AnonVault",
    "tags": [
      "Productivity",
      "Web App",
      "Personal Workspace"
    ]
  },
  {
    "id": "minivouch",
    "title": "MiniVouch",
    "description": "Collect and showcase testimonials from clients and collaborators.",
    "longDescription": "A testimonial wall that helps individuals collect feedback, manage submissions and showcase approved testimonials.",
    "githubLink": "https://github.com/minianon/MiniVouch",
    "tags": [
      "Testimonials",
      "Web App",
      "Creator Tools"
    ]
  },
  {
    "id": "recallai",
    "title": "RecallAI",
    "description": "Conversational AI platform with text, voice and memory.",
    "longDescription": "A conversational AI project using FastAPI, LangGraph and LiveKit to explore multi-agent orchestration, conversational memory and real-time voice interaction.",
    "githubLink": "https://github.com/minianon/RecallAI",
    "tags": [
      "FastAPI",
      "LangGraph",
      "LiveKit",
      "Conversational AI"
    ]
  },
  {
    "id": "spotlight",
    "title": "Spotlight",
    "description": "Webinar streaming and audience engagement platform.",
    "longDescription": "A webinar platform prototype focused on live streaming, attendee calls to action and lead management. The public repository includes a product walkthrough.",
    "githubLink": "https://github.com/minianon/Spotlight",
    "tags": [
      "Live Streaming",
      "Webinars",
      "Product Prototype"
    ]
  },
  {
    "id": "lifeos",
    "title": "LifeOS",
    "description": "AI-assisted student workspace for organizing information and tasks.",
    "longDescription": "A student-focused multi-agent AI prototype that explores converting scattered notices, documents and notes into structured tasks and study resources.",
    "githubLink": "https://github.com/minianon/LifeOS",
    "tags": [
      "Next.js",
      "Groq",
      "Supabase",
      "AI Workflows"
    ]
  },
  {
    "id": "launchhype",
    "title": "LaunchHype",
    "description": "AI-assisted product-launch content and visual asset generator.",
    "longDescription": "A tool for creators preparing a product launch, with platform-specific draft posts and social visual assets.",
    "liveLink": "https://launchhype.site",
    "githubLink": "https://github.com/minianon/LaunchHype",
    "tags": [
      "Creator Tools",
      "AI",
      "Product Launch"
    ]
  },
  {
    id: "shortlistme",
    title: "ShortlistMe",
    description: "Turn a resume into a shareable portfolio with visitor analytics.",
    longDescription: "Upload a resume, create a shareable portfolio, customize its layout and track visitor engagement.",
    liveLink: "https://shortlistme.site",
    githubLink: "https://github.com/minianon/ShortlistMe",
    image: "/images/shortlistme.png",
    tags: ["Next.js", "AI Parser", "TypeScript", "Tailwind CSS", "Analytics"]
  },
  {
    id: "weaave",
    title: "Weaave",
    description: "Build visual AI workflows with parallel and background execution.",
    longDescription: "A node-based canvas for connecting text, media and LLM nodes into AI workflows. Independent branches can run in parallel, with background processing.",
    liveLink: "https://weaave.minianon.in",
    githubLink: "https://github.com/minianon/weaave",
    image: "/images/weaave.jpg",
    tags: ["React Flow", "AI Workflows", "LLMs", "Node.js", "Tailwind CSS"]
  },
  {
    id: "minilink",
    title: "MiniLink",
    description: "Customizable link-in-bio pages with click analytics.",
    longDescription: "Create a customizable link-in-bio page for projects, writing and social links, with click analytics.",
    liveLink: "https://link.minianon.in",
    image: "/images/minilink.png",
    tags: ["TypeScript", "Next.js", "Sleek UI", "Tailwind CSS"]
  },
  {
    id: "autopress",
    title: "AutoPress",
    description: "Automated AI editorial platform for news and reports.",
    longDescription: "An AI-powered editorial project that tracks news sources and generates articles, briefings and reports.",
    liveLink: "https://press.minianon.in",
    githubLink: "https://github.com/minianon/AutoPress",
    image: "/images/autopress.jpeg",
    tags: ["AI Agents", "Python", "LLMs", "Autonomy", "Cron Daemons"]
  },
  {
    id: "hirelens",
    title: "HireLens",
    description: "AI-assisted resume review and candidate comparison for human reviewers.",
    longDescription: "Compare resumes against a job description and review AI-generated summaries, strengths, gaps and suggested fit indicators. The tool supports human review; it does not make hiring decisions.",
    liveLink: "https://lens.minianon.in",
    githubLink: "https://github.com/minianon/HireLens",
    image: "/images/hirelens.png",
    tags: ["AI Screening", "React", "Node.js", "Tailwind CSS", "LLMs"]
  },
  {
    id: "minimock",
    title: "MiniMock",
    description: "Browser-based, watermark-free chat and social mockups.",
    longDescription: "Create and export customizable chat, social media and AI interface mockups. Rendering happens in the browser, with watermark-free exports.",
    liveLink: "https://mock.minianon.in",
    githubLink: "https://github.com/minianon/MiniMock",
    image: "/images/minianonmock.jpg",
    tags: ["JavaScript", "HTML5 Canvas", "Mockup Editor", "Dynamic UI"]
  },
  {
    id: "minirizz",
    title: "MiniRizz",
    description: "AI-assisted suggestions for messaging and conversation.",
    longDescription: "A mobile application utilizing GPT APIs to generate engaging, contextual, and witty messaging suggestions for modern chat conversations. Never get left on read again.",
    liveLink: "https://rizz.minianon.in",
    githubLink: "https://github.com/minianon/minirizz",
    image: "/images/minirizz.jpg",
    tags: ["AI Chat", "React Native", "GPT API", "Mobile App"]
  },
  {
    id: "pulseai-prep",
    title: "PulseAI Prep",
    description: "Voice-based interview practice with AI feedback.",
    longDescription: "Practice technical and behavioral interviews with a conversational AI assistant, then review feedback on your responses.",
    liveLink: "https://ai-interview-platform-pink.vercel.app/",
    githubLink: "https://github.com/minianon/PulseAI",
    image: "/images/pulse.png",
    tags: ["AI Interviewer", "React", "Node.js", "WebSocket"]
  },
  {
    id: "anonbeats",
    title: "AnonBeats",
    description: "Personal, ad-free music player for uploading tracks, building playlists, and streaming",
    longDescription: "An elegant, lightweight music application. Upload your audio tracks, compile playlists, and stream high-quality audio ad-free on a clean, responsive neumorphic media player.",
    liveLink: "https://beats.minianon.in",
    githubLink: "https://github.com/minianon/AnonBeats",
    image: "/images/beats.jpg",
    tags: ["React", "Audio APIs", "Tailwind CSS", "Neumorphic Player"]
  },
  {
    id: "canvas-editor",
    title: "Canvas Editor",
    description: "Minimal 2D canvas for ideas with instant cloud persistence",
    longDescription: "A minimalist infinite 2D drafting canvas designed for quick brainstorming and wireframing, complete with real-time cloud sync and collaborative persistence.",
    liveLink: "https://canvas.minianon.in",
    githubLink: "https://github.com/minianon/Canvas-Editor",
    image: "/images/canvas.png",
    tags: ["React", "HTML5 Canvas API", "Cloud DB", "Brainstorming"]
  },
  {
    id: "maze-solver",
    title: "Maze Solver",
    description: "An interactive maze generator and solver with multiple algorithms",
    longDescription: "A visual simulation highlighting maze generation and solving via DFS, BFS, Dijkstra, and A* search algorithms. Customize wall densities and watch algorithm speeds in real-time.",
    liveLink: "https://maze.minianon.in",
    githubLink: "https://github.com/minianon/MazeSolver",
    image: "/images/path.png",
    tags: ["HTML5 Canvas", "Search Algorithms", "React", "Visualizations"]
  }
];

export const featuredProjectIds = ['revert', 'shortlistme', 'minilink', 'weaave', 'controllersync', 'minimock'] as const

export const projectGroups = [
  { title: 'AI & Automation', description: 'Visual workflows, AI tools and automation.', ids: ['weaave', 'autopress', 'recallai', 'lifeos'] },
  { title: 'Career & Professional Development', description: 'Networking, portfolios, resume review and interview practice.', ids: ['revert', 'shortlistme', 'hirelens', 'pulseai-prep'] },
  { title: 'Creator & Developer Tools', description: 'Practical tools for sharing, creating and organizing work.', ids: ['minilink', 'minimock', 'minivouch', 'launchhype', 'anonvault', 'canvas-editor'] },
  { title: 'Engineering & Experiments', description: 'Distributed systems, prototypes and smaller builds.', ids: ['controllersync', 'spotlight', 'minirizz', 'anonbeats', 'maze-solver'] },
] as const

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id)
}

export const getAllProjects = (): Project[] => {
  return projectGroups.flatMap(group => group.ids.flatMap(id => projects.filter(project => project.id === id)))
}
