import { useState, useEffect } from 'react'
import { ArrowRightLeft, Heart } from 'lucide-react'

const currencies = [
  { code: 'ETB', name: 'Ethiopian Birr', flag: '🇪🇹' },
  { code: 'USD', name: 'US Dollar', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound', flag: '🇬🇧' },
]

function CurrencyConverter({ rates, loading }) {
  const [amount, setAmount] = useState(1000)
  const [fromCurrency, setFromCurrency] = useState('ETB')
  const [toCurrency, setToCurrency] = useState('USD')
  const [convertedAmount, setConvertedAmount] = useState(0)
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favoritePairs')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    if (rates && amount > 0) {
      const rate = getExchangeRate(fromCurrency, toCurrency)
      setConvertedAmount(amount * rate)
    }
  }, [amount, fromCurrency, toCurrency, rates])

  const getExchangeRate = (from, to) => {
    if (!rates) return 0
    if (from === to) return 1
    
    // Convert through USD as base
    const fromRate = from === 'USD' ? 1 : (1 / rates[from])
    const toRate = to === 'USD' ? 1 : rates[to]
    return fromRate * toRate
  }

  const handleSwap = () => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
  }

  const handleAmountChange = (e) => {
    const value = e.target.value
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setAmount(value === '' ? '' : parseFloat(value))
    }
  }

  const isFavorite = favorites.some(
    f => f.from === fromCurrency && f.to === toCurrency
  )

  const toggleFavorite = () => {
    const pair = { from: fromCurrency, to: toCurrency }
    let newFavorites
    if (isFavorite) {
      newFavorites = favorites.filter(
        f => !(f.from === fromCurrency && f.to === toCurrency)
      )
    } else {
      newFavorites = [...favorites, pair]
    }
    setFavorites(newFavorites)
    localStorage.setItem('favoritePairs', JSON.stringify(newFavorites))
  }

  const formatCurrency = (value, currency) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 4
    }).format(value)
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Currency Converter</h2>
        <button
          onClick={toggleFavorite}
          className={`p-2 rounded-lg transition-colors ${
            isFavorite 
              ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' 
              : 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="space-y-4">
        {/* Amount Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Amount
          </label>
          <input
            type="text"
            inputMode="decimal"
            value={amount}
            onChange={handleAmountChange}
            className="input-field"
            placeholder="Enter amount"
          />
        </div>

        {/* From Currency */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            From
          </label>
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
            className="select-field"
          >
            {currencies.map((currency) => (
              <option key={currency.code} value={currency.code}>
                {currency.flag} {currency.code} - {currency.name}
              </option>
            ))}
          </select>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <button
            onClick={handleSwap}
            className="p-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full transition-colors"
            title="Swap currencies"
          >
            <ArrowRightLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        {/* To Currency */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            To
          </label>
          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            className="select-field"
          >
            {currencies.map((currency) => (
              <option key={currency.code} value={currency.code}>
                {currency.flag} {currency.code} - {currency.name}
              </option>
            ))}
          </select>
        </div>

        {/* Result */}
        <div className="mt-6 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg border border-primary-200 dark:border-primary-800">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Converted Amount</p>
          <p className="text-2xl font-bold text-primary-700 dark:text-primary-400">
            {loading ? (
              <span className="animate-pulse">Loading...</span>
            ) : (
              formatCurrency(convertedAmount || 0, toCurrency)
            )}
          </p>
          {rates && (
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
              1 {fromCurrency} = {getExchangeRate(fromCurrency, toCurrency).toFixed(4)} {toCurrency}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default CurrencyConverter
