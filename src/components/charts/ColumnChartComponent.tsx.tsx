"use client";
import React from "react";
import { Bar } from "recharts";
import { useLiveData } from "@/src/features/dashboard/hooks/useLiveData";
import { ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, BarChart } from "recharts";

export const ColumnChartComponent = () => {
  const { columnData } = useLiveData();
  return (
    <div className="bg-[#0d1117] p-4 rounded-xl">
      <h3 className="text-white mb-2">Column Chart</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={columnData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2c2c2c"/>
          <XAxis dataKey="name" stroke="#ccc"/>
          <YAxis stroke="#ccc"/>
          <Tooltip />
          <Bar dataKey="value" fill="#06b6d4" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
