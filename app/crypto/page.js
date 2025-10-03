"use client";
import { useEffect, useState } from "react";
import CryptoChart from "../components/CryptoChart";

export default function CryptoPage() {
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    fetch("/api/crypto")
      .then((res) => res.json())
      .then(setCoins)
      .catch(console.error);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Top 10 Cryptos</h1>
      <CryptoChart/>
      <ul className="space-y-2">
        {coins.map((coin) => (
          <li key={coin.id} className="border p-2 rounded-lg shadow">
            {coin.name} - ${coin.current_price}
          </li>
        ))}
      </ul>
    </div>
  );
}
