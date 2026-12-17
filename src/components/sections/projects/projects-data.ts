import type { Technology } from './project-technologies'

type ProjectRepository = {
  label: string
  url: string
}

export type Project = {
  id: 'ecommerce' | 'trello' | 'hwinkwire'
  name: string
  status: 'inDevelopment' | 'completed'
  featured: boolean
  image: string
  technologies: Technology[]
  repositories: ProjectRepository[]
  demo: string | null
}

// Projects are displayed in declaration order
export const projects: Project[] = [
  // Featured project — currently in development
  {
    id: 'ecommerce',
    name: 'Hwink Ecommerce',
    status: 'inDevelopment',
    featured: true,
    image: '/images/projects/ecommerce/ecommerce-cover.webp',
    technologies: [
      'typescript',
      'nextjs',
      'tailwindcss',
      'shadcn',
      'nestjs',
      'postgresql',
      'typeorm'
    ],
    repositories: [],
    demo: null
  },

  // Completed projects
  {
    id: 'trello',
    name: 'Hwink Trello',
    status: 'completed',
    featured: false,
    image: '/images/projects/trello/trello-cover.webp',
    technologies: [
      'javascript',
      'react',
      'mui',
      'redux',
      'nodejs',
      'express',
      'mongodb',
      'socketio'
    ],
    repositories: [
      {
        label: 'Source FE',
        url: 'https://github.com/hwink09/trello-client'
      },
      {
        label: 'Source BE',
        url: 'https://github.com/hwink09/trello-server'
      }
    ],
    demo: 'https://hwink-trello-web-six.vercel.app/'
  },
  {
    id: 'hwinkwire',
    name: 'Hwink Wire',
    status: 'completed',
    featured: false,
    image: '/images/projects/hwinkwire/hwinkwire-cover.webp',
    technologies: [
      'typescript',
      'react',
      'tailwindcss',
      'shadcn',
      'nodejs',
      'express',
      'mongodb',
      'socketio'
    ],
    repositories: [
      {
        label: 'GitHub',
        url: 'https://github.com/hwink09/hwinkwire'
      }
    ],
    demo: 'https://hwinkwire.vercel.app/'
  }
]
