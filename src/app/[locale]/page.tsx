import { getTranslations } from 'next-intl/server'

import { LanguageToggle } from '@/components/language-toggle'
import { ThemeToggle } from '@/components/theme-toggle'

export default async function Home() {
  const t = await getTranslations('Home')

  return (
    <main className="relative flex flex-1 flex-col items-center justify-center gap-3">
      <div className="absolute top-4 right-4 flex items-center gap-4">
        <LanguageToggle />
        <ThemeToggle />
      </div>

      <h1 className="text-3xl font-bold">{t('title')}</h1>
      <p className="text-muted-foreground">{t('description')}</p>
    </main>
  )
}
