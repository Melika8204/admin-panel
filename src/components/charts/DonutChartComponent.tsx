"use client";
import React from "react";
import { useLiveData } from "@/src/features/dashboard/hooks/useLiveData";
import { PieChart, Pie, Tooltip, Cell, ResponsiveContainer } from "recharts";

const COLORS = ["#06b6d4", "#facc15", "#f472b6", "#34d399"];

export const DonutChartComponent = () => {
  const { donutData } = useLiveData();
  return (
    <div className="bg-[#0d1117] p-4 rounded-xl">
      <h3 className="text-white mb-2">Donut Chart</h3>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={donutData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            fill="#8884d8"
            label
          >
            {donutData.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
