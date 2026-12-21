import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa6'
import { SiGmail } from 'react-icons/si'

import { cn } from '@/lib/utils'

// Social profiles with brand-specific colors
const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/hwink09',
    Icon: FaGithub,
    className: 'border-foreground/15 bg-foreground/5 text-foreground hover:bg-foreground/15'
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/whoishwink/',
    Icon: FaFacebook,
    className: 'border-[#1877F2]/20 bg-[#1877F2]/10 text-[#1877F2] hover:bg-[#1877F2]/20'
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/hwink09/',
    Icon: FaLinkedin,
    className:
      'border-[#0A66C2]/20 bg-[#0A66C2]/10 text-[#0A66C2] hover:bg-[#0A66C2]/20 dark:text-[#60A5FA]'
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/whoishwink/',
    Icon: FaInstagram,
    className: 'border-[#E4405F]/20 bg-[#E4405F]/10 text-[#E4405F] hover:bg-[#E4405F]/20'
  },
  {
    name: 'Email',
    href: 'mailto:hwink.dev@gmail.com',
    Icon: SiGmail,
    className: 'border-[#EA4335]/20 bg-[#EA4335]/10 text-[#EA4335] hover:bg-[#EA4335]/20'
  }
] as const

export function SocialLinks({ showEmail = true }: { showEmail?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {socialLinks
        .filter(({ name }) => showEmail || name !== 'Email')
        .map(({ name, href, Icon, className }) => (
          <a
            key={name}
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
            aria-label={name}
            title={name}
            className={cn(
              'inline-flex size-11 items-center justify-center rounded-full border',
              'transition-all duration-300 hover:-translate-y-1 hover:scale-110',
              'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
              'motion-reduce:transform-none motion-reduce:transition-none',
              className
            )}
          >
            <Icon className="size-5" aria-hidden="true" />
          </a>
        ))}
    </div>
  )
}
