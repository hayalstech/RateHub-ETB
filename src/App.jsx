import { useState, useEffect } from 'react'
import { Moon, Sun, RefreshCw } from 'lucide-react'
import CurrencyConverter from './components/CurrencyConverter'
import HistoricalChart from './components/HistoricalChart'
import ExchangeRates from './components/ExchangeRates'
import Favorites from './components/Favorites'
import { fetchExchangeRates, fetchHistoricalRates } from './services/api'

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    return saved ? JSON.parse(saved) : false
  })
  const [rates, setRates] = useState(null)
  const [historicalData, setHistoricalData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)
  const [chartPeriod, setChartPeriod] = useState(30)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
  }, [darkMode])

  const loadData = async () => {
    setLoading(true)
    setError(null)
    try {
      const [currentRates, history] = await Promise.all([
        fetchExchangeRates(),
        fetchHistoricalRates(chartPeriod)
      ])
      setRates(currentRates)
      setHistoricalData(history)
      setLastUpdated(new Date())
    } catch (err) {
      setError('Failed to fetch exchange rates. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
    
    // Auto-refresh every 15 minutes
    const interval = setInterval(loadData, 15 * 60 * 1000)
    return () => clearInterval(interval)
  }, [chartPeriod])

  const toggleDarkMode = () => setDarkMode(!darkMode)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">ETB</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">RateHub ETB</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Ethiopian Birr Exchange Rates</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={loadData}
                disabled={loading}
                className="btn-secondary flex items-center space-x-2"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Refresh</span>
              </button>
              <button
                onClick={toggleDarkMode}
                className="btn-secondary p-2"
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-red-700 dark:text-red-400">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Converter & Favorites */}
          <div className="space-y-6">
            <CurrencyConverter rates={rates} loading={loading} />
            <Favorites rates={rates} />
          </div>

          {/* Right Column - Chart & Exchange Rates */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Historical Trends</h2>
                <div className="flex space-x-2">
                  {[7, 30, 90].map((days) => (
                    <button
                      key={days}
                      onClick={() => setChartPeriod(days)}
                      className={`px-3 py-1 text-sm rounded-md transition-colors ${
                        chartPeriod === days
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      {days}D
                    </button>
                  ))}
                </div>
              </div>
              <HistoricalChart data={historicalData} period={chartPeriod} loading={loading} />
            </div>
            <ExchangeRates rates={rates} loading={loading} lastUpdated={lastUpdated} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            RateHub ETB - Ethiopian Birr Exchange Rate Converter
          </p>
          <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-1">
            Rates are for informational purposes only
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
