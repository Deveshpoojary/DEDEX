'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TrendingUp, TrendingDown, BarChart3, X } from 'lucide-react'
import Link from 'next/link'
import CryptoChart from './CryptoChart'

export default function CryptoList() {
  const [cryptos, setCryptos] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCrypto, setSelectedCrypto] = useState(null)

  useEffect(() => {
    fetchCryptos()
  }, [])

  const fetchCryptos = async () => {
    try {
      const response = await fetch('/api/crypto')
      const data = await response.json()
      setCryptos(data)
    } catch (error) {
      console.error('Error fetching crypto data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <motion.div
          className="w-8 h-8 border-2 border-orange-400 border-t-transparent rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold pixel-font text-orange-400">MARKET OVERVIEW</h2>
        <Link href="/swap">
          <motion.button
            className="px-6 py-3 bg-gradient-to-r from-orange-400 to-white text-black rounded pixel-font font-bold hover:from-orange-500 hover:to-gray-100 transition-all border-2 border-orange-400 shadow-lg shadow-orange-400/30"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            SWAP TOKENS
          </motion.button>
        </Link>
      </div>

      <div className="grid gap-4">
        {cryptos.map((crypto, index) => (
          <motion.div
            key={crypto.id}
            className="bg-gradient-to-br from-gray-900/95 to-black/95 backdrop-blur-sm border-2 border-orange-400/40 p-6 hover:border-orange-400 hover:shadow-lg hover:shadow-orange-500/20 transition-all cursor-pointer relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => setSelectedCrypto(crypto)}
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 via-orange-300 to-white"></div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <img 
                    src={crypto.image} 
                    alt={crypto.name}
                    className="w-12 h-12 rounded-lg border-2 border-orange-400/60 shadow-lg"
                  />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-400 rounded-full animate-pulse"></div>
                </div>
                <div>
                  <h3 className="text-xl font-bold pixel-font text-white">{crypto.name}</h3>
                  <p className="text-orange-300 pixel-font text-sm">{crypto.symbol.toUpperCase()}</p>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-2xl font-bold pixel-font text-white">
                  ${crypto.current_price?.toLocaleString()}
                </p>
                <div className={`flex items-center space-x-1 ${
                  crypto.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'
                }`}>
                  {crypto.price_change_percentage_24h >= 0 ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  <span className="pixel-font font-bold">
                    {Math.abs(crypto.price_change_percentage_24h)?.toFixed(2)}%
                  </span>
                </div>
              </div>
              
              <motion.div
                className="ml-4 p-2 bg-orange-400/20 border border-orange-400/60 hover:bg-orange-400/30 rounded"
                whileHover={{ scale: 1.1 }}
              >
                <BarChart3 className="w-5 h-5 text-orange-400" />
              </motion.div>
            </div>
            
            <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
              <div className="bg-black/60 p-3 border border-orange-400/30 rounded">
                <p className="text-orange-300 pixel-font text-xs mb-1">MARKET CAP</p>
                <p className="font-bold pixel-font text-white">${(crypto.market_cap / 1e9).toFixed(2)}B</p>
              </div>
              <div className="bg-black/60 p-3 border border-orange-400/30 rounded">
                <p className="text-orange-300 pixel-font text-xs mb-1">VOLUME 24H</p>
                <p className="font-bold pixel-font text-white">${(crypto.total_volume / 1e9).toFixed(2)}B</p>
              </div>
              <div className="bg-black/60 p-3 border border-orange-400/30 rounded">
                <p className="text-orange-300 pixel-font text-xs mb-1">SUPPLY</p>
                <p className="font-bold pixel-font text-white">{(crypto.circulating_supply / 1e6).toFixed(2)}M</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Chart Modal */}
      <AnimatePresence>
        {selectedCrypto && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCrypto(null)}
          >
            <motion.div
              className="bg-black border-2 border-orange-500 p-6 max-w-4xl w-full max-h-[80vh] overflow-auto pixel-border"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center space-x-4">
                  <img src={selectedCrypto.image} alt={selectedCrypto.name} className="w-8 h-8" />
                  <h2 className="text-2xl font-bold pixel-font text-orange-500">
                    {selectedCrypto.name} CHART
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedCrypto(null)}
                  className="p-2 bg-orange-500/20 border border-orange-500 hover:bg-orange-500/30 transition-colors"
                >
                  <X className="w-5 h-5 text-orange-500" />
                </button>
              </div>
              <CryptoChart crypto={selectedCrypto} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}