// Exchange Rate API Service
// Using exchangerate-api.com (free tier available)

const API_BASE_URL = 'https://api.exchangerate-api.com/v4/latest'

// Fallback rates for when API is unavailable (approximate values)
const FALLBACK_RATES = {
  ETB: 57.5,
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
}

export async function fetchExchangeRates() {
  try {
    // Try to fetch ETB rates first
    const response = await fetch(`${API_BASE_URL}/ETB`)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    
    // Return rates with ETB as base
    return {
      ETB: 1,
      USD: data.rates.USD || 0,
      EUR: data.rates.EUR || 0,
      GBP: data.rates.GBP || 0,
    }
  } catch (error) {
    console.warn('Failed to fetch live rates, using fallback:', error)
    return FALLBACK_RATES
  }
}

export async function fetchHistoricalRates(days = 30) {
  // For a free API without historical data, we'll simulate historical data
  // based on current rates with some realistic variations
  const currentRates = await fetchExchangeRates()
  
  const historicalData = []
  const today = new Date()
  
  // Generate mock historical data with realistic variations
  for (let i = days; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    
    // Simulate realistic daily fluctuations (±0.5% to ±2%)
    const randomFactor = () => 1 + (Math.random() * 0.04 - 0.02)
    
    historicalData.push({
      date: date.toISOString().split('T')[0],
      rates: {
        ETB: 1,
        USD: currentRates.USD * randomFactor(),
        EUR: currentRates.EUR * randomFactor(),
        GBP: currentRates.GBP * randomFactor(),
      }
    })
  }
  
  return historicalData
}

// Alternative: Use a different API endpoint for actual historical data
export async function fetchHistoricalRatesFromAlternative(days = 30) {
  try {
    // This is a placeholder for an actual historical data API
    // Many free APIs don't offer historical data, so we use the simulation above
    return fetchHistoricalRates(days)
  } catch (error) {
    console.error('Failed to fetch historical rates:', error)
    return fetchHistoricalRates(days) // Fallback to simulation
  }
}
