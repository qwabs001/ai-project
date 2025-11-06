import { useMemo } from 'react'
import Chart from 'react-apexcharts'

import { useTheme } from '../context/ThemeContext.jsx'

function ChartSection({ data, timeframe, isLoading }) {
  const { theme } = useTheme()

  const { series, options } = useMemo(() => buildChartConfig(data, timeframe, theme), [data, timeframe, theme])

  if (isLoading) {
    return (
      <div className="mt-6 space-y-3">
        <div className="shimmer h-8 w-1/2 rounded-full" />
        <div className="shimmer h-40 w-full rounded-2xl" />
      </div>
    )
  }

  return (
    <div className="mt-5">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500">
        {data?.title ?? `${timeframe} pulse`}
      </p>
      <div className="mt-4">
        <Chart options={options} series={series} type="line" height={260} width="100%" />
      </div>
    </div>
  )
}

function buildChartConfig(data, timeframe, theme) {
  const labels = data?.labels ?? data?.categories ?? Array.from({ length: 12 }).map((_, index) => `T-${11 - index}`)
  const values = data?.values ?? data?.series?.[0]?.data ?? Array.from({ length: labels.length }).map((_, index) => 50 + Math.sin(index / 1.5) * 3)

  return {
    series: data?.series ?? [
      {
        name: timeframe,
        data: values,
      },
    ],
    options: {
      chart: {
        animations: { enabled: true },
        background: 'transparent',
        zoom: { enabled: false },
        toolbar: { show: false },
        foreColor: theme === 'dark' ? '#cbd5f5' : '#475569',
      },
      dataLabels: { enabled: false },
      stroke: {
        curve: 'smooth',
        width: 3,
        colors: ['#0EF6CC'],
      },
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 0.6,
          opacityFrom: 0.35,
          opacityTo: 0.05,
          stops: [0, 65, 100],
          colorStops: [
            {
              offset: 0,
              color: '#0EF6CC',
              opacity: 0.35,
            },
            {
              offset: 100,
              color: '#1E293B',
              opacity: 0,
            },
          ],
        },
      },
      grid: {
        borderColor: theme === 'dark' ? 'rgba(148, 163, 184, 0.2)' : 'rgba(148, 163, 184, 0.3)',
        strokeDashArray: 6,
      },
      xaxis: {
        categories: labels,
        labels: {
          style: {
            colors: theme === 'dark' ? '#94a3b8' : '#475569',
          },
        },
      },
      yaxis: {
        labels: {
          style: {
            colors: theme === 'dark' ? '#94a3b8' : '#475569',
          },
        },
      },
      tooltip: {
        theme,
        x: { show: true },
      },
    },
  }
}

export default ChartSection
