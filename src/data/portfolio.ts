export type IconKey =
  | 'code'
  | 'server'
  | 'cloud'
  | 'cpu'
  | 'layers'
  | 'terminal'
  | 'shield'
  | 'sparkles';

export interface SocialLink {
  label: string;
  url: string;
  handle: string;
}

export interface StatItem {
  label: string;
  value: string;
  detail: string;
}

export interface SkillItem {
  name: string;
  tier: 'Core' | 'Proficient' | 'Applied';
  context: string;
  featured?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: IconKey;
  summary: string;
  skills: SkillItem[];
}

export interface CompetencyPillar {
  title: string;
  description: string;
  icon: IconKey;
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: 'GenAI & Backend' | 'Real-Time & Cloud' | 'DevOps & CI/CD';
  featured?: boolean;
  metrics: { label: string; value: string }[];
  description: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  achievements: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  details?: string;
}

export interface AchievementItem {
  title: string;
  metric: string;
  platform: string;
  description: string;
  url?: string;
}

export interface PortfolioConfig {
  profile: {
    name: string;
    initials: string;
    handle: string;
    role: string;
    location: string;
    timezone: string;
    availableForWork: boolean;
    availabilityText: string;
    headline: string;
    subheadline: string;
    about: string[];
    focusAreas: string[];
    longTermGoal: string;
    email: string;
    phone: string;
    socials: {
      github: SocialLink;
      linkedin: SocialLink;
      leetcode: SocialLink;
    };
    stats: StatItem[];
  };
  competencies: CompetencyPillar[];
  skillCategories: SkillCategory[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  achievements: AchievementItem[];
}

/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO CONFIGURATION
 * Populated from Pragnya Praveena Balla's resume.
 * Edit this single file to update any section of the portfolio.
 * ============================================================================
 */
export const portfolioConfig: PortfolioConfig = {
  profile: {
    name: 'Pragnya Praveena Balla',
    initials: 'PB',
    handle: '@Praggie29',
    role: 'Aspiring Software Development Engineer · Final-Year ECE Student',
    location: 'Andhra Pradesh, India',
    timezone: 'UTC+5:30',
    availableForWork: true,
    availabilityText: 'Open to SDE Internships & Full-Time Roles',
    headline: 'Building scalable backend systems, cloud architectures, and GenAI products.',
    subheadline:
      'Final-year ECE undergraduate & aspiring Software Development Engineer with strong DSA foundations — experienced in scaling Node.js APIs, caching internals, CRDT real-time sync, and containerized CI/CD.',
    about: [
      'Skilled in C++, Python, JavaScript, Node.js, and SQL with hands-on experience engineering low-latency backends — scaling a GenAI platform 20x (4,100+ req/s at 14ms p99) via O(1) LRU/TTL caching & Bloom Filters, deploying a Yjs CRDT editor on AWS ECS, and automating Docker CI pipelines in Azure DevOps.',
      'Driven to write clean, maintainable code and grow through thoughtful code reviews and teamwork — currently deepening expertise in System Design, Cloud, and Generative AI toward my long-term goal of becoming a Forward Deployed Engineer (FDE).',
    ],
    focusAreas: ['System Design', 'Cloud Architecture', 'Generative AI'],
    longTermGoal: 'Forward Deployed Engineer (FDE)',
    email: 'pragnyapraveena@gmail.com',
    phone: '+91-9154878086',
    socials: {
      github: {
        label: 'GitHub',
        url: 'https://github.com/Praggie29',
        handle: 'github.com/Praggie29',
      },
      linkedin: {
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/pragnya-praveena-balla',
        handle: 'linkedin.com/in/pragnya-praveena-balla',
      },
      leetcode: {
        label: 'LeetCode',
        url: 'https://leetcode.com/u/pragnya_Balla05/',
        handle: 'pragnya_Balla05',
      },
    },
    stats: [
      {
        label: 'DSA Problems Solved',
        value: '1000+',
        detail: 'LeetCode, GFG & CodeChef',
      },
      {
        label: 'LeetCode Rating',
        value: '1600+',
        detail: 'Competitive problem solving',
      },
      {
        label: 'API Throughput Scaled',
        value: '4,100+ req/s',
        detail: '20x lift · 14ms p99 latency',
      },
      {
        label: 'B.Tech CGPA',
        value: '8.26 / 10',
        detail: 'ECE (2023 – 2027)',
      },
    ],
  },

  competencies: [
    {
      title: 'Backend & API Scaling',
      description:
        'High-throughput Node.js/Express REST APIs, JWT auth, load testing with Autocannon, and tail-latency optimization.',
      icon: 'server',
      tags: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'Autocannon'],
    },
    {
      title: 'Databases & Caching',
      description:
        'Relational SQL and MongoDB modeling paired with O(1) LRU/TTL caching and Bloom Filters to eliminate redundant lookups.',
      icon: 'cpu',
      tags: ['MongoDB', 'SQL', 'LRU/TTL Cache', 'Bloom Filters'],
    },
    {
      title: 'Real-Time & Full-Stack',
      description:
        'Low-latency WebSocket & CRDT synchronization with Socket.IO, Yjs, React, Monaco Editor, and Gemini AI workflows.',
      icon: 'layers',
      tags: ['React.js', 'Socket.IO', 'Yjs (CRDT)', 'Tailwind CSS'],
    },
    {
      title: 'Cloud, Docker & CI/CD',
      description:
        'Containerized microservices on AWS ECS and multi-pipeline YAML build automation with path-based triggers in Azure DevOps.',
      icon: 'cloud',
      tags: ['Docker', 'AWS ECS', 'Azure DevOps', 'Linux', 'YAML'],
    },
  ],

  skillCategories: [
    {
      id: 'languages-cs',
      title: 'Languages & Core CS',
      icon: 'code',
      summary:
        'Strong algorithmic foundations across competitive programming and systems coursework.',
      skills: [
        {
          name: 'C++',
          tier: 'Core',
          context: 'Primary language for DSA, competitive programming (1000+ problems), and OOPs',
          featured: true,
        },
        {
          name: 'JavaScript',
          tier: 'Core',
          context: 'Full-stack web development across Node.js backends and React frontends',
          featured: true,
        },
        {
          name: 'Python',
          tier: 'Proficient',
          context: 'Scripting, algorithmic problem solving, and backend automation',
        },
        {
          name: 'SQL',
          tier: 'Proficient',
          context: 'Relational schema design, joins, indexing, and query optimization',
          featured: true,
        },
        {
          name: 'Data Structures & Algorithms',
          tier: 'Core',
          context: '1600+ LeetCode rating; trees, graphs, DP, greedy, and custom O(1) structures',
          featured: true,
        },
        {
          name: 'CS Fundamentals (OS, CN, DBMS, OOPs, System Design)',
          tier: 'Core',
          context: 'Concurrency, networking protocols, database internals, and scalable design basics',
        },
      ],
    },
    {
      id: 'web-backend',
      title: 'Web, Backend & Real-Time',
      icon: 'server',
      summary:
        'Building responsive interfaces, authenticated APIs, and conflict-free collaborative apps.',
      skills: [
        {
          name: 'Node.js & Express.js',
          tier: 'Core',
          context: 'Scalable REST APIs, middleware pipelines, and high-throughput request handling',
          featured: true,
        },
        {
          name: 'React.js & Tailwind CSS',
          tier: 'Proficient',
          context: 'Interactive GenAI dashboards, Monaco Editor UIs, and responsive HTML/CSS layouts',
          featured: true,
        },
        {
          name: 'WebSockets, Socket.IO & Yjs (CRDT)',
          tier: 'Applied',
          context: 'Conflict-free multi-user real-time document synchronization with low latency',
        },
        {
          name: 'REST APIs & JWT Authentication',
          tier: 'Core',
          context: 'Stateless auth flows, protected endpoints, and structured error handling',
        },
        {
          name: 'Gemini AI & Puppeteer',
          tier: 'Applied',
          context: 'Resume/JD parsing, structured GenAI prep roadmaps, and headless automation',
        },
      ],
    },
    {
      id: 'data-caching',
      title: 'Databases & Caching Internals',
      icon: 'cpu',
      summary:
        'Eliminating database bottlenecks with custom in-memory caching and probabilistic filters.',
      skills: [
        {
          name: 'MongoDB',
          tier: 'Core',
          context: 'Document data modeling, query optimization, and backend persistence',
          featured: true,
        },
        {
          name: 'O(1) LRU / TTL Caching',
          tier: 'Core',
          context: 'In-memory eviction and expiration layer absorbing traffic spikes to cut p99 to 14ms',
          featured: true,
        },
        {
          name: 'Bloom Filters',
          tier: 'Applied',
          context: 'Probabilistic pre-filtering to eliminate redundant MongoDB lookups',
        },
        {
          name: 'Autocannon Load Testing',
          tier: 'Applied',
          context: 'Benchmarking throughput (~200 to 4,100+ req/sec) and p99 latency under spike loads',
        },
      ],
    },
    {
      id: 'tools-cloud',
      title: 'Cloud, Containers & DevOps',
      icon: 'cloud',
      summary:
        'Deploying containerized microservices and automating builds across AWS and Azure DevOps.',
      skills: [
        {
          name: 'Docker',
          tier: 'Core',
          context: 'Containerizing multi-service architectures and automated registry image builds',
          featured: true,
        },
        {
          name: 'AWS (ECS)',
          tier: 'Applied',
          context: 'Deploying containerized microservices for real-time collaborative workloads',
          featured: true,
        },
        {
          name: 'Azure DevOps & Azure Repos',
          tier: 'Applied',
          context: 'YAML CI pipelines with path-based triggers and per-service container pushes',
        },
        {
          name: 'Git, GitHub & Linux',
          tier: 'Core',
          context: 'Version control, repo migrations, shell workflows, and CI/CD integration',
        },
      ],
    },
  ],

  projects: [
    {
      id: 'interview-prep-platform',
      title: 'AI-Powered Technical Interview & Preparation Platform',
      tagline:
        'Full-stack GenAI platform generating tailored interview questions & prep roadmaps, scaled 20x.',
      category: 'GenAI & Backend',
      featured: true,
      metrics: [
        { label: 'Throughput', value: '4,100+ req/s' },
        { label: 'Scale Gain', value: '20x (~200→4.1k)' },
        { label: 'p99 Latency', value: '14 ms' },
      ],
      description:
        'Built a full-stack GenAI platform that parses candidate resumes and job descriptions using Gemini AI to generate personalized interview questions and preparation roadmaps, engineered for high concurrency.',
      architecture:
        'React UI -> Express/Node.js API -> O(1) Bloom Filter + LRU/TTL Cache -> MongoDB & Gemini AI / Puppeteer.',
      highlights: [
        'Parsed resumes and job descriptions with Gemini AI to produce tailored interview questions and structured prep roadmaps.',
        'Load-tested with Autocannon and scaled API throughput 20x (~200 to 4,100+ req/sec), reducing p99 latency to 14ms.',
        'Implemented an O(1) LRU cache with TTL and a Bloom Filter to eliminate redundant MongoDB lookups and absorb request spikes.',
      ],
      stack: ['Node.js', 'Express.js', 'MongoDB', 'React', 'Gemini AI', 'Puppeteer', 'Autocannon'],
      // Add your exact live demo & repo URLs here when ready:
      repoUrl: 'https://github.com/Praggie29',
    },
    {
      id: 'collaborative-code-editor',
      title: 'Real-Time Collaborative Code Editor',
      tagline:
        'Low-latency, conflict-free multi-user code editor powered by Yjs CRDTs and deployed on AWS ECS.',
      category: 'Real-Time & Cloud',
      featured: true,
      metrics: [
        { label: 'Sync Engine', value: 'Yjs CRDT' },
        { label: 'Editor Core', value: 'Monaco' },
        { label: 'Deployment', value: 'AWS ECS' },
      ],
      description:
        'Built a multi-user collaborative coding environment enabling simultaneous edits across clients without merge conflicts, backed by WebSockets and containerized microservices.',
      architecture:
        'React + Monaco Editor <-> Socket.IO + Yjs (CRDT) Sync Service -> Dockerized Microservices on AWS ECS.',
      highlights: [
        'Engineered conflict-free, low-latency real-time synchronization using Socket.IO and Yjs (CRDT) inside Monaco Editor.',
        'Containerized services with Docker and deployed on AWS ECS following a microservices-based architecture.',
      ],
      stack: ['React.js', 'Express.js', 'Socket.IO', 'Yjs', 'Monaco Editor', 'Docker', 'AWS ECS', 'Tailwind CSS'],
      repoUrl: 'https://github.com/Praggie29',
    },
    {
      id: 'azure-devops-ci',
      title: 'Microservices CI Automation using Azure DevOps',
      tagline:
        'Path-triggered YAML CI pipelines automating per-microservice Docker builds and registry pushes.',
      category: 'DevOps & CI/CD',
      featured: true,
      metrics: [
        { label: 'CI Pipelines', value: '3 Independent' },
        { label: 'Trigger Mode', value: 'Path-based' },
        { label: 'Target', value: 'main branch' },
      ],
      description:
        'Migrated a multi-service application to Azure Repos and configured modular CI automation so each microservice builds, tags, and pushes Docker images independently.',
      architecture:
        'GitHub -> Azure Repos -> Path-Triggered YAML Pipelines (vote, result, worker) -> Docker Build/Tag -> Container Registry.',
      highlights: [
        'Repository Migration: Imported a multi-service codebase from GitHub to Azure Repos to manage source code and trigger automated builds.',
        '3 Independent CI Pipelines: Configured 3 YAML-based pipelines for the vote, result, and worker microservices using path-based triggers so only the modified service rebuilds on a commit.',
        'Automated Docker Builds: Pipeline stages build and tag Docker images per microservice and push them to a container registry on every push to main.',
      ],
      stack: ['Azure DevOps', 'Azure Repos', 'Docker', 'YAML', 'Git'],
      repoUrl: 'https://github.com/Praggie29',
    },
  ],

  // Add internships or work experience here anytime
  experience: [],

  education: [
    {
      degree: 'B.Tech in Electronics and Communication Engineering',
      institution: 'Aditya College of Engineering and Technology',
      period: '2023 – 2027',
      score: 'CGPA: 8.26 / 10.0',
      details:
        'Core focus on Data Structures & Algorithms, OOPs, Operating Systems, Computer Networks, DBMS, and System Design.',
    },
    {
      degree: 'Class XII — PCM',
      institution: 'Pragati College',
      period: '2021 – 2023',
      score: 'CGPA: 9.57 / 10.0',
    },
  ],

  achievements: [
    {
      title: '1600+ Rating on LeetCode',
      metric: '1600+ Rating',
      platform: 'LeetCode',
      description:
        'Consistent performance in timed algorithmic contests covering dynamic programming, graphs, trees, and greedy optimization.',
      url: 'https://leetcode.com/u/pragnya_Balla05/',
    },
    {
      title: '1000+ DSA Problems Solved',
      metric: '1000+ Solved',
      platform: 'LeetCode · GeeksForGeeks · CodeChef',
      description:
        'Built deep fluency across data structures, time/space complexity trade-offs, and clean C++/Python implementations.',
      url: 'https://leetcode.com/u/pragnya_Balla05/',
    },
  ],
};
