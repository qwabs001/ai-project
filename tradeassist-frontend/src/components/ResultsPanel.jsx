import ChartDisplay from './ChartDisplay'

const decisionStyles = {
  BUY: {
    bg: 'bg-emerald-100 dark:bg-emerald-900/40',
    text: 'text-emerald-700 dark:text-emerald-300',
    ring: 'ring-emerald-400/50',
  },
  SELL: {
    bg: 'bg-rose-100 dark:bg-rose-900/40',
    text: 'text-rose-700 dark:text-rose-300',
    ring: 'ring-rose-400/50',
  },
  'NO-TRADE': {
    bg: 'bg-slate-100 dark:bg-slate-800/60',
    text: 'text-slate-700 dark:text-slate-200',
    ring: 'ring-slate-400/50',
  },
}

function ResultsPanel({ analysis }) {
  if (!analysis) {
    return (
      <section className="rounded-3xl border border-dashed border-slate-300 bg-white/70 p-10 text-center text-sm text-slate-500 shadow-inner dark:border-slate-700 dark:bg-slate-950/40 dark:text-slate-400">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400 shadow-inner dark:bg-slate-800">
          <span className="text-xl">📈</span>
        </div>
        <h3 className="mt-4 text-lg font-semibold text-slate-700 dark:text-slate-200">Awaiting Analysis</h3>
        <p className="mt-2 max-w-md mx-auto text-sm text-slate-500 dark:text-slate-400">
          Configure a setup on the left to receive AI-driven trade insights, risk mapping, and actionable commentary.
        </p>
      </section>
    )
  }

  const decisionKey = (analysis.decision || 'NO-TRADE').toUpperCase()
  const decisionPalette = decisionStyles[decisionKey] || decisionStyles['NO-TRADE']

  return (
    <section className="space-y-6">
      <div
        className={`rounded-3xl border border-slate-200 ${decisionPalette.bg} p-6 shadow-lg shadow-slate-900/10 ring-4 ${decisionPalette.ring} dark:border-slate-800`}
      >
        <span className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">
          AI DECISION
        </span>
        <div className="mt-2 flex flex-wrap items-end gap-4">
          <h3 className={`text-4xl font-black tracking-tight ${decisionPalette.text}`}>{decisionKey}</h3>
          <div className="text-sm text-slate-500 dark:text-slate-400">
            {analysis.instrument} &bull; {analysis.timeframe}
          </div>
        </div>
        {typeof analysis.confidence === 'number' ? (
          <div className="mt-5 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              <span>Confidence</span>
              <span>{analysis.confidence}%</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-slate-200/70 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-400 to-emerald-400 transition-all duration-500"
                style={{ width: `${Math.min(Math.max(analysis.confidence, 0), 100)}%` }}
              />
            </div>
          </div>
        ) : null}
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-lg shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950/70">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Strategy Blueprint</h4>
            {analysis.strategy ? (
              <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">{analysis.strategy}</p>
            ) : null}
          </div>
          {analysis.trade_plan?.entry ? (
            <div className="flex gap-4 text-sm font-semibold text-slate-500 dark:text-slate-300">
              <div>
                Entry <span className="ml-1 text-slate-900 dark:text-white">{Number(analysis.trade_plan.entry).toFixed(4)}</span>
              </div>
              {analysis.trade_plan.stop_loss ? (
                <div>
                  SL <span className="ml-1 text-rose-500">{Number(analysis.trade_plan.stop_loss).toFixed(4)}</span>
                </div>
              ) : null}
              {analysis.trade_plan.take_profit ? (
                <div>
                  TP <span className="ml-1 text-emerald-500">{Number(analysis.trade_plan.take_profit).toFixed(4)}</span>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        {analysis.explanation ? (
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {analysis.explanation}
          </p>
        ) : null}

        <div className="mt-6">
          <ChartDisplay tradePlan={analysis.trade_plan} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <InfoCard title="Price Action" content={analysis.features_extracted?.price_action} />
        <InfoCard
          title="Indicators"
          content={
            Array.isArray(analysis.features_extracted?.indicators)
              ? analysis.features_extracted.indicators.join(' · ')
              : analysis.features_extracted?.indicators
          }
        />
        <InfoCard
          title="Support & Resistance"
          content={
            Array.isArray(analysis.features_extracted?.support_resistance)
              ? analysis.features_extracted.support_resistance.join(' / ')
              : analysis.features_extracted?.support_resistance
          }
        />
      </div>

      {analysis.trade_plan?.entry && analysis.trade_plan?.stop_loss ? (
        <RiskRewardCallout tradePlan={analysis.trade_plan} />
      ) : null}

      {analysis.notes ? (
        <div className="rounded-3xl border border-slate-200 bg-white/90 p-6 text-sm text-slate-600 shadow-sm dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-300">
          <h5 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">Additional Notes</h5>
          <p className="mt-2 leading-relaxed">{analysis.notes}</p>
        </div>
      ) : null}

      {analysis.disclaimer ? (
        <div className="rounded-3xl border border-amber-200 bg-amber-50/80 p-5 text-xs leading-relaxed text-amber-700 dark:border-amber-800/60 dark:bg-amber-900/30 dark:text-amber-200">
          {analysis.disclaimer}
        </div>
      ) : null}
    </section>
  )
}

function InfoCard({ title, content }) {
  if (!content) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-200 bg-white/50 p-5 text-sm text-slate-400 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-500">
        {title}
        <p className="mt-2 text-xs text-slate-400">Awaiting data</p>
      </div>
    )
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white/70 p-5 shadow-sm shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950/70">
      <h5 className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">{title}</h5>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{content}</p>
    </div>
  )
}

function RiskRewardCallout({ tradePlan }) {
  if (typeof tradePlan.entry !== 'number' || typeof tradePlan.stop_loss !== 'number') {
    return null
  }

  const risk = Math.abs(tradePlan.entry - tradePlan.stop_loss)
  const reward = typeof tradePlan.take_profit === 'number' ? Math.abs(tradePlan.take_profit - tradePlan.entry) : null
  const rr = reward ? (reward / risk).toFixed(2) : null

  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 text-slate-100 shadow-lg shadow-slate-900/30 dark:border-slate-700 dark:from-slate-900 dark:via-slate-950 dark:to-black">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h4 className="text-base font-semibold uppercase tracking-[0.2em] text-slate-300">Risk Overview</h4>
        {rr ? (
          <div className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-emerald-300">
            R:R {rr}:1
          </div>
        ) : null}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Metric title="Risk (pips)" value={risk ? Math.abs(risk).toFixed(4) : '—'} />
        <Metric title="Reward (pips)" value={reward ? Math.abs(reward).toFixed(4) : '—'} />
        <Metric title="Risk %" value={tradePlan.risk_percent_of_account ? `${tradePlan.risk_percent_of_account}%` : '—'} />
      </div>
    </div>
  )
}

function Metric({ title, value }) {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-sm">
      <div className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-300">{title}</div>
      <div className="mt-2 text-lg font-semibold text-white">{value}</div>
    </div>
  )
}

export default ResultsPanel
