"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { motion } from "framer-motion"

const assets = [
  { name: "Bitcoin", symbol: "BTC", balance: "0.5", value: "$15,000" },
  { name: "Ethereum", symbol: "ETH", balance: "2.0", value: "$4,000" },
  { name: "Tether", symbol: "USDT", balance: "1000", value: "$1,000" },
]

export default function AssetOverview() {
  return (
    <Card className="bg-gray-800 bg-opacity-50 backdrop-blur-md border-gray-700">
      <CardHeader>
        <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
          Your Assets
        </CardTitle>
      </CardHeader>
      <CardContent>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-gray-300">Asset</TableHead>
                <TableHead className="text-gray-300">Balance</TableHead>
                <TableHead className="text-gray-300">Value</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assets.map((asset, index) => (
                <motion.tr
                  key={asset.symbol}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <TableCell className="font-medium">
                    {asset.name} ({asset.symbol})
                  </TableCell>
                  <TableCell>{asset.balance}</TableCell>
                  <TableCell>{asset.value}</TableCell>
                </motion.tr>
              ))}
            </TableBody>
          </Table>
        </motion.div>
      </CardContent>
    </Card>
  )
}

