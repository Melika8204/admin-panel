"use client";

import { FC } from "react";
import { useLiveData } from "@/src/features/dashboard/hooks/useLiveData";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export const LineChartComponent: FC = () => {
  const { lineData } = useLiveData();


  return (
    <div className="bg-[#0d1117] p-4 rounded-2xl border border-white/10">
      <h3 className="text-sm text-slate-400 mb-2">تعداد کامنت‌ها بر اساس پست</h3>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={lineData}>
          <XAxis dataKey="name" stroke="#8884d8" />
          <YAxis stroke="#8884d8" />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#0bc5ea" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
