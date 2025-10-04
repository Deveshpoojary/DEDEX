"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"

const transactions = [
  { id: 1, type: "Swap", amount: "0.1 ETH", for: "150 USDT", status: "Completed" },
  { id: 2, type: "Withdraw", amount: "500 USDT", for: "-", status: "Pending" },
  { id: 3, type: "Deposit", amount: "0.05 BTC", for: "-", status: "Completed" },
]

export default function RecentTransactions() {
  return (
    <Card className="bg-gray-800 bg-opacity-50 backdrop-blur-md border-gray-700">
      <CardHeader>
        <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
          Recent Transactions
        </CardTitle>
      </CardHeader>
      <CardContent>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-gray-300">Type</TableHead>
                <TableHead className="text-gray-300">Amount</TableHead>
                <TableHead className="text-gray-300">For</TableHead>
                <TableHead className="text-gray-300">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((tx, index) => (
                <motion.tr
                  key={tx.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <TableCell>{tx.type}</TableCell>
                  <TableCell>{tx.amount}</TableCell>
                  <TableCell>{tx.for}</TableCell>
                  <TableCell>
                    <Badge
                      variant={tx.status === "Completed" ? "default" : "secondary"}
                      className="bg-gradient-to-r from-green-400 to-blue-500"
                    >
                      {tx.status}
                    </Badge>
                  </TableCell>
                </motion.tr>
              ))}
            </TableBody>
          </Table>
        </motion.div>
      </CardContent>
    </Card>
  )
}

