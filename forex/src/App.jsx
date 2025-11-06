import './App.css'

import { AnimatePresence, motion } from 'framer-motion'
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'

import ThemeToggle from './components/ThemeToggle.jsx'
import Dashboard from './pages/Dashboard.jsx'
import LandingPage from './pages/LandingPage.jsx'

const navItems = [
  { name: 'Dashboard', to: '/dashboard', isHash: false },
  { name: 'Docs', to: '/#docs', isHash: true },
  { name: 'About', to: '/#about', isHash: true },
]

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}

function AppLayout() {
  const location = useLocation()

  return (
    <div className="flex min-h-screen flex-col bg-backgroundLight text-slate-900 transition-colors duration-500 dark:bg-backgroundDark dark:text-slate-100">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden opacity-60">
        <div className="absolute inset-0 bg-hero-gradient blur-[120px]" />
        <div className="absolute bottom-[-20%] left-1/2 h-[45vh] w-[45vh] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      </div>

      <Header />

      <main className="relative flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial="hidden"
            animate="enter"
            exit="exit"
            variants={pageVariants}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="h-full"
          >
            <Routes location={location}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      <HelpWidget />
    </div>
  )
}

function Header() {
  const { pathname } = useLocation()

  return (
    <header className="sticky top-0 z-30 bg-backgroundLight/70 backdrop-blur-xl transition-colors duration-500 dark:bg-backgroundDark/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link to="/" className="group flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-lg font-semibold text-primary shadow-glow transition-transform duration-300 group-hover:-translate-y-0.5">
            TA
          </span>
          <div>
            <p className="font-display text-lg font-semibold">TradeAssist AI</p>
            <p className="text-xs uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">Forex Insights</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 transition-colors duration-500 md:flex dark:text-slate-300">
          {navItems.map((item) => {
            const isActive = !item.isHash && pathname.startsWith('/dashboard')

            return (
              <Link
                key={item.name}
                to={item.to}
                className={`relative transition hover:text-primary ${
                  isActive ? 'text-primary after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-primary' : ''
                }`}
              >
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/dashboard"
            className="hidden rounded-full border border-primary/40 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-primary hover:text-primary md:block dark:text-slate-200"
          >
            Launch App
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

const pageVariants = {
  hidden: { opacity: 0, y: 12 },
  enter: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -16 },
}

function Footer() {
  return (
    <footer className="border-t border-slate-200/40 bg-backgroundLight/80 py-8 text-sm text-slate-500 transition-colors duration-500 dark:border-slate-700/40 dark:bg-backgroundDark/60 dark:text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-center md:flex-row md:text-left">
        <p>© {new Date().getFullYear()} TradeAssist AI. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <Link to="/#disclaimer" className="transition hover:text-primary">
            Disclaimer
          </Link>
          <a href="mailto:support@tradeassist.ai" className="transition hover:text-primary">
            Contact
          </a>
          <Link to="/#about" className="transition hover:text-primary">
            About
          </Link>
        </div>
      </div>
    </footer>
  )
}

function HelpWidget() {
  return (
    <Link
      to="/#help"
      className="fixed bottom-6 right-6 flex h-12 w-12 items-center justify-center rounded-full bg-primary/90 text-backgroundDark shadow-glow transition hover:scale-105 hover:bg-primary"
    >
      <span className="sr-only">Open help</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-6 w-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17Z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.5 9.75a2.5 2.5 0 1 1 5 0c0 1.5-1.75 2-1.75 3.25M12 16h.01"
        />
      </svg>
    </Link>
  )
}

export default App
