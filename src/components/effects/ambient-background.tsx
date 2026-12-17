export function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Subtle grid pattern */}
      <div className="ambient-grid absolute inset-0" />

      {/* Primary animated glow */}
      <div className="ambient-glow absolute top-[5%] right-[5%] size-[500px] rounded-full bg-brand/15 blur-[120px] dark:bg-brand/10" />

      {/* Secondary animated glow */}
      <div className="ambient-glow-secondary absolute bottom-0 -left-32 size-[400px] rounded-full bg-blue-600/10 blur-[120px]" />
    </div>
  )
}
