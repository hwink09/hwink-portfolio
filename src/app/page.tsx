import { ThemeToggle } from '@/components/theme-toggle'

export default function Home() {
  return (
    <main className="relative flex flex-1 items-center justify-center">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <h1 className="text-3xl font-bold">Hwink Portfolio</h1>
    </main>
  )
}
