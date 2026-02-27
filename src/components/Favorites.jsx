import { useState, useEffect } from 'react'
import { Heart, Trash2, ArrowRight } from 'lucide-react'

function Favorites({ rates }) {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favoritePairs')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    const saved = localStorage.getItem('favoritePairs')
    if (saved) {
      setFavorites(JSON.parse(saved))
    }
  }, [])

  const removeFavorite = (from, to) => {
    const newFavorites = favorites.filter(
      f => !(f.from === from && f.to === to)
    )
    setFavorites(newFavorites)
    localStorage.setItem('favoritePairs', JSON.stringify(newFavorites))
  }

  const getExchangeRate = (from, to) => {
    if (!rates) return 0
    if (from === to) return 1
    
    const fromRate = from === 'USD' ? 1 : (1 / rates[from])
    const toRate = to === 'USD' ? 1 : rates[to]
    return fromRate * toRate
  }

  const formatRate = (value) => {
    return value.toFixed(4)
  }

  if (favorites.length === 0) {
    return (
      <div className="card">
        <div className="flex items-center space-x-2 mb-4">
          <Heart className="w-5 h-5 text-primary-600 dark:text-primary-400" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Favorite Pairs</h2>
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
          No favorite pairs yet. Click the heart icon in the converter to add favorites!
        </p>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-4">
        <Heart className="w-5 h-5 text-primary-600 dark:text-primary-400 fill-current" />
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Favorite Pairs</h2>
      </div>

      <div className="space-y-2">
        {favorites.map((pair, index) => {
          const rate = getExchangeRate(pair.from, pair.to)
          
          return (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg group"
            >
              <div className="flex items-center space-x-2">
                <span className="font-medium text-gray-900 dark:text-white">{pair.from}</span>
                <ArrowRight className="w-4 h-4 text-gray-400" />
                <span className="font-medium text-gray-900 dark:text-white">{pair.to}</span>
              </div>
              <div className="flex items-center space-x-3">
                {rates ? (
                  <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
                    {formatRate(rate)}
                  </span>
                ) : (
                  <span className="text-sm text-gray-400">--</span>
                )}
                <button
                  onClick={() => removeFavorite(pair.from, pair.to)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 transition-all"
                  title="Remove from favorites"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Favorites
