import { motion } from 'framer-motion'
import { BookOpen, RefreshCw, Save, TrendingUp, TriangleAlert } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

import ChartSection from '../components/ChartSection.jsx'
import ResultCard from '../components/ResultCard.jsx'

const defaultInput = {
  instrument: 'EUR/USD',
  timeframe: '1H',
  description: '',
  chart_image: '',
  account_balance: 10000,
  risk_tolerance_percent: 1,
}

const HISTORY_KEY = 'tradeassist-history'

function Dashboard() {
  const location = useLocation()
  const [form, setForm] = useState(() => ({
    ...defaultInput,
    ...(location.state?.initialInput ?? {}),
  }))
  const [analysis, setAnalysis] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [history, setHistory] = useState([])

  useEffect(() => {
    const stored = window.localStorage.getItem(HISTORY_KEY)
    if (!stored) return
    try {
      setHistory(JSON.parse(stored))
    } catch (err) {
      console.error('Failed to parse history', err)
    }
  }, [])

  const saveHistory = useCallback((item) => {
    setHistory((prev) => {
      const next = [item, ...prev].slice(0, 5)
      window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next))
      return next
    })
  }, [])

  useEffect(() => {
    if (location.state?.initialInput) {
      handleAnalyze(location.state.initialInput)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state?.initialInput])

  const handleInputChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleAnalyze = useCallback(
    async (payload) => {
      const body = {
        ...defaultInput,
        ...form,
        ...(payload ?? {}),
      }

      setIsLoading(true)
      setError('')

      try {
        const response = await fetch('/api/analyze', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(body),
        })

        if (!response.ok) {
          throw new Error('Unable to process request. Please try again.')
        }

        const data = await response.json()
        const normalized = normalizeAnalysis(data)
        setAnalysis(normalized)
        saveHistory({
          id: generateId(),
          createdAt: new Date().toISOString(),
          instrument: body.instrument,
          timeframe: body.timeframe,
          decision: normalized.decision,
          confidence: normalized.confidence,
        })
      } catch (err) {
        console.error(err)
        setError(err.message || 'Something went wrong. Please try again later.')
        setAnalysis(null)
      } finally {
        setIsLoading(false)
      }
    },
    [form, saveHistory],
  )

  const handleSubmit = (event) => {
    event.preventDefault()
    handleAnalyze()
  }

  const handleSaveAnalysis = () => {
    if (!analysis) return
    saveHistory({
      id: generateId(),
      createdAt: new Date().toISOString(),
      instrument: form.instrument,
      timeframe: form.timeframe,
      decision: analysis.decision,
      confidence: analysis.confidence,
    })
  }

  const sentimentBadge = useMemo(() => {
    if (!analysis) return null
    const toneMap = {
      BUY: 'bg-emerald-500/10 text-emerald-300',
      SELL: 'bg-rose-500/10 text-rose-300',
      'NO TRADE': 'bg-slate-500/10 text-slate-300',
    }
    return toneMap[analysis.decision] ?? toneMap['NO TRADE']
  }, [analysis])

  const placeholderChart = useMemo(
    () => generatePlaceholderSeries(form.instrument, form.timeframe),
    [form.instrument, form.timeframe],
  )

  return (
    <div className="relative">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 pb-20 pt-16">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <Link to="/" className="text-sm font-medium text-primary transition hover:text-primary/80">
              ← Back to landing
            </Link>
            <h1 className="mt-4 font-display text-3xl font-semibold text-slate-900 dark:text-white">AI Trade Desk</h1>
            <p className="mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-300">
              Refine your trade idea, configure risk, and let the AI deliver a fully-formed plan complete with explanation, technical insights, and actionable levels.
            </p>
          </div>

          {analysis ? (
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
              <span className={`rounded-full px-3 py-1 ${sentimentBadge}`}>{analysis.decision}</span>
              <span>
                Updated {new Date(analysis.generatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          ) : null}
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.4fr)]">
          <form onSubmit={handleSubmit} className="glass-panel space-y-7 rounded-3xl p-8 shadow-card">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">Input parameters</h2>
              <button
                type="button"
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 transition hover:text-primary dark:text-slate-400"
                onClick={() => setForm(defaultInput)}
              >
                <RefreshCw className="h-4 w-4" /> Reset
              </button>
            </div>

            <div className="space-y-5">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-600 dark:text-slate-200">Trade description</label>
                <textarea
                  value={form.description}
                  onChange={(event) => handleInputChange('description', event.target.value)}
                  rows={4}
                  placeholder="Detail your setup, confluence, or risk considerations."
                  className="rounded-2xl border border-slate-200/70 bg-white/70 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30 dark:border-slate-700/60 dark:bg-slate-900/60 dark:text-slate-100"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-600 dark:text-slate-200">Instrument</label>
                  <input
                    type="text"
                    value={form.instrument}
                    onChange={(event) => handleInputChange('instrument', event.target.value)}
                    className="h-12 rounded-2xl border border-slate-200/70 bg-white/70 px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30 dark:border-slate-700/60 dark:bg-slate-900/60 dark:text-slate-100"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-600 dark:text-slate-200">Timeframe</label>
                  <input
                    type="text"
                    value={form.timeframe}
                    onChange={(event) => handleInputChange('timeframe', event.target.value)}
                    className="h-12 rounded-2xl border border-slate-200/70 bg-white/70 px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30 dark:border-slate-700/60 dark:bg-slate-900/60 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-600 dark:text-slate-200">Account balance (USD)</label>
                  <input
                    type="number"
                    min="0"
                    value={form.account_balance}
                    onChange={(event) => handleInputChange('account_balance', Number(event.target.value))}
                    className="h-12 rounded-2xl border border-slate-200/70 bg-white/70 px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30 dark:border-slate-700/60 dark:bg-slate-900/60 dark:text-slate-100"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-slate-600 dark:text-slate-200">Risk % per trade</label>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    value={form.risk_tolerance_percent}
                    onChange={(event) => handleInputChange('risk_tolerance_percent', Number(event.target.value))}
                    className="h-12 rounded-2xl border border-slate-200/70 bg-white/70 px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30 dark:border-slate-700/60 dark:bg-slate-900/60 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-600 dark:text-slate-200">Chart image (base64)</label>
                <textarea
                  value={form.chart_image}
                  onChange={(event) => handleInputChange('chart_image', event.target.value)}
                  rows={2}
                  placeholder="Paste base64 string captured from landing upload."
                  className="rounded-2xl border border-slate-200/70 bg-white/50 px-4 py-3 text-xs text-slate-500 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30 dark:border-slate-700/60 dark:bg-slate-900/60 dark:text-slate-300"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button
                type="submit"
                className="glow-button inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-accent px-6 py-3 text-base font-semibold text-white shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:cursor-not-allowed disabled:bg-accent/60"
                disabled={isLoading}
              >
                {isLoading ? 'Generating analysis…' : 'Analyze with AI'}
              </button>
              <button
                type="button"
                onClick={handleSaveAnalysis}
                disabled={!analysis}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300/60 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:text-slate-400 dark:border-slate-700/60 dark:text-slate-300"
              >
                <Save className="h-4 w-4" /> Save analysis
              </button>
            </div>

            <div className="border-t border-slate-200/50 pt-6 dark:border-slate-700/50">
              <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500">
                Recent analyses
              </h3>
              <div className="mt-3 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                {history.length === 0 ? (
                  <p>No saved sessions yet.</p>
                ) : (
                  history.map((item) => (
                    <div key={item.id} className="flex items-center justify-between rounded-2xl border border-slate-200/60 bg-white/50 px-4 py-3 dark:border-slate-700/60 dark:bg-slate-900/60">
                      <div>
                        <p className="font-medium text-slate-700 dark:text-slate-100">
                          {item.instrument} · {item.timeframe}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {new Date(item.createdAt).toLocaleString()}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-primary">{item.decision}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </form>

          <section className="space-y-6">
            {error ? (
              <div className="glass-panel flex items-center gap-3 rounded-3xl border border-rose-500/30 bg-rose-500/10 p-6 text-rose-100 shadow-card">
                <TriangleAlert className="h-5 w-5" />
                <p>{error}</p>
              </div>
            ) : null}

            <div className="grid gap-6 md:grid-cols-2">
              <ResultCard isLoading={isLoading && !analysis} decision={analysis?.decision} confidence={analysis?.confidence} />

              <div className="glass-panel h-full rounded-3xl p-6 shadow-card">
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">Strategy used</h3>
                {isLoading && !analysis ? (
                  <SkeletonLines count={3} />
                ) : (
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                    {analysis?.strategy ?? 'Strategy details will appear here once the analysis completes.'}
                  </p>
                )}
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-6 shadow-card">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">Trade plan</h3>
              {isLoading && !analysis ? (
                <SkeletonLines count={4} />
              ) : (
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {['entry', 'stop_loss', 'take_profit', 'risk_percent'].map((field) => (
                    <div key={field} className="rounded-2xl border border-slate-200/60 bg-white/50 px-4 py-3 dark:border-slate-700/60 dark:bg-slate-900/60">
                      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
                        {field.replace('_', ' ')}
                      </p>
                      <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-100">
                        {analysis?.tradePlan?.[field] ?? '—'}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="glass-panel rounded-3xl p-6 shadow-card">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">AI explanation</h3>
              {isLoading && !analysis ? (
                <SkeletonLines count={4} />
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {analysis?.explanation ?? 'Your AI-backed rationale will populate here, detailing price action, momentum, and narrative context.'}
                </p>
              )}
            </div>

            <div className="glass-panel rounded-3xl p-6 shadow-card">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">Technical insights</h3>
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              {isLoading && !analysis ? (
                <SkeletonLines count={4} />
              ) : (
                <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                  {(analysis?.technicalInsights ?? ['Indicator confluence will be listed here.', 'Support/resistance zones, market structure, and sentiment cues appear upon completion.']).map(
                    (item, index) => (
                      <li key={`${item}-${index}`} className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                        <span>{item}</span>
                      </li>
                    ),
                  )}
                </ul>
              )}
            </div>

            <div className="glass-panel rounded-3xl p-6 shadow-card">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">Price action snapshot</h3>
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <ChartSection
                timeframe={form.timeframe}
                data={analysis?.chartData ?? placeholderChart}
                isLoading={isLoading && !analysis}
              />
            </div>

            <motion.div
              id="disclaimer"
              className="rounded-3xl border border-amber-400/40 bg-amber-400/10 p-6 text-sm text-amber-100 shadow-card"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4, ease: 'easeOut' }}
            >
              <p className="font-semibold uppercase tracking-[0.3em] text-amber-200">Disclaimer</p>
              <p className="mt-2 text-amber-100/80">
                Algorithmic suggestion only. Not financial advice. Validate with your own risk protocols before executing any position.
              </p>
            </motion.div>
          </section>
        </div>
      </div>
    </div>
  )
}

function SkeletonLines({ count }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="shimmer h-3 w-full rounded-full" />
      ))}
    </div>
  )
}

function normalizeAnalysis(data) {
  return {
    decision: data?.decision?.toUpperCase?.() ?? 'NO TRADE',
    confidence: Math.min(Math.max(Number(data?.confidence ?? 0), 0), 100),
    strategy: data?.strategy ?? data?.strategy_used ?? 'Awaiting strategy context',
    tradePlan: {
      entry: data?.trade_plan?.entry ?? '—',
      stop_loss: data?.trade_plan?.stop_loss ?? '—',
      take_profit: data?.trade_plan?.take_profit ?? '—',
      risk_percent: data?.trade_plan?.risk_percent ?? '—',
    },
    explanation: data?.explanation ?? data?.ai_explanation ?? '',
    technicalInsights: data?.technical_insights ?? data?.insights ?? [],
    chartData: data?.chart_data,
    generatedAt: data?.generated_at ?? new Date().toISOString(),
  }
}

function generatePlaceholderSeries(instrument, timeframe) {
  const labels = Array.from({ length: 12 }).map((_, index) => `T-${11 - index}`)
  const base = Math.random() * 50 + 50
  const amplitude = timeframe?.toLowerCase().includes('m') ? 2.8 : 4.2
  const values = labels.map((_, index) => base + Math.sin(index / 1.8) * amplitude + Math.random() * 1.8)
  return {
    title: `${instrument} ${timeframe} momentum snapshot`,
    labels,
    values,
  }
}

function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export default Dashboard
