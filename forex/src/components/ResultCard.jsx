import clsx from 'clsx'

function ResultCard({ decision, confidence, isLoading }) {
  const normalizedConfidence = Math.min(Math.max(Number(confidence ?? 0), 0), 100)
  const verdict = (decision ?? 'NO TRADE').toUpperCase()

  const tone = {
    BUY: {
      badge: 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/40',
      bar: 'from-emerald-400 via-emerald-300 to-primary',
      glow: 'shadow-[0_0_25px_rgba(16,185,129,0.35)]',
    },
    SELL: {
      badge: 'bg-rose-500/15 text-rose-300 border border-rose-400/40',
      bar: 'from-rose-500 via-rose-400 to-rose-300',
      glow: 'shadow-[0_0_25px_rgba(244,63,94,0.35)]',
    },
    'NO TRADE': {
      badge: 'bg-slate-500/15 text-slate-200 border border-slate-400/30',
      bar: 'from-slate-500 via-slate-400 to-slate-300',
      glow: 'shadow-[0_0_25px_rgba(148,163,184,0.25)]',
    },
  }

  const palette = tone[verdict] ?? tone['NO TRADE']

  return (
    <div
      className={clsx(
        'glass-panel relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 shadow-card',
        palette.glow,
      )}
    >
      <div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500">Decision</p>
            {isLoading ? (
              <div className="mt-5 space-y-4">
                <div className="shimmer h-6 w-32 rounded-full" />
                <div className="shimmer h-3 w-24 rounded-full" />
              </div>
            ) : (
              <h2 className="mt-4 text-4xl font-semibold text-white">{verdict}</h2>
            )}
          </div>
          <span className={clsx('rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em]', palette.badge)}>
            {verdict}
          </span>
        </div>
      </div>

      <div className="mt-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500">
          Confidence
        </p>
        <div className="mt-3 rounded-full bg-white/10 p-1">
          <div
            className={clsx('h-3 rounded-full bg-gradient-to-r transition-all duration-500 ease-out', palette.bar)}
            style={{ width: `${normalizedConfidence}%` }}
          />
        </div>
        <p className="mt-2 text-sm font-medium text-white/80">
          {isLoading ? '—' : `${normalizedConfidence.toFixed(0)}% certainty`}
        </p>
      </div>
    </div>
  )
}

export default ResultCard
