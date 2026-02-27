import { TrendingUp, TrendingDown, Minus, Clock } from 'lucide-react'

const currencies = [
  { code: 'USD', name: 'US Dollar', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound', flag: '🇬🇧' },
]

function ExchangeRates({ rates, loading, lastUpdated }) {
  if (loading || !rates) {
    return (
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Live Exchange Rates</h2>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-200 dark:bg-gray-600 rounded-full"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-20"></div>
                  <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded w-16"></div>
                </div>
              </div>
              <div className="h-5 bg-gray-200 dark:bg-gray-600 rounded w-24"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const getRate = (currency) => {
    if (currency === 'ETB') return 1
    return rates[currency] || 0
  }

  const getEtbRate = (currency) => {
    const rate = getRate(currency)
    if (rate === 0) return 0
    return 1 / rate
  }

  // Simulated change percentages (in a real app, compare with previous day)
  const changes = {
    USD: -0.5,
    EUR: 0.3,
    GBP: -0.2,
  }

  const getTrendIcon = (change) => {
    if (change > 0) return <TrendingUp className="w-4 h-4 text-green-500" />
    if (change < 0) return <TrendingDown className="w-4 h-4 text-red-500" />
    return <Minus className="w-4 h-4 text-gray-400" />
  }

  const getTrendColor = (change) => {
    if (change > 0) return 'text-green-600 dark:text-green-400'
    if (change < 0) return 'text-red-600 dark:text-red-400'
    return 'text-gray-500'
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Live Exchange Rates</h2>
        {lastUpdated && (
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
            <Clock className="w-4 h-4 mr-1" />
            Updated {lastUpdated.toLocaleTimeString()}
          </div>
        )}
      </div>

      <div className="space-y-3">
        {/* ETB Base Rate */}
        <div className="flex items-center justify-between p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg border border-primary-100 dark:border-primary-800">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">🇪🇹</span>
            <div>
              <p className="font-medium text-gray-900 dark:text-white">ETB</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Ethiopian Birr</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-lg font-semibold text-primary-700 dark:text-primary-400">Base Currency</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">1 ETB = 1 ETB</p>
          </div>
        </div>

        {/* Other Currencies */}
        {currencies.map((currency) => {
          const etbRate = getEtbRate(currency.code)
          const change = changes[currency.code]

          return (
            <div
              key={currency.code}
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{currency.flag}</span>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{currency.code}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{currency.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  1 ETB = {etbRate.toFixed(4)} {currency.code}
                </p>
                <div className={`flex items-center justify-end space-x-1 text-sm ${getTrendColor(change)}`}>
                  {getTrendIcon(change)}
                  <span>{Math.abs(change).toFixed(2)}%</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <p className="text-xs text-gray-400 dark:text-gray-500 mt-4 text-center">
        * Rates are indicative and may vary from actual market rates
      </p>
    </div>
  )
}

export default ExchangeRates
