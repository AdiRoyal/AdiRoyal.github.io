/**
 * =============================================================================
 * Single-Source Portfolio Data Configuration
 * =============================================================================
 * Edit ONLY this file to maintain the entire site — no need to touch component
 * code when updating your bio, links, skills, education, projects, or roles.
 *
 * HOW TO UPDATE:
 * - Add a skill: append a string to `skills.groups[i].items`.
 * - Add an education card: push an object to `education.items`.
 * - Add a project: push an object to `projects.items`. Leave `liveUrl` or
 *   `repoUrl` as '' to automatically hide that button.
 * - Add a certification/role: push an object to `certifications.items`.
 * - Enable live contact form delivery: paste your Formspree or Web3Forms URL
 *   into `contact.formEndpoint`.
 */

export const portfolio = {
  theme: {
    defaultMode: 'dark', // 'dark' | 'light'
    storageKey: 'adiroyal-theme',
    splashSessionKey: 'adiroyal_splash_seen',
    splashDurationMs: 1400,
  },

  meta: {
    fullName: 'Aditya Royal',
    signature: 'AdityaRoyal',
    brandDisplay: '< AdityaRoyal />',
    siteUrl: 'https://adiroyal.github.io',
    githubUsername: 'AdiRoyal',
    locationShort: 'Hyderabad, India',
    locationFull: 'Hyderabad, Telangana, India',
    email: 'royalwaditya@gmail.com',
  },

  seo: {
    title: 'Aditya Royal — Developer Portfolio',
    description:
      'B.Tech Computer Science & Engineering (Data Science) student at GITAM Deemed to be University, Hyderabad. Focused on Python, SQL, and building practical projects while exploring AI developer tools.',
  },

  // Top navigation links (order matches page section order).
  navLinks: [
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'projects', label: 'Projects' },
    { id: 'open-source', label: 'Open Source' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    greeting: "Hi all, I'm Aditya",
    waveEmoji: '👋',
    roles: [
      'CSE (Data Science) Undergrad',
      'Python & SQL Builder',
      'Data Science Learner',
    ],
    bio: 'B.Tech Computer Science & Engineering (Data Science) student at GITAM Deemed to be University, Hyderabad. Focused on Python, SQL, and building practical projects while exploring AI developer tools.',
    primaryCta: {
      label: 'CONTACT ME',
      href: '#contact',
    },
    secondaryCta: {
      label: 'VIEW PROJECTS',
      href: '#projects',
    },
    sceneLabels: {
      topBadge: 'Python',
      leftBadge: 'T-SQL',
      bottomBadge: 'GitHub',
      centerLabel: 'BUILD',
    },
  },

  // Social links — set url to '' to hide any item cleanly across the site.
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@AdiRoyal',
      url: 'https://github.com/AdiRoyal',
      icon: 'github',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'in/aditya-royal',
      url: 'https://www.linkedin.com/in/aditya-royal',
      icon: 'linkedin',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'royalwaditya@gmail.com',
      url: 'mailto:royalwaditya@gmail.com',
      icon: 'mail',
    },
  ],

  skills: {
    title: 'What I Do',
    subtitle: 'Building practical software fundamentals with Python, SQL, and modern developer tools.',
    // To add/remove a skill badge, simply edit the `items` array below.
    groups: [
      {
        id: 'core',
        title: 'Core Stack',
        description: 'Everyday languages, querying, data analysis, and version control tools.',
        items: [
          'Python',
          'SQL Server (T-SQL)',
          'Java',
          'C',
          'HTML5',
          'CSS3',
          'Microsoft Excel',
          'Git',
          'GitHub',
        ],
      },
      {
        id: 'exploring',
        title: 'Currently Exploring',
        description: 'AI-assisted development environments and prototyping workflows.',
        items: [
          'Google AI Studio',
          'Google Antigravity',
        ],
      },
    ],
    highlights: [
      'Write clean Python scripts, structured queries, and problem-solving exercises grounded in CS fundamentals.',
      'Work with SQL Server (T-SQL) schemas, joins, aggregations, and conditional Excel analytics.',
      'Ship practical web projects and maintain repositories transparently through Git and GitHub.',
    ],
    sceneCaption: 'Code · Query · Ship',
  },

  education: {
    title: 'Education',
    subtitle: 'Academic path in computer science, engineering, and data science.',
    // Add or remove degree cards by editing this array.
    items: [
      {
        id: 'gitam',
        institution: 'GITAM Deemed to be University, Hyderabad',
        degree: 'B.Tech in Computer Science & Engineering (Data Science)',
        status: 'Active Undergraduate',
        note: '',
        monogram: 'GU',
      },
      {
        id: 'mbu',
        institution: 'Mohan Babu University, Rangampeta',
        degree: 'Diploma in Computer Engineering',
        status: 'Completed Diploma',
        note: 'Formerly affiliated with Sree Vidyanikethan Engineering College',
        monogram: 'MBU',
      },
    ],
  },

  projects: {
    title: 'Featured Projects',
    subtitle: 'Selected builds showcasing workflow automation and full web portal deployment.',
    detailsButtonLabel: 'View Details',
    // Add a project by pushing an entry below. Leave liveUrl or repoUrl as '' to hide that button.
    items: [
      {
        id: 'payflow-ai',
        title: 'PayFlow AI',
        tagline: 'Automated Invoice-Chasing & Client Ledger Workflow',
        date: '2026',
        summary:
          'Built an automated invoice-chasing and client ledger workflow using n8n orchestration, Google Sheets, Gmail human-in-the-loop approval gates, and Hindsight persistent memory.',
        problem:
          'Manual follow-ups on overdue client invoices are easy to miss, inconsistent across spreadsheets, and risky to automate blindly without human review.',
        architectureHighlights: [
          'n8n workflow orchestration tracking overdue invoice statuses from Google Sheets',
          'Gmail human-in-the-loop approval gates before any payment reminder is dispatched',
          'Hindsight persistent memory used strictly within this project to remember prior client context',
          'Structured client ledger state updates after approvals and payment confirmations',
        ],
        stack: ['n8n', 'Google Sheets', 'Gmail HITL', 'Hindsight Memory'],
        liveUrl: 'https://payflowai-three.vercel.app',
        repoUrl: '', // Add GitHub repository URL here when public
      },
      {
        id: 'sarkari-portal',
        title: 'Sarkari-Portal',
        tagline: 'Web Portal Application',
        date: 'November 2025',
        summary:
          'Built and deployed a structured web portal in November 2025 designed for organized navigation and accessible public service discovery.',
        problem:
          'Finding structured government portal information across scattered links can be slow and confusing for everyday visitors on mobile or desktop.',
        architectureHighlights: [
          'Clean, organized portal layout for straightforward scheme and service browsing',
          'Responsive interface built to work reliably across mobile and desktop viewports',
          'Deployed live and maintained with public source code on GitHub',
        ],
        stack: ['Web Portal', 'HTML5', 'CSS3', 'GitHub'],
        liveUrl: 'https://sarkari-portal-gov.lovable.app',
        repoUrl: 'https://github.com/AdiRoyal/Sarkari-Portal',
      },
    ],
  },

  openSource: {
    title: 'Open Source Projects',
    subtitle: 'Public repositories loaded live from GitHub and cached for this session.',
    apiUrl: 'https://api.github.com/users/AdiRoyal/repos?sort=updated&per_page=6',
    cacheKey: 'adiroyal-github-repos-v1',
    cacheTtlMs: 1000 * 60 * 15, // 15 minutes
    profileUrl: 'https://github.com/AdiRoyal',
    moreReposUrl: 'https://github.com/AdiRoyal?tab=repositories',
    moreButtonLabel: 'MORE PROJECTS',
    emptyDescriptionFallback: 'Public repository maintained on GitHub.',
  },

  certifications: {
    title: 'Certifications & Roles',
    subtitle: 'Applied training programs, virtual experience, internships, and student leadership.',
    // Add or remove cards by editing this array.
    items: [
      {
        id: 'iit-roorkee',
        organization: 'Intellipaat × iHUB DivyaSampark, IIT Roorkee',
        title: 'Professional Certification Program in AI and Data Science',
        timeline: 'Ongoing — joined Nov 2026; T-SQL case studies',
        type: 'Certification Program',
        icon: 'graduation',
      },
      {
        id: 'deloitte-forage',
        organization: 'Deloitte Forage Virtual Experience',
        title: 'Excel Conditional Analytics',
        timeline: 'Completed Oct 2026',
        type: 'Virtual Experience',
        icon: 'award',
      },
      {
        id: 'alpha-innovation',
        organization: 'Alpha Innovation Pvt. Ltd.',
        title: 'Online Industrial Internship in Data Science (2 Months)',
        timeline: '2-Month Internship',
        type: 'Industrial Internship',
        icon: 'briefcase',
      },
      {
        id: 'ekalavya',
        organization: 'Ekalavya – The Symbol of Consistency',
        title: 'Core Team Member',
        timeline: 'Appointed Dec 2025',
        type: 'Leadership Role',
        icon: 'users',
      },
    ],
  },

  contact: {
    title: 'Reach Out to Me!',
    subtitle: 'Open to collaborations, internships, and data/software projects.',
    copyButtonLabel: 'Copy Email',
    copiedLabel: 'Copied!',
    /**
     * Optional Formspree (https://formspree.io/f/your-id) or
     * Web3Forms (https://api.web3forms.com/submit) endpoint URL.
     * Leave as '' to show a helpful demo confirmation toast.
     */
    formEndpoint: 'https://formspree.io/f/maejkdvn',
    formProviderHint: 'Formspree or Web3Forms',
    placeholders: {
      name: 'Your name',
      email: 'you@example.com',
      message: 'Tell me about the project, internship, or collaboration...',
    },
  },

  footer: {
    note: 'Made with ❤️ by Aditya Royal • Hyderabad, India',
    backToTopLabel: 'Back to top',
    backToTopEmoji: '👆',
  },
};
