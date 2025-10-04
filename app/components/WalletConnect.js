'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Wallet, X, ExternalLink } from 'lucide-react'

export default function WalletConnect({ isOpen, onClose }) {
  const [selectedWallet, setSelectedWallet] = useState(null)
  const [isConnecting, setIsConnecting] = useState(false)
  const [connectedWallet, setConnectedWallet] = useState(null)

  const wallets = [
    {
      name: 'MetaMask',
      icon: '🦊',
      id: 'metamask',
      description: 'Connect using MetaMask wallet',
      available: typeof window !== 'undefined' && window.ethereum?.isMetaMask,
    },
    {
      name: 'Phantom',
      icon: '👻',
      id: 'phantom',
      description: 'Connect using Phantom wallet',
      available: typeof window !== 'undefined' && window.solana?.isPhantom,
    },
    {
      name: 'WalletConnect',
      icon: '🔗',
      id: 'walletconnect',
      description: 'Connect using WalletConnect',
      available: true,
    },
    {
      name: 'Coinbase Wallet',
      icon: '🔵',
      id: 'coinbase',
      description: 'Connect using Coinbase Wallet',
      available: typeof window !== 'undefined' && window.ethereum?.isCoinbaseWallet,
    },
  ]

  const connectWallet = async (walletId) => {
    setIsConnecting(true)
    setSelectedWallet(walletId)

    try {
      switch (walletId) {
        case 'metamask':
          if (window.ethereum?.isMetaMask) {
            const accounts = await window.ethereum.request({
              method: 'eth_requestAccounts',
            })
            setConnectedWallet({
              name: 'MetaMask',
              address: accounts[0],
              icon: '🦊',
            })
          }
          break
        
        case 'phantom':
          if (window.solana?.isPhantom) {
            const response = await window.solana.connect()
            setConnectedWallet({
              name: 'Phantom',
              address: response.publicKey.toString(),
              icon: '👻',
            })
          }
          break
        
        case 'walletconnect':
          // Simulate WalletConnect connection
          await new Promise(resolve => setTimeout(resolve, 2000))
          setConnectedWallet({
            name: 'WalletConnect',
            address: '0x' + Math.random().toString(16).substr(2, 40),
            icon: '🔗',
          })
          break
        
        case 'coinbase':
          if (window.ethereum?.isCoinbaseWallet) {
            const accounts = await window.ethereum.request({
              method: 'eth_requestAccounts',
            })
            setConnectedWallet({
              name: 'Coinbase Wallet',
              address: accounts[0],
              icon: '🔵',
            })
          }
          break
      }
      
      setTimeout(() => {
        onClose()
      }, 1000)
    } catch (error) {
      console.error('Wallet connection failed:', error)
    } finally {
      setIsConnecting(false)
      setSelectedWallet(null)
    }
  }

  const disconnectWallet = () => {
    setConnectedWallet(null)
  }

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
          className="bg-black border-2 border-orange-500 p-6 max-w-md w-full pixel-border"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold pixel-font text-orange-500">
              CONNECT WALLET
            </h2>
            <button
              onClick={onClose}
              className="p-2 bg-orange-500/20 border border-orange-500 hover:bg-orange-500/30 transition-colors"
            >
              <X className="w-5 h-5 text-orange-500" />
            </button>
          </div>

          {connectedWallet ? (
            <motion.div
              className="text-center space-y-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="text-4xl mb-2">{connectedWallet.icon}</div>
              <h3 className="text-xl pixel-font text-white">CONNECTED!</h3>
              <p className="text-orange-400 pixel-font">{connectedWallet.name}</p>
              <p className="text-sm text-gray-400 pixel-font break-all">
                {connectedWallet.address}
              </p>
              <button
                onClick={disconnectWallet}
                className="w-full py-3 bg-red-600 hover:bg-red-700 text-white pixel-font font-bold border-2 border-red-600 transition-colors"
              >
                DISCONNECT
              </button>
            </motion.div>
          ) : (
            <div className="space-y-3">
              {wallets.map((wallet) => (
                <motion.button
                  key={wallet.id}
                  onClick={() => connectWallet(wallet.id)}
                  disabled={!wallet.available || isConnecting}
                  className={`w-full p-4 border-2 transition-all flex items-center space-x-4 ${
                    wallet.available
                      ? 'border-orange-500/30 hover:border-orange-500 hover:bg-orange-500/10'
                      : 'border-gray-600 opacity-50 cursor-not-allowed'
                  } ${
                    selectedWallet === wallet.id && isConnecting
                      ? 'bg-orange-500/20 border-orange-500'
                      : ''
                  }`}
                  whileHover={wallet.available ? { scale: 1.02 } : {}}
                  whileTap={wallet.available ? { scale: 0.98 } : {}}
                >
                  <div className="text-2xl">{wallet.icon}</div>
                  <div className="flex-1 text-left">
                    <h3 className="pixel-font font-bold text-white">{wallet.name}</h3>
                    <p className="text-sm text-gray-400 pixel-font">{wallet.description}</p>
                  </div>
                  {selectedWallet === wallet.id && isConnecting && (
                    <motion.div
                      className="w-4 h-4 border-2 border-orange-500 border-t-transparent"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                  )}
                  {!wallet.available && (
                    <span className="text-xs text-gray-500 pixel-font">NOT AVAILABLE</span>
                  )}
                </motion.button>
              ))}
              
              <div className="mt-6 p-4 bg-orange-500/10 border border-orange-500/30">
                <p className="text-xs text-orange-400 pixel-font">
                  ⚠️ MAKE SURE YOU HAVE THE WALLET EXTENSION INSTALLED
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}