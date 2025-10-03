'use client'
import { useState } from 'react'
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { Wallet } from "lucide-react"
import WalletConnect from './WalletConnect'

const navItems = [
  { name: "DASHBOARD", path: "/" },
  { name: "SWAP", path: "/swap" },
  { name: "ACCOUNT", path: "/account" },
  { name: "ASSETS", path: "/assets" },
]

export default function Navigation() {
  const pathname = usePathname()
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false)

  return (
    <>
      <header className="bg-black/90 backdrop-blur-sm border-b border-orange-500/30 py-4 sticky top-0 z-40">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 via-white to-orange-400 bg-clip-text text-transparent pixel-font">
              DEDEX
            </h1>
            <nav>
              <ul className="flex space-x-6">
                {navItems.map((item) => (
                  <li key={item.path}>
                    <Link href={item.path} className="relative pixel-font font-bold text-gray-300 hover:text-orange-500 transition-colors">
                      {item.name}
                      {pathname === item.path && (
                        <motion.div
                          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 to-white"
                          layoutId="underline"
                        />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <motion.button 
            onClick={() => setIsWalletModalOpen(true)}
            className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-white text-black px-4 py-2 pixel-font font-bold hover:from-orange-600 hover:to-gray-100 transition-all border-2 border-orange-500 animate-pixel-glow"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Wallet size={20} />
            <span>CONNECT WALLET</span>
          </motion.button>
        </div>
      </header>
      
      <WalletConnect 
        isOpen={isWalletModalOpen} 
        onClose={() => setIsWalletModalOpen(false)} 
      />
    </>
  )
}

