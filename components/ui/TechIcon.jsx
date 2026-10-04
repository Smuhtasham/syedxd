import {
  SiBun, SiClaude, SiEthereum, SiExpress, SiFramer, SiGit, SiGithub, SiGraphql, SiGreensock,
  SiJavascript, SiMongodb, SiNestjs, SiNextdotjs, SiNodedotjs, SiPayloadcms, SiPostgresql,
  SiPostman, SiPython, SiRadixui, SiReact, SiReacthookform, SiReactquery, SiRedux, SiShadcnui,
  SiSqlite, SiStrapi, SiTailwindcss, SiThreedotjs, SiTypescript, SiVercel, SiVite,
  SiWalletconnect, SiWeb3Dotjs, SiZod,
} from 'react-icons/si'
import {
  TbApi, TbAtom, TbBrandVscode, TbChartAreaLine, TbCloudUpload, TbCursorText, TbRoute,
  TbShieldLock, TbWebhook,
} from 'react-icons/tb'
import { VscAzure } from 'react-icons/vsc'

// label, icon and brand colour (used for hover glows)
export const TECH = {
  react: { label: 'React', icon: SiReact, color: '#61dafb' },
  nextjs: { label: 'Next.js', icon: SiNextdotjs, color: '#ffffff' },
  typescript: { label: 'TypeScript', icon: SiTypescript, color: '#3178c6' },
  javascript: { label: 'JavaScript', icon: SiJavascript, color: '#f7df1e' },
  tailwind: { label: 'Tailwind CSS', icon: SiTailwindcss, color: '#38bdf8' },
  redux: { label: 'Redux', icon: SiRedux, color: '#764abc' },
  reactquery: { label: 'TanStack Query', icon: SiReactquery, color: '#ff4154' },
  zustand: { label: 'Zustand', icon: TbAtom, color: '#e0a06e' },
  reacthookform: { label: 'React Hook Form', icon: SiReacthookform, color: '#ec5990' },
  framer: { label: 'Framer Motion', icon: SiFramer, color: '#bb4bff' },
  gsap: { label: 'GSAP', icon: SiGreensock, color: '#88ce02' },
  threejs: { label: 'Three.js', icon: SiThreedotjs, color: '#ffffff' },
  shadcn: { label: 'shadcn/ui', icon: SiShadcnui, color: '#ffffff' },
  radix: { label: 'Radix UI', icon: SiRadixui, color: '#ffffff' },
  recharts: { label: 'Recharts', icon: TbChartAreaLine, color: '#22b5bf' },

  nodejs: { label: 'Node.js', icon: SiNodedotjs, color: '#5fa04e' },
  express: { label: 'Express', icon: SiExpress, color: '#ffffff' },
  nestjs: { label: 'NestJS', icon: SiNestjs, color: '#e0234e' },
  nextapi: { label: 'Next.js API routes', icon: TbRoute, color: '#ffffff' },
  rest: { label: 'REST APIs', icon: TbApi, color: '#a78bfa' },
  graphql: { label: 'GraphQL', icon: SiGraphql, color: '#e10098' },
  strapi: { label: 'Strapi', icon: SiStrapi, color: '#8e75ff' },
  payload: { label: 'Payload CMS', icon: SiPayloadcms, color: '#ffffff' },
  auth: { label: 'Auth, JWT & RBAC', icon: TbShieldLock, color: '#5eead4' },
  zod: { label: 'Zod', icon: SiZod, color: '#3e67b1' },
  python: { label: 'Python', icon: SiPython, color: '#ffd43b' },

  mongodb: { label: 'MongoDB / Atlas', icon: SiMongodb, color: '#47a248' },
  postgresql: { label: 'PostgreSQL', icon: SiPostgresql, color: '#4169e1' },
  sqlite: { label: 'SQLite', icon: SiSqlite, color: '#44a8e0' },
  azureblob: { label: 'Azure Blob Storage', icon: TbCloudUpload, color: '#0089d6' },
  web3: { label: 'Web3.js', icon: SiWeb3Dotjs, color: '#f16822' },
  ethereum: { label: 'Ethereum', icon: SiEthereum, color: '#8c8cf7' },
  walletconnect: { label: 'WalletConnect', icon: SiWalletconnect, color: '#3b99fc' },

  git: { label: 'Git', icon: SiGit, color: '#f05032' },
  github: { label: 'GitHub', icon: SiGithub, color: '#ffffff' },
  vercel: { label: 'Vercel', icon: SiVercel, color: '#ffffff' },
  azure: { label: 'Azure App Service', icon: VscAzure, color: '#0089d6' },
  vite: { label: 'Vite', icon: SiVite, color: '#9135ff' },
  bun: { label: 'Bun', icon: SiBun, color: '#fbf0df' },
  postman: { label: 'Postman', icon: SiPostman, color: '#ff6c37' },
  n8n: { label: 'n8n', icon: TbWebhook, color: '#ea4b71' },
  vscode: { label: 'VS Code', icon: TbBrandVscode, color: '#0098ff' },
  cursor: { label: 'Cursor', icon: TbCursorText, color: '#ffffff' },
  claude: { label: 'Claude', icon: SiClaude, color: '#d97757' },
}
