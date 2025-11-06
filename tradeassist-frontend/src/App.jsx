import { useEffect, useMemo, useState } from 'react'
import CameraCaptureModal from './components/CameraCaptureModal'
import HistoryPanel from './components/HistoryPanel'
import InputForm from './components/InputForm'
import ResultsPanel from './components/ResultsPanel'

const FORM_INITIAL_STATE = {
  instrument: 'EUR/USD',
  timeframe: '1H',
  accountBalance: '',
  riskTolerancePercent: '2',
  chartImage: null,
}

const STORAGE_KEYS = {
  history: 'tradeassist:analysis-history',
  theme: 'tradeassist:theme',
}

const MAX_HISTORY = 8

function App() {
  const [formData, setFormData] = useState(() => ({ ...FORM_INITIAL_STATE }))
  const [analysis, setAnalysis] = useState(null)
  const [history, setHistory] = useState(() => {
    if (typeof window === 'undefined') return []
    try {
      const stored = window.localStorage.getItem(STORAGE_KEYS.history)
      return stored ? JSON.parse(stored) : []
    } catch (error) {
      console.warn('Failed to parse saved analyses', error)
      return []
    }
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [isCameraOpen, setIsCameraOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light'
    const storedTheme = window.localStorage.getItem(STORAGE_KEYS.theme)
    if (storedTheme === 'light' || storedTheme === 'dark') return storedTheme
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    if (typeof document === 'undefined') return
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, theme)
    } catch (storageError) {
      console.warn('Unable to persist theme preference', storageError)
    }
  }, [theme])

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!history.length) {
      window.localStorage.removeItem(STORAGE_KEYS.history)
      return
    }
    window.localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history))
  }, [history])

  const themeLabel = useMemo(() => (theme === 'dark' ? 'Dark' : 'Light'), [theme])

  const handleFieldChange = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }))
  }

  const handleSubmit = async () => {
    if (!formData.instrument || !formData.timeframe) {
      setError('Please choose both instrument and timeframe before analyzing.')
      return
    }

    setIsLoading(true)
    setError('')

    const payload = {
      instrument: formData.instrument,
      timeframe: formData.timeframe,
      chart_image: formData.chartImage?.dataUrl ?? null,
    }

    if (formData.accountBalance) {
      payload.account_balance = Number(formData.accountBalance)
    }
    if (formData.riskTolerancePercent) {
      payload.risk_tolerance_percent = Number(formData.riskTolerancePercent)
    }

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error('The AI service is temporarily unavailable. Please try again in a moment.')
      }

      const data = await response.json()
      const enriched = {
        ...data,
        timestamp: new Date().toISOString(),
        id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      }

      setAnalysis(enriched)
      setHistory((previous) => {
        const nextHistory = [enriched, ...previous]
        return nextHistory.slice(0, MAX_HISTORY)
      })
    } catch (fetchError) {
      setError(fetchError.message ?? 'Unexpected error occurred while analyzing the trade.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleReset = () => {
    setFormData({ ...FORM_INITIAL_STATE })
    setAnalysis(null)
    setError('')
  }

  const handleRemoveImage = () => {
    setFormData((previous) => ({
      ...previous,
      chartImage: null,
    }))
  }

  const handleHistorySelect = (item) => {
    setAnalysis(item)
  }

  const handleHistoryClear = () => {
    setHistory([])
    setAnalysis(null)
  }

  const handleCaptureComplete = (dataUrl) => {
    setFormData((previous) => ({
      ...previous,
      chartImage: {
        dataUrl,
        name: 'Camera capture',
      },
    }))
  }

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="relative min-h-screen bg-slate-100/60 pb-16 dark:bg-slate-950/90">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-radial-glow" aria-hidden />
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8">
        <header className="flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-lg shadow-slate-900/10 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-500 dark:text-slate-400">TradeAssist</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              AI Forex Trade Assistant
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
              Upload your chart, define the context, and let TradeAssist translate complex market signals into a clear plan with
              confidence metrics.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600"
            >
              <ThemeIcon mode={theme} />
              {themeLabel} mode
            </button>
            {history.length ? (
              <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-white dark:bg-slate-100 dark:text-slate-900">
                {history.length} saved
              </span>
            ) : null}
          </div>
        </header>

        <main className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.9fr)]">
          <div className="space-y-8">
            <InputForm
              formData={formData}
              onFieldChange={handleFieldChange}
              onSubmit={handleSubmit}
              onReset={handleReset}
              onOpenCamera={() => setIsCameraOpen(true)}
              onRemoveImage={handleRemoveImage}
              isLoading={isLoading}
              error={error}
            />
            <HistoryPanel history={history} onSelect={handleHistorySelect} onClear={handleHistoryClear} activeId={analysis?.id} />
          </div>

          <ResultsPanel analysis={analysis} />
        </main>
      </div>

      <CameraCaptureModal
        isOpen={isCameraOpen}
        onClose={() => setIsCameraOpen(false)}
        onCapture={handleCaptureComplete}
      />
    </div>
  )
}

function ThemeIcon({ mode }) {
  if (mode === 'dark') {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 1 0 9.79 9.79Z"
        />
      </svg>
    )
  }

  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364 6.364-1.414-1.414M7.05 7.05 5.636 5.636m12.728 0-1.414 1.414M7.05 16.95l-1.414 1.414" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  )
}

export default App
