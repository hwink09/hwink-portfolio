import {
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiShadcnui,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiMongodb,
  SiPostgresql,
  SiTypeorm,
  SiSocketdotio,
  SiGit,
  SiDocker
} from 'react-icons/si'

export const skills = [
  // Languages
  { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
  { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6' },
  { name: 'HTML5', Icon: SiHtml5, color: '#E34F26' },
  { name: 'CSS', Icon: SiCss, color: '#663399' },

  // Frontend
  { name: 'React', Icon: SiReact, color: '#61DAFB' },
  { name: 'Next.js', Icon: SiNextdotjs, color: 'currentColor' },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'shadcn/ui', Icon: SiShadcnui, color: 'currentColor' },

  // State management
  { name: 'Redux Toolkit', Icon: SiRedux, color: '#764ABC' },

  // Backend
  { name: 'Node.js', Icon: SiNodedotjs, color: '#339933' },
  { name: 'Express.js', Icon: SiExpress, color: 'currentColor' },
  { name: 'NestJS', Icon: SiNestjs, color: '#E0234E' },

  // Database and ORM
  { name: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
  { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1' },
  { name: 'TypeORM', Icon: SiTypeorm, color: '#FE0803' },

  // Real-time communication
  { name: 'Socket.IO', Icon: SiSocketdotio, color: 'currentColor' },

  // Development tools
  { name: 'Git', Icon: SiGit, color: '#F05032' },
  { name: 'Docker', Icon: SiDocker, color: '#2496ED' }
] as const
