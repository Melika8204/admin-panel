"use client";

import { FC } from "react";
import { useLiveData } from "@/src/features/dashboard/hooks/useLiveData";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

export const BoxChartComponent: FC = () => {
  const { boxData } = useLiveData();

  return (
    <div className="bg-[#0d1117] p-4 rounded-2xl border border-white/10">
      <h3 className="text-sm text-slate-400 mb-2">نمونه داده‌های Box</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={boxData}>
          <XAxis dataKey="name" stroke="#8884d8"  />
          <YAxis stroke="#8884d8" />
          <Tooltip />
          <Bar dataKey="value" fill="#f6ad55" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
