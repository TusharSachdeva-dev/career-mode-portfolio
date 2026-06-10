import type { Profile } from '../types/portfolio';

export const profile: Profile = {
  firstName: 'Tushar',
  lastName: 'Sachdeva',
  tagline: 'Playing the beautiful game of code',
  bio: 'Versatile full stack developer with 3 years at the top flight — building loan risk, collateral management and Basel III regulatory platforms at HSBC. Strong first touch on React & TypeScript, lethal finishing with Node.js & Spring Boot. Reads the game with AI-assisted development.',

  card: {
    overall: 91,
    position: 'FS',
    shirtNumber: 7,
    initials: 'TS',
    surname: 'Sachdeva',
    // Drop your photo into /public (e.g. public/tushar.jpg) and set:
    // photoSrc: '/tushar.jpg',
    attributes: [
      { code: 'REA', value: 92 },
      { code: 'TYP', value: 88 },
      { code: 'NOD', value: 85 },
      { code: 'SPR', value: 84 },
      { code: 'MDB', value: 82 },
      { code: 'DEV', value: 80 },
    ],
    footnote: 'Full Stack · Two-Footed',
  },

  stats: [
    { target: 3, suffix: '+', label: 'Seasons Played', gold: true },
    { target: 30, suffix: '+', label: 'Defects Cleared Off The Line' },
    { target: 80, suffix: '%+', label: 'Test Coverage Held', gold: true },
    { target: 9, label: 'Regions Rolled Out' },
  ],

  seasons: [
    {
      period: 'Aug 2023 — Jun 2026',
      club: 'HSBC, Pune',
      role: 'Full Stack Developer · First Team',
      campaigns: [
        {
          name: 'GCDS',
          subtitle: '— Global Collateral Data Service (Basel III Compliance)',
          description:
            'Architected a full stack **Admin Configuration Management interface** — React + TypeScript frontend, Spring Boot REST APIs, MongoDB persistence — governing questionnaire rules across **4 collateral classifications**. Built the **CDS Auto Reassessment microservice** (Java, Quartz Scheduler) auto-reassessing stale collaterals across 9 regions — new regions onboard via YAML only, zero code changes. Drove the Indonesia & Malaysia rollout in under a month with **zero deployment failures**.',
        },
        {
          name: 'Rapid Proposals',
          subtitle: '— Collateral Management (CARM)',
          description:
            'Engineered the high-performance UI layer for the RP launch flow. Cut **40% of redundant re-renders** and improved responsiveness by **30%** through strategic memoization; accelerated feature delivery by **25%** with a reusable TypeScript component library.',
        },
        {
          name: 'ORC',
          subtitle: '— Omnia Risk Calculator (Loan Risk Assessment)',
          description:
            'Built domain-specific UI for a financial eligibility engine classifying firms as Worth / Monitor / Worry. Sustained **80%+ unit test coverage** (Jest, RTL), resolved **30+ production defects**, and leveraged AI tools to accelerate debugging and review cycles.',
        },
      ],
    },
    {
      period: 'Jan 2023 — May 2023',
      club: 'TechLive Solutions, Pune',
      role: 'Frontend Developer Intern · Youth Academy Loan',
      campaigns: [
        {
          name: 'Hotel Reservation Platform',
          subtitle: '— MERN Stack',
          description:
            'Shipped **6 production-grade UI modules**; improved booking conversion by **15%** and reduced erroneous submissions by **30%** via schema-validated forms and client-side error boundaries.',
        },
      ],
    },
  ],

  attributeGroups: [
    {
      title: 'Attack · Frontend',
      attributes: [
        { name: 'React.js', value: 92 },
        { name: 'TypeScript', value: 88 },
        { name: 'JavaScript ES6+', value: 90 },
        { name: 'Redux / RTK', value: 86 },
        { name: 'HTML5 / CSS3', value: 88 },
      ],
    },
    {
      title: 'Midfield · Backend',
      attributes: [
        { name: 'Node / Express', value: 85 },
        { name: 'Java Spring Boot', value: 84 },
        { name: 'REST / Microservices', value: 87 },
        { name: 'MongoDB', value: 82 },
        { name: 'MySQL', value: 78 },
      ],
    },
    {
      title: 'Defence · DevOps & Testing',
      attributes: [
        { name: 'Jest / RTL / TDD', value: 84 },
        { name: 'Docker / CI-CD', value: 78 },
        { name: 'Git / GitHub Actions', value: 86 },
        { name: 'AWS / Vercel / Render', value: 75 },
        { name: 'AI-Assisted Dev', value: 88 },
      ],
    },
  ],

  matches: [
    {
      competition: 'Side Project · Full Stack + AI',
      title: 'CodeReview AI',
      rating: 9.2,
      featured: true,
      description:
        'AI-powered code review platform with a VSCode-inspired UI. Multi-language support, real-time bug detection with severity classification, and performance suggestions served through a secured backend proxy.',
      stack: ['React', 'Node.js', 'Express', 'Groq LLM API', 'Vercel', 'Render'],
      link: 'https://github.com/TusharSachdeva-dev',
    },
    {
      competition: 'Side Project · Full Stack',
      title: 'Infinity Fantasy League',
      rating: 8.8,
      description:
        'A fantasy cricket SPA for local society tournaments — real-time leaderboards, JWT session management, and a squad selection engine. Cut initial bundle load by 35% via route-based code splitting and lazy loading.',
      stack: ['React', 'Node.js', 'MongoDB', 'JWT', 'Code Splitting'],
      link: 'https://github.com/TusharSachdeva-dev',
    },
    {
      competition: 'HSBC · Cup Final',
      title: 'Admin Config Manager',
      rating: 9.0,
      description:
        'Full stack governance interface for Basel III questionnaire rules — dynamic 11-field data grid, contextual modal workflows, audit-safe confirmations, and 5 REST API contracts across decoupled React and Spring Boot services.',
      stack: ['React', 'TypeScript', 'Spring Boot', 'MongoDB', 'REST'],
    },
    {
      competition: 'HSBC · League Campaign',
      title: 'Auto Reassessment Engine',
      rating: 8.9,
      description:
        'Config-driven scheduled microservice auto-reassessing stale collaterals across 9 regions. New regions onboard with YAML-only configuration — zero Java code changes, zero deployment failures at go-live.',
      stack: ['Java', 'Spring Boot', 'Quartz', 'MongoDB', 'YAML Config'],
    },
  ],

  trophies: [
    { icon: '🏆', value: '40%', name: 'Re-renders Eliminated', description: 'Strategic memoization across the RP launch flow' },
    { icon: '⚡', value: '30%', name: 'Responsiveness Gained', description: 'Redux architecture refactor, predictable data flow' },
    { icon: '🥇', value: '25%', name: 'Faster Delivery', description: 'Reusable TypeScript component library' },
    { icon: '🛡️', value: '0', name: 'Deployment Failures', description: 'Indonesia & Malaysia go-live, clean sheet kept' },
    { icon: '📦', value: '35%', name: 'Lighter Bundle', description: 'Route-based code splitting & lazy loading' },
    { icon: '📈', value: '15%', name: 'Conversion Lift', description: 'Booking flow modules at TechLive Solutions' },
  ],

  academy: {
    institute: 'Thapar Institute of Engineering & Technology',
    degree: 'B.E. Electronics & Computer Engineering · Patiala',
    period: '2019 — 2023',
    badgeLetter: 'T',
  },

  contact: {
    email: 'sachdevatushar54@gmail.com',
    phone: '+918146372009',
    phoneDisplay: '+91 81463 72009',
    linkedin: 'https://linkedin.com/in/tushar-sachdeva-79166021a',
    github: 'https://github.com/TusharSachdeva-dev',
    location: 'Pune, India',
    cvUrl: '/Tushar_Sachdeva_Full_Stack.pdf',
  },
};
