// Lucian UX/UI Prompt #237 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#237
import styles from './hero-role.module.css'

export function HeroRole({ children }: { children: string }) {
  return (
    <p className="font-heading text-3xl font-semibold sm:text-4xl lg:text-5xl">
      <span className={styles.mask}>
        <span className={styles.line}>
          <span className="bg-linear-to-r from-primary to-brand bg-clip-text text-transparent dark:to-sky-300">
            {children}
          </span>
        </span>
        <svg aria-hidden="true" className={styles.underline} viewBox="0 0 210 22">
          <path d="M3 14c30-8 62-9 96-5s70 6 108-4" />
        </svg>
      </span>
    </p>
  )
}
