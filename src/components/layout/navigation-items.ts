// Shared navigation links for desktop and mobile
export const navigationItems = [
  { key: 'home', href: '#home' },
  { key: 'about', href: '#about' },
  { key: 'skills', href: '#skills' },
  { key: 'projects', href: '#projects' },
  { key: 'contact', href: '#contact' }
] as const

export type NavigationKey = (typeof navigationItems)[number]['key']
