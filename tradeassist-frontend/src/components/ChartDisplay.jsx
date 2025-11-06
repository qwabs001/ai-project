function ChartDisplay({ tradePlan }) {
  if (!tradePlan) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 bg-white/50 p-6 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/30 dark:text-slate-400">
        Provide entry, stop, and target levels to render a visual risk map.
      </div>
    )
  }

  const levels = [
    {
      key: 'stop_loss',
      label: 'Stop Loss',
      value: tradePlan.stop_loss,
      color: 'bg-red-500',
      textColor: 'text-red-500',
    },
    {
      key: 'entry',
      label: 'Entry',
      value: tradePlan.entry,
      color: 'bg-blue-500',
      textColor: 'text-blue-500',
    },
    {
      key: 'take_profit',
      label: 'Take Profit',
      value: tradePlan.take_profit,
      color: 'bg-emerald-500',
      textColor: 'text-emerald-500',
    },
  ].filter((level) => typeof level.value === 'number')

  if (!levels.length) {
    return null
  }

  const values = levels.map((item) => item.value)
  const minValue = Math.min(...values)
  const maxValue = Math.max(...values)
  const priceRange = maxValue - minValue || 1

  const normalise = (value) => ((value - minValue) / priceRange) * 100

  return (
    <div className="space-y-4">
      <div className="relative h-64 overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-100 via-white to-slate-200 shadow-inner dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900">
        <div className="absolute inset-6 rounded-2xl bg-white/60 shadow-inner dark:bg-slate-950/60" />
        {levels.map((level) => (
          <div
            key={level.key}
            className="absolute left-10 right-10 flex items-center gap-3"
            style={{ bottom: `${normalise(level.value)}%` }}
          >
            <div className={`h-0.5 flex-1 rounded-full ${level.color}`} />
            <div className="flex min-w-[8rem] flex-col rounded-xl border border-slate-200 bg-white/90 p-3 text-xs font-semibold text-slate-600 shadow-md dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200">
              <span className={`text-xs uppercase tracking-wide ${level.textColor}`}>{level.label}</span>
              <span className="text-base font-semibold text-slate-900 dark:text-white">
                {Number(level.value).toFixed(4)}
              </span>
            </div>
          </div>
        ))}
        <div className="absolute inset-y-6 left-8 w-px bg-gradient-to-b from-transparent via-slate-300 to-transparent dark:via-slate-700" />
        <div className="absolute bottom-6 left-8 text-xs font-medium uppercase tracking-[0.35em] text-slate-400 dark:text-slate-600">
          Price
        </div>
      </div>

      {typeof tradePlan.risk_percent_of_account === 'number' ? (
        <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300">
          Risking <span className="font-semibold text-slate-900 dark:text-white">{tradePlan.risk_percent_of_account}%</span> of
          account equity on this setup.
        </div>
      ) : null}
    </div>
  )
}

export default ChartDisplay
