// Central website configuration
export const siteConfig = {
  name: 'Hwink',
  title: 'Hwink | Web Developer',
  email: 'hwink.dev@gmail.com',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',

  // Social profiles
  social: {
    github: 'https://github.com/hwink09',
    linkedin: 'https://www.linkedin.com/in/hwink09/',
    facebook: 'https://www.facebook.com/whoishwink/',
    instagram: 'https://www.instagram.com/whoishwink/'
  }
} as const
