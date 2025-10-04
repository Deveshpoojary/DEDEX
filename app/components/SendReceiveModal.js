'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, Download, AlertTriangle } from 'lucide-react'
import Web3Service from './Web3Service'

export default function SendReceiveModal({ isOpen, action, holdings, onClose }) {
  const [selectedCrypto, setSelectedCrypto] = useState('')
  const [amount, setAmount] = useState('')
  const [address, setAddress] = useState('')
  const [network, setNetwork] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  const networks = {
    'ETH': ['Ethereum', 'Polygon', 'Arbitrum', 'Optimism'],
    'BTC': ['Bitcoin', 'Lightning Network'],
    'SOL': ['Solana'],
    'USDC': ['Ethereum', 'Polygon', 'Solana', 'Arbitrum']
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsProcessing(true)
    
    try {
      if (action === 'send') {
        let txHash
        
        if (selectedCrypto === 'ETH') {
          const result = await Web3Service.sendEthereum(address, parseFloat(amount))
          txHash = result.hash
        } else if (selectedCrypto === 'SOL') {
          const result = await Web3Service.sendSolana(address, parseFloat(amount))
          txHash = result.signature
        } else if (selectedCrypto === 'USDC') {
          const usdcAddress = '0xA0b86a33E6441b8C4505B8C4505B8C4505B8C4505'
          const result = await Web3Service.sendERC20Token(usdcAddress, address, parseFloat(amount), 6)
          txHash = result.hash
        }
        
        alert(`Transaction sent! Hash: ${txHash}`)
      } else {
        navigator.clipboard.writeText(selectedHolding?.address)
        alert('Address copied to clipboard!')
      }
      
      onClose()
      resetForm()
    } catch (error) {
      console.error('Transaction failed:', error)
      alert(`Transaction failed: ${error.message}`)
    } finally {
      setIsProcessing(false)
    }
  }

  const resetForm = () => {
    setSelectedCrypto('')
    setAmount('')
    setAddress('')
    setNetwork('')
  }

  const selectedHolding = holdings.find(h => h.symbol === selectedCrypto)

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-black border-2 border-orange-400 p-6 max-w-md w-full relative overflow-hidden"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-white"></div>
          
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-2">
              {action === 'send' ? <Send className="w-6 h-6 text-orange-400" /> : <Download className="w-6 h-6 text-orange-400" />}
              <h2 className="text-2xl font-bold pixel-font text-orange-400">
                {action === 'send' ? 'SEND CRYPTO' : 'RECEIVE CRYPTO'}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 bg-orange-400/20 border border-orange-400 hover:bg-orange-400/30 transition-colors"
            >
              <X className="w-5 h-5 text-orange-400" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Crypto Selection */}
            <div>
              <label className="block text-orange-400 pixel-font font-bold mb-2">SELECT CRYPTO</label>
              <select
                value={selectedCrypto}
                onChange={(e) => {
                  setSelectedCrypto(e.target.value)
                  setNetwork('')
                }}
                className="w-full bg-black border-2 border-orange-400/30 text-white pixel-font p-3 focus:border-orange-400 focus:outline-none"
                required
              >
                <option value="">Choose cryptocurrency</option>
                {holdings.map(holding => (
                  <option key={holding.symbol} value={holding.symbol}>
                    {holding.name} ({holding.symbol})
                  </option>
                ))}
              </select>
            </div>

            {/* Network Selection */}
            {selectedCrypto && (
              <div>
                <label className="block text-orange-400 pixel-font font-bold mb-2">NETWORK</label>
                <select
                  value={network}
                  onChange={(e) => setNetwork(e.target.value)}
                  className="w-full bg-black border-2 border-orange-400/30 text-white pixel-font p-3 focus:border-orange-400 focus:outline-none"
                  required
                >
                  <option value="">Choose network</option>
                  {networks[selectedCrypto]?.map(net => (
                    <option key={net} value={net}>{net}</option>
                  ))}
                </select>
              </div>
            )}

            {action === 'send' && (
              <>
                {/* Amount */}
                <div>
                  <label className="block text-orange-400 pixel-font font-bold mb-2">AMOUNT</label>
                  <div className="relative">
                    <input
                      type="number"
                      step="any"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full bg-black border-2 border-orange-400/30 text-white pixel-font p-3 focus:border-orange-400 focus:outline-none"
                      placeholder="0.00"
                      required
                    />
                    {selectedHolding && (
                      <div className="absolute right-3 top-3 text-orange-300 pixel-font text-sm">
                        MAX: {selectedHolding.balance}
                      </div>
                    )}
                  </div>
                </div>

                {/* Recipient Address */}
                <div>
                  <label className="block text-orange-400 pixel-font font-bold mb-2">RECIPIENT ADDRESS</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-black border-2 border-orange-400/30 text-white pixel-font p-3 focus:border-orange-400 focus:outline-none font-mono text-sm"
                    placeholder="Enter wallet address"
                    required
                  />
                </div>
              </>
            )}

            {action === 'receive' && selectedCrypto && (
              <div className="bg-orange-400/10 border border-orange-400/30 p-4 rounded">
                <p className="text-orange-400 pixel-font font-bold mb-2">YOUR {selectedCrypto} ADDRESS:</p>
                <div className="bg-black p-3 border border-orange-400/30 rounded">
                  <p className="text-white pixel-font font-mono text-sm break-all">
                    {selectedHolding?.address}
                  </p>
                </div>
                <p className="text-orange-300 pixel-font text-xs mt-2">
                  Share this address to receive {selectedCrypto} on {network} network
                </p>
              </div>
            )}

            {/* Gas Fee Warning */}
            {action === 'send' && selectedCrypto && (
              <div className="bg-yellow-500/10 border border-yellow-500/30 p-3 rounded flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-yellow-500" />
                <p className="text-yellow-500 pixel-font text-xs">
                  Network fee: ~$2-15 depending on network congestion
                </p>
              </div>
            )}

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isProcessing || (action === 'send' && (!selectedCrypto || !amount || !address || !network))}
              className={`w-full py-3 pixel-font font-bold transition-all flex items-center justify-center space-x-2 ${
                isProcessing || (action === 'send' && (!selectedCrypto || !amount || !address || !network))
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-orange-400 to-white text-black hover:from-orange-500 hover:to-gray-100'
              }`}
              whileHover={!isProcessing ? { scale: 1.02 } : {}}
              whileTap={!isProcessing ? { scale: 0.98 } : {}}
            >
              {isProcessing ? (
                <>
                  <motion.div
                    className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  <span>PROCESSING...</span>
                </>
              ) : (
                <>
                  {action === 'send' ? <Send className="w-5 h-5" /> : <Download className="w-5 h-5" />}
                  <span>{action === 'send' ? 'SEND CRYPTO' : 'COPY ADDRESS'}</span>
                </>
              )}
            </motion.button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}