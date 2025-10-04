"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { motion } from "framer-motion"

export default function TradingChart() {
  const [activeTab, setActiveTab] = useState("1D")

  return (
    <Card className="bg-gray-800 bg-opacity-50 backdrop-blur-md border-gray-700">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
          BTC/USDT
        </CardTitle>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-gray-700">
            {["1H", "1D", "1W", "1M"].map((tab) => (
              <TabsTrigger key={tab} value={tab} className="data-[state=active]:bg-gray-600">
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </CardHeader>
      <CardContent>
        <motion.div
          className="h-[400px] flex items-center justify-center text-gray-400"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Trading chart visualization goes here
        </motion.div>
      </CardContent>
    </Card>
  )
}

