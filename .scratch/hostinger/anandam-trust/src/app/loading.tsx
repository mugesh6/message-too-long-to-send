export default function Loading() {
  return (
    <div className="shell py-16" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading page</span>
      <div className="h-3 w-40 animate-pulse rounded-full bg-line" />
      <div className="mt-6 h-12 w-3/4 max-w-2xl animate-pulse rounded-xl bg-line" />
      <div className="mt-4 h-5 w-1/2 max-w-xl animate-pulse rounded-lg bg-line/70" />
      <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-3">
          {[100, 95, 88, 92, 70].map((w, i) => (
            <div key={i} className="h-4 animate-pulse rounded bg-line/60" style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="h-64 animate-pulse rounded-[16px] bg-line/60" />
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-40 animate-pulse rounded-[16px] bg-line/50" />
        ))}
      </div>
    </div>
  );
}
