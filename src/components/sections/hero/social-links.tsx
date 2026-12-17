import { FaGithub, FaLinkedin, FaFacebook, FaInstagram } from 'react-icons/fa6'
import { Mail } from 'lucide-react'

// Personal social profiles
const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/hwink09',
    Icon: FaGithub
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/hwink09/',
    Icon: FaLinkedin
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/whoishwink/',
    Icon: FaFacebook
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/whoishwink/',
    Icon: FaInstagram
  },
  {
    name: 'Email',
    href: 'mailto:hwink.dev@gmail.com',
    Icon: Mail
  }
]

export function SocialLinks() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
      {socialLinks.map(({ name, href, Icon }) => {
        const isExternal = href.startsWith('https://')

        return (
          <a
            key={name}
            href={href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-label={name}
            title={name}
            className="flex size-11 items-center justify-center rounded-full border border-border bg-background/50 text-muted-foreground backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-primary/5 hover:text-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <Icon className="size-5" aria-hidden="true" />
          </a>
        )
      })}
    </div>
  )
}
