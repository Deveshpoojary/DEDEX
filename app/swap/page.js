import SwapInterface from "../components/SwapInterface"
import AnimatedBackground from "../components/AnimatedBackground"

export default function SwapPage() {
  return (
    <div className="relative min-h-screen pixel-grid overflow-x-hidden">
      <AnimatedBackground />
      <div className="relative z-10 max-w-2xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-white bg-clip-text text-transparent pixel-font mb-2 animate-pixel-pulse">
            TOKEN SWAP
          </h1>
          <p className="text-orange-300 pixel-font">EXCHANGE YOUR CRYPTO INSTANTLY</p>
          <div className="mt-4 w-24 h-1 bg-gradient-to-r from-orange-500 to-white mx-auto"></div>
        </div>
        <SwapInterface />
      </div>
    </div>
  )
}