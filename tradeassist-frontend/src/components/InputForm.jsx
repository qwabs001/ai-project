import { useRef } from 'react'

const instrumentGroups = [
  {
    label: 'Major Pairs',
    options: ['EUR/USD', 'GBP/USD', 'USD/JPY', 'USD/CHF', 'AUD/USD', 'USD/CAD'],
  },
  {
    label: 'Crosses',
    options: ['EUR/GBP', 'EUR/JPY', 'GBP/JPY', 'AUD/JPY', 'NZD/USD'],
  },
  {
    label: 'Exotics',
    options: ['USD/TRY', 'USD/ZAR', 'USD/MXN'],
  },
]

const timeframeOptions = [
  '5M',
  '15M',
  '30M',
  '1H',
  '4H',
  '1D',
  '1W',
]

function InputForm({
  formData,
  onFieldChange,
  onSubmit,
  onReset,
  onOpenCamera,
  onRemoveImage,
  isLoading,
  error,
}) {
  const fileInputRef = useRef(null)

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onloadend = () => {
      onFieldChange('chartImage', {
        dataUrl: reader.result,
        name: file.name,
      })
    }
    reader.readAsDataURL(file)
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-lg shadow-slate-900/5 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/70">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Trade Setup</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Configure the market context and submit for AI analysis.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            onReset()
            if (fileInputRef.current) {
              fileInputRef.current.value = ''
            }
          }}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-sm font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-500" />
          Reset
        </button>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit()
        }}
        className="mt-6 space-y-6"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2">
            <span className="flex items-center justify-between text-sm font-medium text-slate-700 dark:text-slate-300">
              Currency Pair
            </span>
            <select
              value={formData.instrument}
              onChange={(event) => onFieldChange('instrument', event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              required
            >
              {instrumentGroups.map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {group.options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Timeframe</span>
            <select
              value={formData.timeframe}
              onChange={(event) => onFieldChange('timeframe', event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              required
            >
              {timeframeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Account Balance (optional)</span>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-slate-400">$</span>
              <input
                type="number"
                min="0"
                step="any"
                value={formData.accountBalance}
                onChange={(event) => onFieldChange('accountBalance', event.target.value)}
                placeholder="10,000"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pl-7 text-sm font-medium text-slate-700 transition focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
          </label>

          <label className="space-y-2">
            <span className="flex items-center justify-between text-sm font-medium text-slate-700 dark:text-slate-300">
              Risk % per Trade
              <span className="text-xs text-slate-400">optional</span>
            </span>
            <div className="relative flex items-center gap-2">
              <input
                type="range"
                min="0"
                max="5"
                step="0.25"
                value={Number(formData.riskTolerancePercent || 0)}
                onChange={(event) => onFieldChange('riskTolerancePercent', event.target.value)}
                className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-300 dark:bg-slate-700"
              />
              <input
                type="number"
                min="0"
                max="100"
                step="0.25"
                value={formData.riskTolerancePercent}
                onChange={(event) => onFieldChange('riskTolerancePercent', event.target.value)}
                placeholder="2"
                className="w-20 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              <span className="text-sm text-slate-500 dark:text-slate-400">%</span>
            </div>
          </label>
        </div>

        <div className="space-y-3">
          <span className="block text-sm font-medium text-slate-700 dark:text-slate-300">Chart Snapshot</span>
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-4 text-sm font-semibold text-slate-600 transition hover:border-sky-400 hover:text-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-400"
            >
              <PhotoIcon />
              Upload Chart Image
            </button>
            <button
              type="button"
              onClick={onOpenCamera}
              className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-gradient-to-r from-sky-500 to-cyan-400 px-4 py-4 text-sm font-semibold text-white shadow-glow transition hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 dark:border-slate-700 dark:from-sky-400 dark:to-cyan-300"
            >
              <CameraIcon />
              Capture with Camera
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          {formData.chartImage?.dataUrl ? (
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900/60">
              <img
                src={formData.chartImage.dataUrl}
                alt={formData.chartImage.name || 'Uploaded chart'}
                className="h-52 w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-slate-900/80 to-transparent px-4 py-3 text-xs text-white">
                <span className="font-medium">{formData.chartImage.name || 'Captured chart'}</span>
                <button
                  type="button"
                  onClick={() => {
                    onRemoveImage()
                    if (fileInputRef.current) fileInputRef.current.value = ''
                  }}
                  className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur transition hover:bg-white/40"
                >
                  Remove
                </button>
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Optional: upload a chart screenshot or capture one live to help the AI evaluate price action context.
            </p>
          )}
        </div>

        {error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50/70 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/40 dark:text-red-200">
            {error}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={isLoading}
          className="flex w-full items-center justify-center gap-3 rounded-2xl bg-slate-900 px-5 py-3 text-base font-semibold text-white shadow-lg shadow-slate-900/30 transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-400 disabled:cursor-not-allowed disabled:bg-slate-500 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200"
        >
          {isLoading ? <Spinner /> : <SparkleIcon />}
          {isLoading ? 'Analyzing…' : 'Analyze Trade'}
        </button>
      </form>
    </section>
  )
}

function Spinner() {
  return (
    <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden />
  )
}

function SparkleIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="h-5 w-5"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3v3m0 12v3m9-9h-3M6 12H3m13.364-6.364-2.121 2.121m-5.486 5.486-2.121 2.121m0-9.728 2.121 2.121m5.486 5.486 2.121 2.121M12 8.25a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5Z"
      />
    </svg>
  )
}

function PhotoIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="h-5 w-5"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m3 8 1.553-2.33A2 2 0 0 1 6.24 5h11.52a2 2 0 0 1 1.687.97L21 8m-9 9a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8.25-7.5a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h18v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8Z" />
    </svg>
  )
}

function CameraIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="h-5 w-5"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.5 7 9 4h6l2.5 3H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.5Zm5.5 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
      />
    </svg>
  )
}

export default InputForm
