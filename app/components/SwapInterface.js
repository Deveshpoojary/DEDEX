'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpDown, Zap, Settings } from 'lucide-react'

export default function SwapInterface() {
  const [fromToken, setFromToken] = useState('ETH')
  const [toToken, setToToken] = useState('USDC')
  const [fromAmount, setFromAmount] = useState('')
  const [toAmount, setToAmount] = useState('')
  const [cryptos, setCryptos] = useState([])
  const [slippage, setSlippage] = useState('0.5')
  const [isSwapping, setIsSwapping] = useState(false)

  useEffect(() => {
    fetchCryptos()
  }, [])

  const fetchCryptos = async () => {
    try {
      const response = await fetch('/api/crypto')
      const data = await response.json()
      setCryptos(data.slice(0, 10))
    } catch (error) {
      console.error('Error fetching crypto data:', error)
    }
  }

  const handleSwap = () => {
    const tempToken = fromToken
    const tempAmount = fromAmount
    setFromToken(toToken)
    setToToken(tempToken)
    setFromAmount(toAmount)
    setToAmount(tempAmount)
  }

  const calculateToAmount = (amount) => {
    if (!amount || !cryptos.length) return ''
    const fromPrice = cryptos.find(c => c.symbol.toUpperCase() === fromToken)?.current_price || 1
    const toPrice = cryptos.find(c => c.symbol.toUpperCase() === toToken)?.current_price || 1
    return ((parseFloat(amount) * fromPrice) / toPrice).toFixed(6)
  }

  const handleFromAmountChange = (value) => {
    setFromAmount(value)
    setToAmount(calculateToAmount(value))
  }

  const executeSwap = async () => {
    setIsSwapping(true)
    // Simulate swap transaction
    await new Promise(resolve => setTimeout(resolve, 3000))
    setIsSwapping(false)
    alert('Swap completed! (This is a demo)')
  }

  const tokenOptions = cryptos.length ? cryptos : [
    { symbol: 'ETH', name: 'Ethereum', current_price: 2500, image: '/eth.png' },
    { symbol: 'BTC', name: 'Bitcoin', current_price: 45000, image: '/btc.png' },
    { symbol: 'USDC', name: 'USD Coin', current_price: 1, image: '/usdc.png' },
  ]

  return (
    <motion.div
      className="bg-black/90 backdrop-blur-sm border-2 border-orange-500/30 p-8 shadow-2xl pixel-border relative overflow-hidden"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 to-white"></div>
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl pixel-font font-bold text-orange-500">TOKEN SWAP</h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm pixel-font text-gray-400">SLIPPAGE:</span>
          <select 
            value={slippage} 
            onChange={(e) => setSlippage(e.target.value)}
            className="bg-black border border-orange-500/30 text-orange-500 pixel-font text-sm p-1"
          >
            <option value="0.1">0.1%</option>
            <option value="0.5">0.5%</option>
            <option value="1.0">1.0%</option>
          </select>
        </div>
      </div>

      {/* From Token */}
      <div className="space-y-3 mb-6">
        <label className="text-orange-400 pixel-font font-bold">FROM</label>
        <div className="bg-gray-900/50 border-2 border-orange-500/30 p-4">
          <div className="flex justify-between items-center mb-3">
            <select
              value={fromToken}
              onChange={(e) => setFromToken(e.target.value)}
              className="bg-transparent text-white pixel-font font-bold text-lg focus:outline-none cursor-pointer"
            >
              {tokenOptions.map((token) => (
                <option key={token.symbol} value={token.symbol.toUpperCase()} className="bg-black">
                  {token.symbol.toUpperCase()}
                </option>
              ))}
            </select>
            <div className="text-right">
              <p className="text-gray-400 text-sm pixel-font">BALANCE: 0.00</p>
            </div>
          </div>
          <input
            type="number"
            placeholder="0.0"
            value={fromAmount}
            onChange={(e) => handleFromAmountChange(e.target.value)}
            className="w-full bg-transparent text-white text-2xl pixel-font font-bold focus:outline-none placeholder-gray-500"
          />
        </div>
      </div>

      {/* Swap Button */}
      <div className="flex justify-center mb-6">
        <motion.button
          onClick={handleSwap}
          className="bg-gradient-to-r from-orange-500 to-white text-black p-3 border-2 border-orange-500 hover:from-orange-600 hover:to-gray-100 transition-all"
          whileHover={{ scale: 1.1, rotate: 180 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowUpDown className="w-6 h-6" />
        </motion.button>
      </div>

      {/* To Token */}
      <div className="space-y-3 mb-8">
        <label className="text-orange-400 pixel-font font-bold">TO</label>
        <div className="bg-gray-900/50 border-2 border-orange-500/30 p-4">
          <div className="flex justify-between items-center mb-3">
            <select
              value={toToken}
              onChange={(e) => setToToken(e.target.value)}
              className="bg-transparent text-white pixel-font font-bold text-lg focus:outline-none cursor-pointer"
            >
              {tokenOptions.map((token) => (
                <option key={token.symbol} value={token.symbol.toUpperCase()} className="bg-black">
                  {token.symbol.toUpperCase()}
                </option>
              ))}
            </select>
            <div className="text-right">
              <p className="text-gray-400 text-sm pixel-font">BALANCE: 0.00</p>
            </div>
          </div>
          <input
            type="number"
            placeholder="0.0"
            value={toAmount}
            readOnly
            className="w-full bg-transparent text-white text-2xl pixel-font font-bold focus:outline-none placeholder-gray-500"
          />
        </div>
      </div>

      {/* Exchange Rate & Info */}
      {fromAmount && (
        <div className="space-y-3 mb-6">
          <div className="bg-black/50 border border-orange-500/20 p-3">
            <p className="text-gray-300 pixel-font text-sm">
              1 {fromToken} = {calculateToAmount('1')} {toToken}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-black/50 border border-orange-500/20 p-2">
              <p className="text-orange-400 pixel-font">GAS FEE</p>
              <p className="text-white pixel-font">~$5.20</p>
            </div>
            <div className="bg-black/50 border border-orange-500/20 p-2">
              <p className="text-orange-400 pixel-font">ROUTE</p>
              <p className="text-white pixel-font">{fromToken} → {toToken}</p>
            </div>
          </div>
        </div>
      )}

      {/* Swap Button */}
      <motion.button
        onClick={executeSwap}
        disabled={!fromAmount || isSwapping}
        className={`w-full py-4 pixel-font font-bold text-lg transition-all flex items-center justify-center space-x-2 border-2 ${
          !fromAmount || isSwapping
            ? 'bg-gray-600 text-gray-400 border-gray-600 cursor-not-allowed'
            : 'bg-gradient-to-r from-orange-500 to-white text-black border-orange-500 hover:from-orange-600 hover:to-gray-100 animate-pixel-glow'
        }`}
        whileHover={!fromAmount || isSwapping ? {} : { scale: 1.02 }}
        whileTap={!fromAmount || isSwapping ? {} : { scale: 0.98 }}
      >
        {isSwapping ? (
          <>
            <motion.div
              className="w-5 h-5 border-2 border-black border-t-transparent"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <span>SWAPPING...</span>
          </>
        ) : (
          <>
            <Zap className="w-5 h-5" />
            <span>EXECUTE SWAP</span>
          </>
        )}
      </motion.button>
    </motion.div>
  )
}

