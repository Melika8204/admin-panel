"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

interface GoldData {
  time: string;
  price: number;
}

export const GoldPriceChart = () => {
  const [data, setData] = useState<GoldData[]>([]);

  const fetchGold = async () => {
    try {
      const res = await axios.get("https://www.goldapi.io/api/XAU/USD", {
        headers: { "x-access-token": "YOUR_API_KEY" },
      });

      const now = new Date();
      const newPoint: GoldData = {
        time: now.toLocaleTimeString(),
        price: res.data.price,
      };

      setData(prev => [...prev.slice(-19), newPoint]); // فقط 20 مقدار آخر
    } catch (err) {
      console.error("Error fetching gold price:", err);
    }
  };

  useEffect(() => {
    fetchGold(); // بار اول
    const interval = setInterval(fetchGold, 10000); // هر 10 ثانیه
    return () => clearInterval(interval);
  }, []);

  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#444" />
        <XAxis dataKey="time" stroke="#8884d8" />
        <YAxis stroke="#8884d8" domain={['auto', 'auto']} />
        <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
        <Line
          type="monotone"
          dataKey="price"
          stroke="#FFD700"
          strokeWidth={2}
          dot={{ r: 2 }}
          isAnimationActive={true}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};
