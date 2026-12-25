import { Project } from '@/types/project'

export const projects: Project[] = [
  {
    id: 'clackboard',
    title: 'Clackboard',
    description: 'Make any keyboard sound mechanical on Windows and Mac.',
    longDescription: 'Clackboard plays real mechanical switch sounds as you type in any app. You can assign sounds to shortcuts and mute it automatically during calls or in selected apps.',
    liveLink: 'https://clackboard.minianon.in/',
    demoLink: 'https://www.youtube.com/watch?v=a2Zm6r2e60M',
    image: '/images/clackboard.png',
    tags: ['Tauri', 'Rust', 'Windows', 'macOS'],
  },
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
    "image": "/images/controllersync.png",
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
    "image": "/images/anonvault-cover.svg",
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
    "image": "/images/minivouch.png",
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
    "image": "/images/recallai-cover.svg",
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
    "demoLink": "https://www.youtube.com/watch?v=vm8MJT4ivkM",
    "githubLink": "https://github.com/minianon/Spotlight",
    "image": "/images/spotlight.png",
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
    "image": "/images/lifeos-cover.svg",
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
    "image": "/images/launchhype-cover.svg",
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
    longDescription: "Create and edit a shareable portfolio directly from a resume, with customizable themes and visitor analytics.",
    liveLink: "https://shortlistme.site",
    demoLink: "https://www.youtube.com/watch?v=MfsYZDbfY50",
    image: "/images/shortlistme-2026.png",
    tags: ["Next.js", "AI Parser", "TypeScript", "Tailwind CSS", "Analytics"]
  },
  {
    id: "weaave",
    title: "Weaave",
    description: "Visual AI workflow builder with parallel execution and background processing.",
    longDescription: "Build and connect AI workflows on a node-based canvas, using prompt chains, LLM nodes, parallel execution and background processing.",
    liveLink: "https://weaave.minianon.in",
    githubLink: "https://github.com/minianon/weaave",
    image: "/images/weaave.jpg",
    tags: ["React Flow", "AI Workflows", "LLMs", "Node.js", "Tailwind CSS"]
  },
  {
    id: "minilink",
    title: "MiniLink",
    description: "Customizable link-in-bio pages with click analytics.",
    longDescription: "Create a customizable link-in-bio page with links, profile sections and click analytics.",
    liveLink: "https://link.minianon.in",
    demoLink: "https://www.youtube.com/watch?v=VOSVsOchvnk",
    image: "/images/minilink-2026.png",
    tags: ["TypeScript", "Next.js", "Sleek UI", "Tailwind CSS"]
  },
  {
    id: "autopress",
    title: "AutoPress",
    description: "An AI-powered editorial platform for generating articles.",
    longDescription: "An AI-powered editorial platform that collects source material and generates articles.",
    liveLink: "https://press.minianon.in",
    githubLink: "https://github.com/minianon/AutoPress",
    image: "/images/autopress.jpeg",
    tags: ["AI Agents", "Python", "LLMs", "Autonomy", "Cron Daemons"]
  },
  {
    id: "hirelens",
    title: "HireLens",
    description: "AI-assisted resume review, candidate ranking and comparison for human reviewers.",
    longDescription: "Review resumes in bulk, compare candidates and use AI-assisted scoring to support human hiring decisions.",
    liveLink: "https://lens.minianon.in",
    githubLink: "https://github.com/minianon/HireLens",
    image: "/images/hirelens.png",
    tags: ["AI Screening", "React", "Node.js", "Tailwind CSS", "LLMs"]
  },
  {
    id: "minimock",
    title: "MiniMock",
    description: "Watermark-free mockups of chat, social media and AI interfaces for design and storytelling.",
    longDescription: "Create and export watermark-free fictional chat, social media and AI interface mockups in the browser for design and storytelling.",
    liveLink: "https://mock.minianon.in",
    githubLink: "https://github.com/minianon/MiniMock",
    image: "/images/minianonmock.jpg",
    tags: ["JavaScript", "HTML5 Canvas", "Mockup Editor", "Dynamic UI"]
  },
  {
    id: "minirizz",
    title: "MiniRizz",
    description: "AI-powered suggestions for better replies.",
    longDescription: "Generate contextual suggestions for messaging and conversation.",
    liveLink: "https://rizz.minianon.in",
    demoLink: "https://www.youtube.com/shorts/6pRaVFQdmJk",
    githubLink: "https://github.com/minianon/minirizz",
    image: "/images/minirizz.jpg",
    tags: ["AI Chat", "React Native", "GPT API", "Mobile App"]
  },
  {
    id: "pulseai-prep",
    title: "PulseAI Prep",
    description: "Voice-based mock interviews with AI feedback.",
    longDescription: "Practice technical and behavioral interviews using voice-based AI simulations, with feedback and structured scoring.",
    liveLink: "https://ai-interview-platform-pink.vercel.app/",
    githubLink: "https://github.com/minianon/PulseAI",
    image: "/images/pulse.png",
    tags: ["AI Interviewer", "React", "Node.js", "WebSocket"]
  },
  {
    id: "anonbeats",
    title: "AnonBeats",
    description: "An ad-free music player for personal tracks and playlists.",
    longDescription: "Upload audio tracks, make playlists and stream your own music without ads.",
    liveLink: "https://beats.minianon.in",
    githubLink: "https://github.com/minianon/AnonBeats",
    image: "/images/beats.jpg",
    tags: ["React", "Audio APIs", "Tailwind CSS", "Neumorphic Player"]
  },
  {
    id: "canvas-editor",
    title: "Canvas Editor",
    description: "A simple 2D canvas with cloud storage.",
    longDescription: "A simple 2D canvas for brainstorming and wireframing with cloud sync.",
    liveLink: "https://canvas.minianon.in",
    githubLink: "https://github.com/minianon/Canvas-Editor",
    image: "/images/canvas.png",
    tags: ["React", "HTML5 Canvas API", "Cloud DB", "Brainstorming"]
  },
  {
    id: "maze-solver",
    title: "Maze Solver",
    description: "Interactive maze generation and solving with multiple algorithms.",
    longDescription: "Explore maze generation and search algorithms including DFS, BFS, Dijkstra and A* through interactive visualizations.",
    liveLink: "https://maze.minianon.in",
    githubLink: "https://github.com/minianon/MazeSolver",
    image: "/images/path.png",
    tags: ["HTML5 Canvas", "Search Algorithms", "React", "Visualizations"]
  }
];

export const featuredProjectIds = ['revert', 'clackboard', 'shortlistme', 'minilink', 'weaave', 'controllersync', 'minimock'] as const

export const projectGroups = [
  {"title":"AI & Automation","description":"Tools for AI workflows, automation and assisted writing.","ids":["weaave","autopress","recallai","lifeos"]},
  {"title":"Career & Professional Development","description":"Tools for networking, portfolios, hiring and interview practice.","ids":["revert","shortlistme","hirelens","pulseai-prep"]},
  {"title":"Creator & Developer Tools","description":"Tools for creating, sharing and organizing work.","ids":["clackboard","minilink","minimock","minivouch","launchhype","anonvault","canvas-editor"]},
  {"title":"Engineering & Experiments","description":"Systems engineering projects, prototypes and smaller experiments.","ids":["controllersync","spotlight","minirizz","anonbeats","maze-solver"]},
] as const

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id)
}

const showcaseIds = new Set<string>(['clackboard', 'weaave', 'autopress', 'revert', 'shortlistme', 'hirelens', 'pulseai-prep', 'minilink', 'minimock', 'controllersync'])

export const getProjectSections = (availableProjects: Project[] = projects) => {
  const groupedProjects = projectGroups.map(group => ({
    ...group,
    projects: group.ids.flatMap(id => availableProjects.filter(project => project.id === id)),
  }))

  return {
    featuredGroups: groupedProjects.map(group => ({
      ...group,
      projects: group.projects.filter(project => showcaseIds.has(project.id)),
    })).filter(group => group.projects.length > 0),
    otherProjects: groupedProjects.flatMap(group => group.projects.filter(project => !showcaseIds.has(project.id))),
  }
}

export const getAllProjects = (): Project[] => {
  const { featuredGroups, otherProjects } = getProjectSections()
  return [...featuredGroups.flatMap(group => group.projects), ...otherProjects]
}
