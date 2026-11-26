// lib/data.ts — Portfolio content for Aum Patel (Digital Marketing, Growth & Analytics Focus)

export const personalInfo = {
  name: 'Aum Patel',
  role: 'Digital Marketer & Growth Strategist',
  tagline: 'Bridging Data Analytics, Technical SEO & High-ROI Performance Marketing',
  location: 'Vadodara, Gujarat, India',
  email: 'aumpatel1411@gmail.com',
  phone: '+91 8160981501',
  linkedin: 'https://www.linkedin.com/in/aum-patel-573269393/',
  github: 'https://github.com/aum-patel14',
  availableFor: [
    'Digital Marketing Specialist',
    'Performance Marketing Strategist',
    'Growth & CRO Analyst',
    'Technical SEO & Marketing Analytics',
  ],
}

export const heroStats = [
  { value: '15+', label: 'Months QA & Data Audits' },
  { value: '98%', label: 'Predictive Model Accuracy' },
  { value: '100%', label: 'Data-Driven Strategy' },
  { value: '12+', label: 'Marketing & Tech Tools' },
]

export const typewriterRoles = [
  'Digital Marketer',
  'Performance Marketing Specialist',
  'Growth & CRO Strategist',
  'Technical SEO Analyst',
  'Marketing Analytics Specialist',
  'Data-Driven Campaign Architect',
]

export interface Skill {
  name: string
  icon: string
  percent: number
  category: 'performance' | 'analytics' | 'seo_cro' | 'martech'
  color: string
}

export const skills: Skill[] = [
  { name: 'Meta & Google Ads', icon: 'target', percent: 92, category: 'performance', color: '#FFAF37' },
  { name: 'Performance Marketing', icon: 'trending-up', percent: 90, category: 'performance', color: '#FF9E1B' },
  { name: 'Google Analytics 4 (GA4)', icon: 'bar-chart', percent: 93, category: 'analytics', color: '#f59e0b' },
  { name: 'Customer Behavior Modeling', icon: 'cpu', percent: 88, category: 'analytics', color: '#eab308' },
  { name: 'Technical & On-Page SEO', icon: 'globe', percent: 91, category: 'seo_cro', color: '#d97706' },
  { name: 'Conversion Rate Optimization (CRO)', icon: 'activity', percent: 94, category: 'seo_cro', color: '#FFAF37' },
  { name: 'A/B Testing & Funnel QA', icon: 'check-circle', percent: 95, category: 'seo_cro', color: '#FF9E1B' },
  { name: 'Python & SQL for Marketing', icon: 'terminal', percent: 85, category: 'analytics', color: '#fbbf24' },
  { name: 'Ad Creatives & Landing Pages', icon: 'paint-brush', percent: 89, category: 'martech', color: '#f59e0b' },
]

export const skillCategories = [
  { key: 'all', label: 'All Disciplines' },
  { key: 'performance', label: 'Paid Media & Ads' },
  { key: 'analytics', label: 'Analytics & Data' },
  { key: 'seo_cro', label: 'SEO & CRO' },
  { key: 'martech', label: 'MarTech & Design' },
]

export interface Project {
  id: number
  title: string
  description: string
  problem: string
  insights: string
  metric: string
  techStack: string[]
  category: string
  icon: string
  accent: string
  githubUrl: string
  demoUrl: string
  featured: boolean
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Customer Purchase Behaviour & Predictive Retargeting',
    description: 'A machine learning-driven marketing intelligence system modeling retail customer transaction data to forecast purchase propensity and segment audiences for high-ROI ad campaigns.',
    problem: 'Paid ad campaigns waste up to 40% of marketing budgets on cold, low-intent audiences without predictive segmentation.',
    insights: 'Developed and evaluated Decision Tree, Random Forest and Logistic Regression models on retail customer data, achieving 98% cross-validation accuracy to isolate high-converting buyer cohorts.',
    metric: '98% Model Accuracy · Predictive Retargeting',
    techStack: ['Python', 'Scikit-learn', 'Predictive Modeling', 'Customer Segmentation', 'Retail Analytics'],
    category: 'analytics',
    icon: 'trending-up',
    accent: 'amber',
    githubUrl: 'https://github.com/aum-patel14',
    demoUrl: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'High-Conversion Digital Platform & Engagement Loops (ChessMaster Pro)',
    description: 'An interactive digital experience engineered with zero-friction user journeys, instant responsiveness, and high-retention mechanics to maximize session depth.',
    problem: 'Digital campaigns suffer high bounce rates and funnel abandonment when landing flows are sluggish and lack immediate interactive feedback.',
    insights: 'Engineered sub-second client-side interaction using Web Workers and responsive UI architectures, maintaining 120 FPS fluid interaction and zero drop-off during user onboarding.',
    metric: '120 FPS Performance · 0% Funnel Drop-off',
    techStack: ['React 19', 'CRO Optimization', 'Engagement Loops', 'User Flow Testing', 'Framer Motion'],
    category: 'growth',
    icon: 'gamepad',
    accent: 'gold',
    githubUrl: 'https://github.com/aum-patel14/chess-master-app',
    demoUrl: 'https://chess-master-app-main.vercel.app/#/',
    featured: true,
  },
  {
    id: 3,
    title: 'Technical SEO & High-Velocity Landing Infrastructure (Code Box)',
    description: 'A lightning-fast, multi-language sandbox environment architected for 100/100 Core Web Vitals, rich metadata crawling, and high organic search visibility.',
    problem: 'Paid search and organic marketing funnels fail when page load latency exceeds 2.5 seconds, triggering search ranking penalties and lost conversions.',
    insights: 'Built containerized sandboxed execution with sub-100ms first contentful paint (FCP), schema markup for search engines, and optimized lead capture interfaces.',
    metric: '100/100 Core Web Vitals · Sub-100ms FCP',
    techStack: ['Technical SEO', 'Schema Markup', 'Core Web Vitals', 'Node.js', 'Conversion Architecture'],
    category: 'growth',
    icon: 'code',
    accent: 'amber',
    githubUrl: 'https://github.com/aum-patel14',
    demoUrl: '#',
    featured: true,
  },
]

export const projectFilters = [
  { key: 'all', label: 'All Projects' },
  { key: 'analytics', label: 'Marketing Analytics' },
  { key: 'growth', label: 'Growth & CRO' },
]

export interface TimelineItem {
  year: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  type: 'experience' | 'education' | 'project' | 'future'
  side: 'left' | 'right'
}

export const timeline: TimelineItem[] = [
  {
    year: '2021 – 2024',
    title: 'Diploma in Computer Engineering',
    subtitle: 'Parul University, Vadodara | CGPI: 8.03',
    description: 'Built foundational expertise in computational logic, database architecture (SQL/MySQL), data structures, and web technologies that power technical marketing analytics today.',
    tags: ['Relational Databases', 'SQL', 'Algorithms', 'Software Lifecycle'],
    type: 'education',
    side: 'left',
  },
  {
    year: 'Mar 2024 – Jun 2025',
    title: 'QA Tester & Software Support Engineer (Internship)',
    subtitle: 'Apollo Tyres Ltd., Vadodara',
    description: 'Conducted rigorous manual, functional, and regression quality assurance on business-critical software applications. Audited user journey defects, monitored post-deployment performance, and ensured zero-defect customer experience across enterprise systems.',
    tags: ['Funnel QA', 'Defect Tracking', 'Usability Audits', 'Performance Monitoring', 'Level-1 Support'],
    type: 'experience',
    side: 'right',
  },
  {
    year: 'Aug 2024 – Present (Exp. 2027)',
    title: 'B.Tech in Computer Science & Engineering',
    subtitle: 'Parul University, Vadodara',
    description: 'Advancing knowledge in predictive algorithms, user behavioral analytics, human-computer interaction, and technical growth infrastructure.',
    tags: ['Predictive Analytics', 'Consumer Behavior', 'MarTech Systems', 'Data Science'],
    type: 'education',
    side: 'left',
  },
  {
    year: '2024 – Present',
    title: 'Data-Driven Digital Marketing & Growth Strategy',
    subtitle: 'Campaigns, Analytics & Conversion Optimization',
    description: 'Synthesizing 15 months of enterprise QA testing and computer science fundamentals to plan and run high-ROI digital marketing campaigns, technical SEO audits, and conversion funnel optimization.',
    tags: ['Meta Ads', 'Google Ads', 'GA4 Analytics', 'Technical SEO', 'CRO Optimization'],
    type: 'project',
    side: 'right',
  },
]

export const aboutHighlights = [
  {
    icon: 'target',
    label: 'Predictive & Data-Backed Campaigns',
    description: 'Harnessing machine learning models (random forests, regression) and customer segmentation to eliminate ad waste and maximize return on ad spend (ROAS).',
  },
  {
    icon: 'check-circle',
    label: 'Enterprise QA Rigor & Funnel Audits',
    description: 'Leveraging 15 months of professional QA testing at Apollo Tyres to diagnose conversion leaks, audit checkout flows, and optimize conversion rate (CRO).',
  },
  {
    icon: 'globe',
    label: 'Technical SEO & Core Web Vitals',
    description: 'Combining web engineering with search optimization—ensuring fast loading speeds, structured schema markup, and robust crawlability for top rankings.',
  },
  {
    icon: 'trending-up',
    label: 'Modern MarTech & Creative Precision',
    description: 'Mastering modern ad managers, Google Analytics 4, pixel tracking, and high-impact visual presentation inspired by editorial design systems.',
  },
]
