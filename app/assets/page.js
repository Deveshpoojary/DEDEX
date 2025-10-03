import AssetOverview from "../components/AssetOverview"
import RecentTransactions from "../components/RecentTransactions"

export default function AssetsPage() {
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold">Your Assets</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <AssetOverview />
        <RecentTransactions />
      </div>
    </div>
  )
}

