'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Send, Download, Eye, EyeOff, Copy, RefreshCw } from 'lucide-react'
import SendReceiveModal from './SendReceiveModal'
import Web3Service from './Web3Service'

export default function AccountDashboard() {
  const [balanceVisible, setBalanceVisible] = useState(true)
  const [selectedAction, setSelectedAction] = useState(null)
  const [connectedWallet, setConnectedWallet] = useState(null)
  const [loading, setLoading] = useState(false)
  const [holdings, setHoldings] = useState([
    { symbol: 'ETH', name: 'Ethereum', balance: 0, value: 0, network: 'Ethereum', address: '' },
    { symbol: 'BTC', name: 'Bitcoin', balance: 0, value: 0, network: 'Bitcoin', address: '' },
    { symbol: 'SOL', name: 'Solana', balance: 0, value: 0, network: 'Solana', address: '' },
    { symbol: 'USDC', name: 'USD Coin', balance: 0, value: 0, network: 'Ethereum', address: '' },
  ])

  const totalValue = holdings.reduce((sum, holding) => sum + holding.value, 0)

  const connectWallet = async () => {
    try {
      setLoading(true)
      const ethSigner = await Web3Service.connectEthereum()
      const ethAddress = await ethSigner.getAddress()
      
      setConnectedWallet({ address: ethAddress, type: 'ethereum' })
      await fetchBalances(ethAddress)
    } catch (error) {
      console.error('Failed to connect wallet:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchBalances = async (address) => {
    try {
      setLoading(true)
      const ethBalance = await Web3Service.getEthereumBalance(address)
      const ethPrice = await fetchCryptoPrice('ethereum')
      
      const usdcAddress = '0xA0b86a33E6441b8C4505B8C4505B8C4505B8C4505'
      const usdcBalance = await Web3Service.getTokenBalance(usdcAddress, address, 6)
      
      setHoldings(prev => prev.map(holding => {
        if (holding.symbol === 'ETH') {
          return { ...holding, balance: parseFloat(ethBalance), value: parseFloat(ethBalance) * ethPrice, address }
        }
        if (holding.symbol === 'USDC') {
          return { ...holding, balance: parseFloat(usdcBalance), value: parseFloat(usdcBalance), address }
        }
        return holding
      }))
    } catch (error) {
      console.error('Failed to fetch balances:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchCryptoPrice = async (coinId) => {
    try {
      const response = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${coinId}&vs_currencies=usd`)
      const data = await response.json()
      return data[coinId]?.usd || 0
    } catch (error) {
      return 0
    }
  }

  return (
    <div className="space-y-8">
      {/* Portfolio Overview */}
      <div className="bg-gradient-to-br from-gray-900/95 to-black/95 border-2 border-orange-400/40 p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-white"></div>
        
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold pixel-font text-orange-400">PORTFOLIO BALANCE</h2>
          <button
            onClick={() => setBalanceVisible(!balanceVisible)}
            className="p-2 bg-orange-400/20 border border-orange-400/60 hover:bg-orange-400/30 rounded"
          >
            {balanceVisible ? <Eye className="w-5 h-5 text-orange-400" /> : <EyeOff className="w-5 h-5 text-orange-400" />}
          </button>
        </div>

        <div className="text-center mb-8">
          <p className="text-4xl font-bold pixel-font text-white mb-2">
            {balanceVisible ? `$${totalValue.toLocaleString()}` : '••••••'}
          </p>
          <p className="text-orange-300 pixel-font">TOTAL PORTFOLIO VALUE</p>
        </div>

        {!connectedWallet ? (
          <motion.button
            onClick={connectWallet}
            disabled={loading}
            className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-orange-400 to-white text-black py-3 px-6 pixel-font font-bold hover:from-orange-500 hover:to-gray-100 transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {loading ? (
              <motion.div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full" animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }} />
            ) : (
              <span>CONNECT WALLET</span>
            )}
          </motion.button>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            <motion.button
              onClick={() => setSelectedAction('send')}
              className="flex items-center justify-center space-x-2 bg-gradient-to-r from-orange-400 to-white text-black py-3 px-4 pixel-font font-bold hover:from-orange-500 hover:to-gray-100 transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Send className="w-4 h-4" />
              <span>SEND</span>
            </motion.button>
            
            <motion.button
              onClick={() => setSelectedAction('receive')}
              className="flex items-center justify-center space-x-2 bg-black border-2 border-orange-400 text-orange-400 py-3 px-4 pixel-font font-bold hover:bg-orange-400/10 transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Download className="w-4 h-4" />
              <span>RECEIVE</span>
            </motion.button>
            
            <motion.button
              onClick={() => fetchBalances(connectedWallet.address)}
              disabled={loading}
              className="flex items-center justify-center space-x-2 bg-black border-2 border-orange-400 text-orange-400 py-3 px-4 pixel-font font-bold hover:bg-orange-400/10 transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </motion.button>
          </div>
        )}
      </div>

      {/* Holdings */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold pixel-font text-orange-400">CRYPTO HOLDINGS</h3>
        
        {holdings.map((holding, index) => (
          <motion.div
            key={holding.symbol}
            className="bg-gradient-to-br from-gray-900/95 to-black/95 border-2 border-orange-400/40 p-4 hover:border-orange-400 transition-all relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-white"></div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-orange-400/20 border border-orange-400/60 rounded flex items-center justify-center">
                  <span className="pixel-font font-bold text-orange-400">{holding.symbol}</span>
                </div>
                <div>
                  <h4 className="text-lg font-bold pixel-font text-white">{holding.name}</h4>
                  <p className="text-orange-300 pixel-font text-sm">{holding.network} Network</p>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-xl font-bold pixel-font text-white">
                  {balanceVisible ? holding.balance : '••••'} {holding.symbol}
                </p>
                <p className="text-orange-300 pixel-font">
                  {balanceVisible ? `$${holding.value.toLocaleString()}` : '••••'}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between bg-black/60 p-2 border border-orange-400/30 rounded">
              <span className="text-orange-300 pixel-font text-xs">ADDRESS:</span>
              <div className="flex items-center space-x-2">
                <span className="text-white pixel-font text-xs font-mono">
                  {holding.address.slice(0, 8)}...{holding.address.slice(-6)}
                </span>
                <button
                  onClick={() => navigator.clipboard.writeText(holding.address)}
                  className="p-1 hover:bg-orange-400/20 rounded"
                >
                  <Copy className="w-3 h-3 text-orange-400" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Send/Receive Modal */}
      <SendReceiveModal
        isOpen={selectedAction !== null}
        action={selectedAction}
        holdings={holdings}
        onClose={() => setSelectedAction(null)}
      />
    </div>
  )
}