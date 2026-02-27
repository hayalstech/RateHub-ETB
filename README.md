# RateHub ETB

A responsive web application for converting Ethiopian Birr (ETB) to major world currencies (USD, EUR, GBP) and viewing historical exchange rate trends.

## Features

### Currency Conversion
- Convert between ETB, USD, EUR, and GBP
- Real-time exchange rate updates
- Input validation for numeric values
- One-click currency swap
- Save favorite currency pairs to localStorage

### Historical Charts
- View exchange rate trends over 7, 30, and 90 days
- Interactive Chart.js line charts
- Tooltips showing exact values for each day
- Export charts as PNG

### Live Exchange Rates
- Fetches live data from ExchangeRate API
- Displays current rates with trend indicators
- Auto-refresh every 15 minutes
- Graceful error handling with fallback rates

### UI/UX
- Mobile-first responsive design
- Dark/Light mode toggle
- Clean card-based interface
- Loading states and smooth animations

## Tech Stack

- **Frontend**: React.js 19 (functional components + hooks)
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 4
- **Charts**: Chart.js + react-chartjs-2
- **Icons**: Lucide React
- **API**: ExchangeRate-API

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd ratehub-etb
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
ratehub-etb/
├── src/
│   ├── components/
│   │   ├── CurrencyConverter.jsx
│   │   ├── HistoricalChart.jsx
│   │   ├── ExchangeRates.jsx
│   │   └── Favorites.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## API Information

The app uses the free tier of ExchangeRate-API which provides:
- Current exchange rates updated daily
- No API key required for basic usage
- Fallback rates if API is unavailable

For historical data, the app simulates realistic daily fluctuations based on current rates since most free APIs don't offer historical endpoints.

## Features in Detail

### Dark/Light Mode
- Toggle button in the header
- Preference saved to localStorage
- Smooth transitions between modes

### Favorites
- Heart icon in converter to add/remove favorites
- Favorites persist in localStorage
- Quick view of favorite pair rates
- One-click delete from favorites list

### Chart Export
- Click "Export as PNG" below the chart
- Image downloads with filename pattern: `etb-exchange-rates-{period}days.png`

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## License

ISC

## Author

Created for Ethiopian Birr exchange rate tracking and conversion.
