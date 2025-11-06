function HistoryPanel({ history, onSelect, onClear, activeId }) {
  if (!history?.length) {
    return (
      <section className="rounded-3xl border border-dashed border-slate-300 bg-white/70 p-6 text-sm text-slate-500 shadow-inner dark:border-slate-700 dark:bg-slate-950/40 dark:text-slate-400">
        Previous analyses will appear here so you can revisit earlier trade ideas.
      </section>
    )
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-lg shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950/70">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">
          Saved Analyses
        </h3>
        <button
          type="button"
          onClick={onClear}
          className="text-xs font-semibold text-slate-400 transition hover:text-rose-500 dark:text-slate-500"
        >
          Clear
        </button>
      </div>

      <ul className="mt-4 space-y-3">
        {history.map((item) => {
          const isActive = item.id === activeId
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelect(item)}
                className={`w-full rounded-2xl border px-4 py-3 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                  isActive
                    ? 'border-sky-300 bg-sky-50/70 text-sky-700 shadow-sm dark:border-sky-500/50 dark:bg-sky-900/30 dark:text-sky-200'
                    : 'border-slate-200 bg-white/80 text-slate-600 hover:border-slate-300 hover:bg-white dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white dark:bg-slate-100 dark:text-slate-900">
                      {item.decision}
                    </span>
                    <p className="text-sm font-semibold">
                      {item.instrument} &middot; {item.timeframe}
                    </p>
                  </div>
                  <time className="text-xs text-slate-400">
                    {new Date(item.timestamp).toLocaleString(undefined, {
                      hour: '2-digit',
                      minute: '2-digit',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </time>
                </div>
                {item.strategy ? (
                  <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">{item.strategy}</p>
                ) : null}
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default HistoryPanel
