export interface ExperienceItem {
  company: string;
  position: string;
  duration: string;
  description: string;
  achievements?: string[];
  href?: string;
  logoUrl?: string;
}

export const experiences: ExperienceItem[] = [
  {
    "company": "Vitti Capital",
    "position": "Python Developer",
    "duration": "Mar 2026 – Present",
    "description": "Develop real-time financial analytics and AI-assisted market intelligence tools.",
    "achievements": [
      "Built real-time market analytics platforms, including an options dashboard covering 150+ symbols.",
      "Developed concurrent order execution and multi-account trading workflows with a focus on latency and reliability.",
      "Implemented streaming data visualizations, paper-trading workflows and strategy monitoring tools.",
      "Developed AI-assisted workflows for financial announcement summaries and market intelligence."
    ],
    "href": "https://vitti.capital",
    "logoUrl": "/vitti.jpeg"
  },
  {
    "company": "topmate.io",
    "position": "Career Mentor",
    "duration": "Sep 2024 – Present",
    "description": "Provide practical career, technical and product-building guidance.",
    "achievements": [
      "Mentored 500+ developers and working professionals on technical interviews, career strategy, resumes, portfolios and software engineering fundamentals.",
      "Recognized among the top 0.1% of Topmate mentors for developer mentorship.",
      "Provide individual consultations and community-based learning for developers, creators and aspiring founders."
    ],
    "href": "https://topmate.io/tusharbhardwaj",
    "logoUrl": "/topmate.jpeg"
  },
  {
    "company": "Microsoft",
    "position": "Software Engineering Intern · Azure Edge + Platform",
    "duration": "Jun 2025 – Aug 2025",
    "description": "Worked on scalable Kubernetes infrastructure with the Azure Edge + Platform team.",
    "achievements": [
      "Designed a shard-aware Kubernetes controller in Go using consistent hashing to distribute reconciliation workloads across replicas.",
      "Implemented fault-tolerant shard reassignment to improve availability during replica failovers.",
      "Enabled parallel reconciliation, reducing CPU utilization by 28%.",
      "Benchmarked controller performance and reliability on Kubernetes clusters."
    ],
    "href": "https://microsoft.com",
    "logoUrl": "/microsoft.png"
  },
  {
    "company": "Self-employed",
    "position": "Freelance Software Developer",
    "duration": "Jan 2024 – Apr 2025",
    "description": "Delivered full-stack web applications for clients in e-commerce and education.",
    "achievements": [
      "Delivered production-ready full-stack applications for three clients using React and Next.js.",
      "Built responsive user interfaces with Tailwind CSS and Framer Motion.",
      "Developed backend APIs and managed end-to-end implementation and deployment."
    ]
  },
  {
    "company": "LeetCode",
    "position": "Problem Reviewer and Solution Author",
    "duration": "Apr 2024 – Sep 2024",
    "description": "Reviewed programming problems and authored algorithmic explanations.",
    "achievements": [
      "Reviewed coding problems, edge cases, test cases and solutions for accuracy and quality.",
      "Authored and reviewed algorithmic solutions with attention to correctness, efficiency and clarity.",
      "Contributed to maintaining high-quality technical learning content for developers."
    ],
    "href": "https://leetcode.com",
    "logoUrl": "/leetcode.svg"
  }
]
