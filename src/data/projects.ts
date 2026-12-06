import { Project } from '@/types/project'

export const projects: Project[] = [
  {
    "id": "revert",
    "title": "Revert",
    "description": "Community-first professional networking project — under development.",
    "longDescription": "Revert is a professional networking project inspired by the challenges faced by job seekers. It is currently under development; this description does not imply that planned features have launched.",
    "liveLink": "https://revert.minianon.in",
    "image": "/revert.svg",
    "tags": [
      "Professional Networking",
      "Community",
      "Under Development"
    ],
    "status": "Under development"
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
    description: "Turn a resume into a customizable portfolio with analytics.",
    longDescription: "Transform your resume into a stunning, interactive portfolio in seconds. Build, customize, and share a fully-featured portfolio directly from your resume with built-in visitor tracking, SEO meta tags, and premium visual components. Free forever.",
    liveLink: "https://shortlistme.site",
    githubLink: "https://github.com/minianon/ShortlistMe",
    image: "/images/shortlistme.png",
    tags: ["Next.js", "AI Parser", "TypeScript", "Tailwind CSS", "Analytics"]
  },
  {
    id: "weaave",
    title: "Weaave",
    description: "Build and connect AI workflows on a visual canvas.",
    longDescription: "Weaave is a dynamic node-based canvas for building, connecting, and deploying sophisticated AI workflows. Combine custom prompt chains, LLM nodes, and database triggers visually. Once you see it, you won't go back.",
    liveLink: "https://weaave.minianon.in",
    githubLink: "https://github.com/minianon/weaave",
    image: "/images/weaave.jpg",
    tags: ["React Flow", "AI Workflows", "LLMs", "Node.js", "Tailwind CSS"]
  },
  {
    id: "minilink",
    title: "MiniLink",
    description: "Customizable link-in-bio pages with click analytics.",
    longDescription: "MiniLink is a privacy-focused, ad-free alternative to Linktree. Create your beautiful, custom link-in-bio hub in seconds, loaded with smooth animations and lightning-fast load times. Free forever.",
    liveLink: "https://link.minianon.in",
    image: "/images/minilink.png",
    tags: ["TypeScript", "Next.js", "Sleek UI", "Tailwind CSS"]
  },
  {
    id: "autopress",
    title: "AutoPress",
    description: "Autonomous AI Editorial. Real Reporting. Independent Perspectives.",
    longDescription: "An autonomous AI editorial engine that crawls, parses, structures, and publishes independent news, reporting, and editorial commentary. Runs fully independently using advanced agent swarms.",
    liveLink: "https://press.minianon.in",
    githubLink: "https://github.com/minianon/AutoPress",
    image: "/images/autopress.jpeg",
    tags: ["AI Agents", "Python", "LLMs", "Autonomy", "Cron Daemons"]
  },
  {
    id: "hirelens",
    title: "HireLens",
    description: "AI-assisted resume review and candidate comparison for human reviewers.",
    longDescription: "A professional recruitment dashboard that leverages LLMs to parse, score, rank, and summarize bulk developer resumes, providing hiring teams with detailed candidate evaluations.",
    liveLink: "https://lens.minianon.in",
    githubLink: "https://github.com/minianon/HireLens",
    image: "/images/hirelens.png",
    tags: ["AI Screening", "React", "Node.js", "Tailwind CSS", "LLMs"]
  },
  {
    id: "minimock",
    title: "MiniMock",
    description: "Instant chat, social media, and AI mockups. No data saved. No watermark. Easy to use.",
    longDescription: "A canvas-based mockup editor to generate high-fidelity chat, tweet, and social interface images instantly. Easy to customize and export with no watermark and complete client-side data privacy.",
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
    description: "AI-driven interview preparation with mock interviews and feedback",
    longDescription: "An interactive educational portal providing mock technical and behavioral interviews. Conducts real-time analysis on candidate responses and delivers deep analytical feedback with structured grading.",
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
  { title: 'Products', description: 'Applications and tools for developers, professionals and creators.', ids: ['revert', 'shortlistme', 'minilink', 'weaave', 'minimock', 'hirelens', 'anonvault', 'pulseai-prep', 'minivouch', 'launchhype'] },
  { title: 'Engineering', description: 'Projects exploring systems, AI orchestration and technical architecture.', ids: ['controllersync', 'recallai', 'autopress'] },
  { title: 'Experiments', description: 'Prototypes and smaller explorations.', ids: ['spotlight', 'lifeos', 'minirizz', 'anonbeats', 'canvas-editor', 'maze-solver'] },
] as const

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id)
}

export const getAllProjects = (): Project[] => {
  return projects
}
