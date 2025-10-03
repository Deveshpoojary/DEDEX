'use client'
import { useState, useEffect } from 'react'

export default function CryptoChart({ crypto }) {
  const [chartData, setChartData] = useState(null)
  const [timeframe, setTimeframe] = useState('7')

  useEffect(() => {
    if (crypto) {
      fetchChartData()
    }
  }, [crypto, timeframe])

  const fetchChartData = async () => {
    try {
      const response = await fetch(
        `https://api.coingecko.com/api/v3/coins/${crypto.id}/ohlc?vs_currency=usd&days=${timeframe}`
      )
      const data = await response.json()
      
      const candleData = data.map(candle => ({
        timestamp: candle[0],
        open: candle[1],
        high: candle[2],
        low: candle[3],
        close: candle[4],
        date: new Date(candle[0]).toLocaleDateString()
      }))

      setChartData(candleData)
    } catch (error) {
      console.error('Error fetching chart data:', error)
    }
  }

  const CandlestickChart = ({ data }) => {
    if (!data || data.length === 0) return null

    const maxPrice = Math.max(...data.map(d => d.high))
    const minPrice = Math.min(...data.map(d => d.low))
    const priceRange = maxPrice - minPrice
    const chartHeight = 300

    const getY = (price) => {
      return chartHeight - ((price - minPrice) / priceRange) * chartHeight
    }

    return (
      <div className="relative bg-black/50 border border-orange-400/30 p-4">
        <svg width="100%" height={chartHeight} className="overflow-visible">
          {data.map((candle, index) => {
            const x = (index / (data.length - 1)) * 100
            const isGreen = candle.close > candle.open
            const bodyTop = getY(Math.max(candle.open, candle.close))
            const bodyBottom = getY(Math.min(candle.open, candle.close))
            const bodyHeight = Math.max(bodyBottom - bodyTop, 2)
            
            return (
              <g key={index}>
                {/* Wick */}
                <line
                  x1={`${x}%`}
                  y1={getY(candle.high)}
                  x2={`${x}%`}
                  y2={getY(candle.low)}
                  stroke={isGreen ? '#22c55e' : '#ef4444'}
                  strokeWidth="1"
                />
                {/* Body */}
                <rect
                  x={`${x - 0.8}%`}
                  y={bodyTop}
                  width="1.6%"
                  height={bodyHeight}
                  fill={isGreen ? '#22c55e' : '#ef4444'}
                  stroke={isGreen ? '#22c55e' : '#ef4444'}
                />
              </g>
            )
          })}
        </svg>
        
        {/* Price labels */}
        <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-orange-400 pixel-font">
          <span>${maxPrice.toFixed(2)}</span>
          <span>${((maxPrice + minPrice) / 2).toFixed(2)}</span>
          <span>${minPrice.toFixed(2)}</span>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex space-x-2 mb-4">
        {['1', '7', '30', '90'].map((days) => (
          <button
            key={days}
            onClick={() => setTimeframe(days)}
            className={`px-4 py-2 pixel-font font-bold border-2 transition-all ${
              timeframe === days
                ? 'bg-orange-400 text-black border-orange-400'
                : 'bg-black text-orange-400 border-orange-400 hover:bg-orange-400/20'
            }`}
          >
            {days}D
          </button>
        ))}
      </div>
      
      <div className="h-96">
        {chartData ? (
          <CandlestickChart data={chartData} />
        ) : (
          <div className="flex items-center justify-center h-full bg-black/50 border border-orange-400/30">
            <div className="text-orange-400 pixel-font">LOADING CANDLESTICK DATA...</div>
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="bg-black/50 border border-orange-400/30 p-4">
          <p className="text-orange-400 pixel-font text-sm">CURRENT PRICE</p>
          <p className="text-white pixel-font font-bold text-xl">
            ${crypto?.current_price?.toLocaleString()}
          </p>
        </div>
        <div className="bg-black/50 border border-orange-400/30 p-4">
          <p className="text-orange-400 pixel-font text-sm">24H CHANGE</p>
          <p className={`pixel-font font-bold text-xl ${
            crypto?.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'
          }`}>
            {crypto?.price_change_percentage_24h?.toFixed(2)}%
          </p>
        </div>
      </div>
    </div>
  )
}