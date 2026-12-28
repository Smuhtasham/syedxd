// All portfolio content lives here. Edit this file to update the site.

const GITHUB = 'https://github.com/Smuhtasham'
const CAREER_START = new Date('2023-06-01')

// Call this on the server and pass the result down: reading the clock in a client component breaks hydration.
export const getYearsExperience = (now) =>
  Math.floor((now - CAREER_START) / (365.25 * 24 * 60 * 60 * 1000))

export const site = {
  name: 'Syed Muhammad Muhtasham',
  shortName: 'Syed Muhtasham',
  role: 'Full Stack Developer',
  location: 'Faisalabad, Pakistan',
  coords: [31.4504, 73.135],
  timeZone: 'Asia/Karachi',
  url: 'https://syedxd.vercel.app',
  email: 'muhtasham00@gmail.com',
  phone: '+92 336 7906785',
  phoneHref: 'tel:+923367906785',
  resume: '/resume.pdf',
  currently: { role: 'Full Stack Developer', company: 'Vigorant' },
  roles: ['Full stack developer', 'Next.js engineer', 'Headless CMS builder', 'API designer'],
  socials: [
    { label: 'GitHub', href: GITHUB },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/syed-muhtasham/' },
  ],
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]

export const about = {
  statement:
    'I started on the frontend and kept going down the stack. Today I design the interface, write the API behind it and model the data underneath, shipping web products end to end.',
  detail: [
    'At Vigorant I ship Next.js sites on headless CMS backends for healthcare practices in the US. Before that, at Coderacle, I built SaaS dashboards with role-based access and full-stack MERN apps.',
    'I care about the details that make software feel good: fast loads, solid SEO, clean APIs and motion with a purpose.',
  ],
  // A stat without a `value` shows the years of experience.
  stats: [
    { suffix: '+', label: 'Years building for the web' },
    { value: 20, suffix: '+', label: 'Production sites shipped' },
    { value: 2000, suffix: '+', label: 'Commits at Vigorant' },
  ],
  education: [
    {
      degree: 'BS Computer Science',
      school: 'Govt College University Faisalabad',
      period: '2019 – 2023',
      note: 'CGPA 3.58',
    },
    {
      degree: 'ICS, Intermediate in Computer Science',
      school: 'KIPS College, Faisalabad',
      period: '2017 – 2019',
      note: '80%',
    },
  ],
}

export const desk = {
  label: 'Workspace',
  title: 'Retro desk, modern stack',
  alt: '3D desk with a retro laptop, a desk lamp, a boombox, a gamepad and a potted plant',
  // Typed on the laptop. Lines starting with `>` are commands. Up to 13 lines of 40 characters fit.
  terminal: [
    '> whoami',
    'Syed Muhtasham, full stack developer',
    '',
    '> build /all',
    'client ......... ok',
    'server ......... ok',
    'data ........... ok',
    '',
    '> ship',
    'Shipped to production.',
    '',
  ],
}

// Tech keys map to labels, icons and brand colours in components/ui/TechIcon.jsx.
export const layers = [
  {
    key: 'client',
    name: 'Client',
    tagline: 'Interfaces that feel fast and alive.',
    description:
      'Responsive, accessible UIs in React and Next.js with SSR, SEO and state management that scales, plus motion and 3D where it earns its place.',
    accent: '#a78bfa',
    tech: [
      'react', 'nextjs', 'typescript', 'javascript', 'tailwind', 'redux', 'reactquery',
      'zustand', 'reacthookform', 'framer', 'gsap', 'threejs', 'shadcn', 'radix', 'recharts',
    ],
  },
  {
    key: 'server',
    name: 'Server',
    tagline: 'APIs, CMSs and business logic.',
    description:
      'REST and GraphQL APIs in Node.js, Express and NestJS, headless CMS backends in Strapi and Payload, and the auth, validation and integrations around them.',
    accent: '#8b5cf6',
    tech: [
      'nodejs', 'express', 'nestjs', 'nextapi', 'rest', 'graphql',
      'strapi', 'payload', 'auth', 'zod', 'python',
    ],
  },
  {
    key: 'data',
    name: 'Data',
    tagline: 'Models, queries and storage.',
    description:
      'Document models in MongoDB, relational schemas in PostgreSQL, media in Azure Blob Storage, and Web3 integrations that read and write Ethereum smart contracts.',
    accent: '#5eead4',
    tech: ['mongodb', 'postgresql', 'sqlite', 'azureblob', 'web3', 'ethereum', 'walletconnect'],
  },
  {
    key: 'workflow',
    name: 'Workflow',
    tagline: 'Shipping, automating, iterating.',
    description:
      'Git-based team workflows and code review, deployments to Vercel and Azure, n8n automations, and AI-assisted development.',
    accent: '#f0abfc',
    tech: [
      'git', 'github', 'vercel', 'azure', 'vite', 'bun', 'postman',
      'n8n', 'vscode', 'cursor', 'claude',
    ],
  },
]

export const marquee = [
  'React', 'Next.js', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB',
  'Strapi', 'Payload', 'GraphQL', 'TypeScript', 'Three.js',
]

// `start`/`end` are YYYY-MM and drive the duration label; `end: null` means current.
export const experience = [
  {
    role: 'Full Stack Developer',
    company: 'Vigorant',
    location: 'Remote',
    type: 'Full-time',
    start: '2025-05',
    end: null,
    summary:
      'Full-stack developer at a digital agency that builds and grows websites for healthcare practices. I own projects end to end: Next.js frontends, headless CMS backends, SEO and Azure deployments.',
    highlights: [
      'Shipped and maintain 20+ production websites for dental, orthodontic and medical practices, from first build through launch and ongoing client changes.',
      'Build headless CMS backends in Strapi and Payload CMS on PostgreSQL, with media in Azure Blob Storage, so practices can edit pages, blogs, offers and services themselves.',
      "Contribute to Vigorant's in-house site builder on Payload CMS, with form building, SEO, redirects, search and live preview.",
      'Own technical SEO across sites: sitemaps, redirects, metadata and Google indexing.',
      'Build lead-capture flows such as appointment requests and contact forms with validated inputs (Formik + Yup, React Hook Form + Zod).',
      'Deploy frontends and CMS backends to Azure App Service and keep 20+ codebases on shared conventions.',
    ],
    stats: [
      { value: '20+', label: 'Production sites' },
      { value: '2,000+', label: 'Commits' },
      { value: '2', label: 'Headless CMSs' },
    ],
    stack: ['nextjs', 'typescript', 'tailwind', 'strapi', 'payload', 'postgresql', 'graphql', 'azure', 'zod', 'framer'],
  },
  {
    role: 'MERN Stack Developer',
    company: 'Coderacle',
    location: 'Faisalabad · Hybrid',
    type: 'Full-time',
    start: '2024-06',
    end: '2025-05',
    summary:
      'Full-stack work on client products, owning features from MongoDB schemas and Express APIs up to React and Next.js interfaces.',
    highlights: [
      'Developed and optimised full-stack applications across the MERN stack.',
      'Implemented authentication, role-based access, API integrations and database interactions.',
      'Improved SEO and performance in Next.js apps with server-side rendering, metadata and image optimisation.',
      'Worked with UI/UX designers on implementation details and ran code reviews for the team.',
    ],
    stats: [
      { value: 'MERN', label: 'End to end' },
      { value: 'SSR', label: 'SEO + speed' },
    ],
    stack: ['react', 'nextjs', 'nodejs', 'express', 'mongodb', 'redux', 'tailwind', 'rest', 'auth'],
  },
  {
    role: 'Frontend Developer',
    company: 'Coderacle',
    location: 'Faisalabad',
    type: 'Full-time',
    start: '2023-06',
    end: '2024-03',
    summary:
      'Where it started: turning designs into fast, responsive interfaces for production web apps.',
    highlights: [
      'Built responsive, reusable UI components with Next.js, React and Tailwind CSS.',
      'Integrated REST APIs and managed client state with Redux.',
      'Added interface animations with Framer Motion.',
      'Ensured cross-browser compatibility and optimised rendering performance.',
    ],
    stats: [
      { value: 'UI', label: 'Component systems' },
      { value: 'API', label: 'Integrations' },
    ],
    stack: ['react', 'nextjs', 'javascript', 'tailwind', 'redux', 'framer'],
  },
]

// `art` picks the generated visual in components/ProjectArt.jsx.
// Add `live: 'https://...'` to show a live link.
export const projects = [
  {
    title: 'Veylora Digital',
    kind: 'Agency site + admin · Freelance',
    description:
      'Website and team admin panel for a Bristol web design and GEO agency. A Next.js 16 frontend calls an Express 5 + MongoDB API server-side with a shared key, so the browser never touches the database.',
    stack: ['Next.js 16', 'Express 5', 'MongoDB', 'TypeScript', 'Zod', 'Vercel'],
    art: 'site',
    accent: '#c4b5fd',
    github: null,
    live: 'https://www.veyloradigital.com',
  },
  {
    title: 'Anta Academy',
    kind: 'SaaS dashboard',
    description:
      'A multi-page SaaS dashboard with authentication and role-based access, data visualisation in Recharts and SSR + SEO tuning for fast loads.',
    stack: ['Next.js', 'MongoDB', 'Tailwind CSS', 'Recharts', 'Vercel'],
    art: 'dashboard',
    accent: '#a78bfa',
    github: GITHUB,
    live: null,
  },
  {
    title: 'Artifactx',
    kind: 'Decentralised NFT marketplace',
    description:
      'A full-stack NFT marketplace on Ethereum smart contracts. Wallet sign-in with MetaMask and WalletConnect, in-app minting and listing, and live on-chain data.',
    stack: ['Next.js', 'Web3.js', 'MongoDB', 'Tailwind CSS', 'MetaMask'],
    art: 'nft',
    accent: '#5eead4',
    github: GITHUB,
    live: null,
  },
  {
    title: 'Mental Health Assessment',
    kind: 'AI web app',
    description: 'An AI-assisted mental health assessment website built with Next.js.',
    stack: ['Next.js', 'AI', 'Tailwind CSS'],
    art: 'ai',
    accent: '#f9a8d4',
    github: GITHUB,
    live: null,
  },
  {
    title: 'Dynamx',
    kind: 'Web application',
    description: 'A full-stack web application built with Next.js on the MERN stack.',
    stack: ['Next.js', 'MERN'],
    art: 'orbit',
    accent: '#fcd34d',
    github: GITHUB,
    live: null,
  },
  {
    title: 'ALTAR',
    kind: 'Web application',
    description: 'A web application built with Next.js and MongoDB.',
    stack: ['Next.js', 'MongoDB'],
    art: 'type',
    accent: '#93c5fd',
    github: GITHUB,
    live: null,
  },
]
