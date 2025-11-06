import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

import { useTheme } from '../context/ThemeContext.jsx'

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={toggleTheme}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200/50 bg-white/30 text-slate-600 transition hover:border-primary hover:text-primary dark:border-slate-700/60 dark:bg-slate-900/40 dark:text-slate-300"
    >
      {mounted ? (
        theme === 'dark' ? (
          <Sun className="h-5 w-5" />
        ) : (
          <Moon className="h-5 w-5" />
        )
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </button>
  )
}

export default ThemeToggle
