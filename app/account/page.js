import AccountDashboard from "../components/AccountDashboard"
import AnimatedBackground from "../components/AnimatedBackground"

export default function AccountPage() {
  return (
    <div className="relative min-h-screen pixel-grid overflow-x-hidden">
      <AnimatedBackground />
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-white bg-clip-text text-transparent pixel-font mb-2 animate-pixel-pulse">
            MY ACCOUNT
          </h1>
          <p className="text-orange-200 pixel-font">MANAGE YOUR CRYPTO PORTFOLIO</p>
          <div className="mt-4 w-24 h-1 bg-gradient-to-r from-orange-400 to-white mx-auto"></div>
        </div>
        <AccountDashboard />
      </div>
    </div>
  )
}