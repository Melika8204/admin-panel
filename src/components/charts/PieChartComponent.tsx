"use client";

import { FC } from "react";
import { useLiveData } from "@/src/features/dashboard/hooks/useLiveData";
import { PieChart, Pie, Tooltip, Cell, ResponsiveContainer } from "recharts";

const COLORS = ["#0bc5ea", "#f56565"];

export const PieChartComponent: FC = () => {
  const { pieData } = useLiveData();

  return (
    <div className="bg-[#0d1117] p-4 rounded-2xl border border-white/10">
      <h3 className="text-sm text-slate-400 mb-2">کاربران با پست کمتر/بیشتر</h3>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60} fill="#0bc5ea" label>
            {pieData.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
