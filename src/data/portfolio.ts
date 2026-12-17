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
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: IconKey;
  summary: string;
  skills: SkillItem[];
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
    role: 'Final-Year ECE Undergraduate · Aspiring Software Development Engineer',
    location: 'Andhra Pradesh, India',
    timezone: 'UTC+5:30',
    availableForWork: true,
    availabilityText: 'Actively Seeking SDE Opportunities',
    headline: 'Pragnya Praveena Balla',
    subheadline:
      'Final-year ECE student with strong foundations in Data Structures & Algorithms, OOPs, OS, DBMS, and Computer Networks — proficient in C++, Python, JavaScript, Node.js, and SQL.',
    about: [
      'Final-year ECE student with strong foundations in Data Structures & Algorithms (1000+ problems, 1600+ LeetCode rating), OOPs, OS, DBMS, and Computer Networks — proficient in C++, Python, JavaScript, Node.js, and SQL.',
      'Eager to write clean, efficient code and grow through code reviews and teamwork, while deepening my focus in System Design, Cloud Architecture, and Generative AI toward a Forward Deployed Engineer (FDE) path.',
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

  skillCategories: [
    {
      id: 'languages',
      title: 'Programming Languages',
      icon: 'code',
      summary: 'Core languages for algorithmic problem solving, backend APIs, and data querying.',
      skills: [
        { name: 'C++' },
        { name: 'Python' },
        { name: 'JavaScript' },
        { name: 'SQL' },
      ],
    },
    {
      id: 'core-cs',
      title: 'Core CS Fundamentals',
      icon: 'shield',
      summary: 'Foundational computer science concepts for clean architecture and interviews.',
      skills: [
        { name: 'Data Structures & Algorithms' },
        { name: 'OOPs' },
        { name: 'Operating Systems' },
        { name: 'Computer Networks' },
        { name: 'DBMS' },
        { name: 'System Design (Basics)' },
      ],
    },
    {
      id: 'web-backend',
      title: 'Web, Backend & Real-Time',
      icon: 'server',
      summary: 'Full-stack web development, authenticated APIs, and low-latency real-time sync.',
      skills: [
        { name: 'Node.js' },
        { name: 'Express.js' },
        { name: 'React.js' },
        { name: 'REST APIs' },
        { name: 'JWT Authentication' },
        { name: 'WebSockets' },
        { name: 'Socket.IO' },
        { name: 'Yjs (CRDT)' },
        { name: 'Monaco Editor' },
        { name: 'HTML' },
        { name: 'CSS' },
        { name: 'Tailwind CSS' },
      ],
    },
    {
      id: 'databases-caching',
      title: 'Databases & Caching',
      icon: 'cpu',
      summary: 'Data persistence paired with in-memory caching and probabilistic filtering.',
      skills: [
        { name: 'MongoDB' },
        { name: 'SQL' },
        { name: 'LRU / TTL Caching' },
        { name: 'Bloom Filters' },
      ],
    },
    {
      id: 'tools-cloud',
      title: 'Tools, Cloud & DevOps',
      icon: 'cloud',
      summary: 'Containerization, cloud deployment, source control, and automated CI pipelines.',
      skills: [
        { name: 'Git' },
        { name: 'GitHub' },
        { name: 'Postman' },
        { name: 'Linux' },
        { name: 'Docker' },
        { name: 'AWS (ECS)' },
        { name: 'Azure DevOps' },
        { name: 'Azure Repos' },
        { name: 'YAML Pipelines' },
      ],
    },
    {
      id: 'ai-tooling',
      title: 'AI & Performance Tooling',
      icon: 'sparkles',
      summary: 'GenAI workflow integration, headless browser parsing, and API load benchmarking.',
      skills: [
        { name: 'Gemini AI' },
        { name: 'Puppeteer' },
        { name: 'Autocannon' },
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
