import CryptoList from "./components/CryptoList"
import AnimatedBackground from "./components/AnimatedBackground"

export default function Home() {
  return (
    <div className="relative min-h-screen pixel-grid overflow-x-hidden">
      <AnimatedBackground />
      <div className="relative z-10 space-y-8">
        <div className="text-center py-12">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-orange-400 via-white to-orange-300 bg-clip-text text-transparent mb-4 pixel-font animate-pixel-pulse">
            DEDEX
          </h1>
          <p className="text-xl text-orange-200 pixel-font">DECENTRALIZED EXCHANGE</p>
          <div className="mt-4 w-32 h-1 bg-gradient-to-r from-orange-400 to-white mx-auto"></div>
        </div>
        <CryptoList />
      </div>
    </div>
  )
}

