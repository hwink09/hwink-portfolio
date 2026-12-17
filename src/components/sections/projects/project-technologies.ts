import {
  SiExpress,
  SiJavascript,
  SiMongodb,
  SiMui,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiRedis,
  SiRedux,
  SiShadcnui,
  SiSocketdotio,
  SiTailwindcss,
  SiTypeorm,
  SiTypescript
} from 'react-icons/si'

// Shared technology definitions
export const technologies = {
  // Languages
  javascript: {
    name: 'JavaScript',
    Icon: SiJavascript,
    color: 'text-[#D4B900] dark:text-[#F7DF1E]'
  },
  typescript: {
    name: 'TypeScript',
    Icon: SiTypescript,
    color: 'text-[#3178C6]'
  },

  // Frontend
  react: {
    name: 'React',
    Icon: SiReact,
    color: 'text-[#087EA4] dark:text-[#61DAFB]'
  },
  nextjs: {
    name: 'Next.js',
    Icon: SiNextdotjs,
    color: 'text-foreground'
  },
  tailwindcss: {
    name: 'Tailwind CSS',
    Icon: SiTailwindcss,
    color: 'text-[#06B6D4]'
  },
  shadcn: {
    name: 'shadcn/ui',
    Icon: SiShadcnui,
    color: 'text-foreground'
  },
  mui: {
    name: 'Material UI',
    Icon: SiMui,
    color: 'text-[#007FFF]'
  },

  // State management
  redux: {
    name: 'Redux Toolkit',
    Icon: SiRedux,
    color: 'text-[#764ABC] dark:text-[#A78BFA]'
  },

  // Backend
  nodejs: {
    name: 'Node.js',
    Icon: SiNodedotjs,
    color: 'text-[#339933]'
  },
  express: {
    name: 'Express.js',
    Icon: SiExpress,
    color: 'text-foreground'
  },
  nestjs: {
    name: 'NestJS',
    Icon: SiNestjs,
    color: 'text-[#E0234E]'
  },

  // Database, ORM and caching
  mongodb: {
    name: 'MongoDB',
    Icon: SiMongodb,
    color: 'text-[#47A248]'
  },
  postgresql: {
    name: 'PostgreSQL',
    Icon: SiPostgresql,
    color: 'text-[#4169E1] dark:text-[#7C9CFF]'
  },
  typeorm: {
    name: 'TypeORM',
    Icon: SiTypeorm,
    color: 'text-[#FE0803] dark:text-[#FF6868]'
  },
  redis: {
    name: 'Redis',
    Icon: SiRedis,
    color: 'text-[#DC382D] dark:text-[#FF6868]'
  },

  // Real-time communication
  socketio: {
    name: 'Socket.IO',
    Icon: SiSocketdotio,
    color: 'text-foreground'
  }
} as const

export type Technology = keyof typeof technologies
