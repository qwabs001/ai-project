import { motion } from 'framer-motion'
import { ArrowRight, Camera, Layers, ShieldCheck, Sparkles, Upload } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const instrumentPairs = [
  'EUR/USD',
  'GBP/USD',
  'USD/JPY',
  'AUD/USD',
  'USD/CAD',
  'USD/CHF',
]

const timeframes = ['15M', '1H', '4H', '1D']

const docsItems = [
  {
    title: 'Market Profile Layer',
    description: 'AI engine ingests recent OHLCV data and liquidity cues to identify the dominant sentiment.',
    icon: Layers,
  },
  {
    title: 'Risk Engine',
    description: 'Adaptive position sizing suggests optimal entry, stop loss, and risk exposure for your account.',
    icon: ShieldCheck,
  },
  {
    title: 'Signal Confidence',
    description: 'Dynamic confidence scoring blends indicator convergence, price action alignment, and volatility.',
    icon: Sparkles,
  },
]

const featurePills = ['AI-Powered', 'Institutional Data', 'Glowing UI', 'Strategy Briefs', 'Instant Insights']

const defaultDescription = 'I notice EUR/USD forming a higher low around 1.0830 near the 200 EMA. Should I go long?'

const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onloadend = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })

function LandingPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [description, setDescription] = useState(defaultDescription)
  const [instrument, setInstrument] = useState(instrumentPairs[0])
  const [timeframe, setTimeframe] = useState(timeframes[1])
  const [chartPreview, setChartPreview] = useState('')
  const [chartBase64, setChartBase64] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.replace('#', '')
    const section = document.getElementById(id)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [location.hash])

  const gradients = useMemo(
    () => [
      'from-primary/40 via-cyan-300/40 to-primary/40',
      'from-sky-400/40 via-primary/30 to-sky-300/40',
      'from-emerald-400/40 via-primary/40 to-teal-200/40',
    ],
    [],
  )

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0]
    if (!file) {
      setChartPreview('')
      setChartBase64('')
      return
    }

    const base64 = await fileToBase64(file)
    setChartBase64(base64)
    setChartPreview(URL.createObjectURL(file))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!description.trim()) return
    setIsSubmitting(true)

    const payload = {
      instrument,
      timeframe,
      description: description.trim(),
      chart_image: chartBase64,
    }

    navigate('/dashboard', { state: { initialInput: payload } })
  }

  return (
    <div className="relative overflow-hidden">
      <section className="relative mx-auto flex min-h-[80vh] max-w-6xl flex-col items-center justify-center px-6 pb-24 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/40 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-500 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-slate-900/50 dark:text-slate-300">
            <Sparkles className="h-3.5 w-3.5" /> Powered by TradeAssist Core v2
          </span>
          <h1 className="mt-6 text-balance font-display text-4xl font-semibold leading-tight text-slate-900 md:text-5xl dark:text-white">
            Algorithmic Forex confirmations
            <span className="text-primary"> made effortless</span>
          </h1>
          <p className="mt-4 max-w-2xl text-balance text-base text-slate-600 md:text-lg dark:text-slate-300">
            Describe your trading idea or drop in a chart. TradeAssist AI validates the setup, scores confidence, and delivers a complete plan in seconds.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5, ease: 'easeOut' }}
          className="glass-panel relative mt-12 w-full max-w-3xl rounded-3xl px-8 py-10 shadow-card"
        >
          <div className="absolute -inset-px rounded-3xl border border-white/50 bg-gradient-to-br from-white/40 via-white/20 to-white/10 opacity-80 blur-3xl dark:border-white/10 dark:from-white/5 dark:via-white/5 dark:to-transparent" />

          <form className="relative space-y-6" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-3 text-left">
              <label htmlFor="description" className="text-sm font-medium text-slate-600 dark:text-slate-200">
                Describe your trade idea or upload a chart
              </label>
              <div className="group relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white/70 shadow-sm transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/40 dark:border-slate-700/60 dark:bg-slate-900/60">
                <textarea
                  id="description"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder={defaultDescription}
                  rows={4}
                  className="w-full resize-none rounded-2xl border-none bg-transparent px-5 py-4 text-base text-slate-700 outline-none placeholder:text-slate-400 dark:text-slate-100"
                />
                {chartPreview ? (
                  <div className="border-t border-slate-200/60 bg-white/60 p-4 text-sm text-slate-500 dark:border-slate-700/60 dark:bg-slate-900/60 dark:text-slate-300">
                    <p className="mb-2 font-medium text-slate-600 dark:text-slate-200">Attached chart preview</p>
                    <img src={chartPreview} alt="Chart upload preview" className="h-40 w-full rounded-xl object-cover" />
                  </div>
                ) : null}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="flex flex-col gap-2">
                <label htmlFor="instrument" className="text-sm font-medium text-slate-600 dark:text-slate-200">
                  Instrument Pair
                </label>
                <select
                  id="instrument"
                  value={instrument}
                  onChange={(event) => setInstrument(event.target.value)}
                  className="h-12 rounded-2xl border border-slate-200/70 bg-white/70 px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/40 dark:border-slate-700/60 dark:bg-slate-900/60 dark:text-slate-100"
                >
                  {instrumentPairs.map((pair) => (
                    <option key={pair}>{pair}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="timeframe" className="text-sm font-medium text-slate-600 dark:text-slate-200">
                  Timeframe
                </label>
                <select
                  id="timeframe"
                  value={timeframe}
                  onChange={(event) => setTimeframe(event.target.value)}
                  className="h-12 rounded-2xl border border-slate-200/70 bg-white/70 px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/40 dark:border-slate-700/60 dark:bg-slate-900/60 dark:text-slate-100"
                >
                  {timeframes.map((frame) => (
                    <option key={frame}>{frame}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="upload" className="text-sm font-medium text-slate-600 dark:text-slate-200">
                  Chart image (optional)
                </label>
                <label
                  htmlFor="upload"
                  className="group flex h-12 cursor-pointer items-center justify-between gap-3 rounded-2xl border border-dashed border-slate-300/80 bg-white/50 px-4 text-sm font-medium text-slate-600 transition hover:border-primary hover:text-primary dark:border-slate-700/80 dark:bg-slate-900/50 dark:text-slate-300"
                >
                  <span className="flex items-center gap-3">
                    <Upload className="h-5 w-5" /> Upload chart
                  </span>
                  <Camera className="h-5 w-5" />
                  <input id="upload" type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-3 text-center">
              <button
                type="submit"
                className="glow-button inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-3 text-base font-semibold text-white shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                disabled={isSubmitting}
              >
                <span>{isSubmitting ? 'Preparing dashboard…' : 'Predict Trade'}</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <p className="text-sm text-slate-500 dark:text-slate-300">
                Powered by AI. Data-driven trade confirmations in seconds.
              </p>
            </div>
          </form>
        </motion.div>

        <motion.div
          className="mt-10 flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5, ease: 'easeOut' }}
        >
          {featurePills.map((pill, index) => (
            <span
              key={pill}
              className={`rounded-full border border-white/20 bg-white/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 backdrop-blur-md dark:border-white/10 dark:bg-slate-900/30 dark:text-slate-300 ${
                gradients[index % gradients.length]
              }`}
            >
              {pill}
            </span>
          ))}
        </motion.div>
      </section>

      <section id="docs" className="bg-white/40 py-20 backdrop-blur-xl dark:bg-slate-900/40">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-semibold text-slate-900 dark:text-white">Transparent model logic</h2>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
              TradeAssist AI fuses technical indicators, liquidity mapping, and institutional order flow data to arrive at a confident recommendation. Every signal is packaged with a narrative so you understand the why behind the call.
            </p>
            <div className="mt-8 grid gap-6">
              {docsItems.map(({ title, description, icon: Icon }) => (
                <div key={title} className="glass-panel rounded-3xl p-6 shadow-card">
                  <Icon className="h-8 w-8 text-primary" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-between gap-8">
            <div className="glass-panel rounded-3xl p-6 shadow-card">
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">Lightning-fast onboarding</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Upload screenshots from TradingView, describe the idea, and TradeAssist returns structured trade plans you can act on.
              </p>
              <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primary" /> Generative explanations and indicator breakdowns.
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primary" /> Strategy tags to understand the AI&apos;s playbook.
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-primary" /> Export-ready risk metrics in a single click.
                </li>
              </ul>
            </div>
            <div className="glass-panel rounded-3xl border border-primary/30 bg-primary/10 p-6 shadow-glow">
              <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">Need deeper integrations?</h4>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-200">
                Access a RESTful API, webhook triggers, and trading journal sync to align your workflow.
              </p>
              <a
                href="mailto:enterprise@tradeassist.ai"
                className="mt-4 inline-block rounded-full bg-accent px-6 py-2 text-sm font-semibold text-white shadow-md shadow-primary/20 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/40"
              >
                Talk to us
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 md:flex-row md:items-center">
          <div className="flex-1">
            <h2 className="font-display text-3xl font-semibold text-slate-900 dark:text-white">Designed for precision. Built for clarity.</h2>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
              From the gradient-glass interface to the real-time risk engine, TradeAssist AI combines beauty and performance. It&apos;s the cockpit for traders who demand decisive insights without noise.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {['Professional dashboards inspired by mq45.com', 'Futuristic blur layers reminiscent of elirox.com', 'Responsive layouts from mobile to desktop', 'Intuitive experience for beginners and pros'].map((item) => (
                <div key={item} className="glass-panel rounded-2xl p-5">
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-200">{item}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-panel flex-1 rounded-3xl p-8 shadow-card">
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">Beta Access Timeline</h3>
            <ul className="mt-6 space-y-5 text-sm text-slate-600 dark:text-slate-300">
              <li>
                <span className="text-primary">Q1 2025</span> · Private alpha with select prop firms.
              </li>
              <li>
                <span className="text-primary">Q2 2025</span> · Portfolio automation and broker integrations.
              </li>
              <li>
                <span className="text-primary">Q3 2025</span> · Predictive scenario simulations and multi-timeframe scanning.
              </li>
            </ul>
            <p className="mt-6 text-xs uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500">
              Join today and shape the AI desk of tomorrow.
            </p>
          </div>
        </div>
      </section>

      <section id="help" className="bg-white/40 py-16 backdrop-blur-xl dark:bg-slate-900/40">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">Need assistance?</h2>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
            Visit the FAQ to understand how the AI model interprets your inputs, or chat with support for workflow tips.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm">
            <a
              href="mailto:support@tradeassist.ai"
              className="rounded-full border border-primary/50 px-5 py-2 text-primary transition hover:bg-primary hover:text-backgroundDark"
            >
              Email support
            </a>
            <a
              href="https://docs.tradeassist.ai"
              className="rounded-full border border-slate-300/60 px-5 py-2 text-slate-600 transition hover:border-primary hover:text-primary dark:border-slate-700/60 dark:text-slate-300"
            >
              Read FAQs
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage
