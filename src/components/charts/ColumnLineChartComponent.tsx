"use client";
import React from "react";
import { useLiveData } from "@/src/features/dashboard/hooks/useLiveData";
import { ResponsiveContainer, ComposedChart, XAxis, YAxis, CartesianGrid, Tooltip, Bar, Line } from "recharts";

export const ColumnLineChartComponent = () => {
  const { columnLineData } = useLiveData();
  return (
    <div className="bg-[#0d1117] p-4 rounded-xl">
      <h3 className="text-white mb-2">Column + Line Chart</h3>
      <ResponsiveContainer width="100%" height={250}>
        <ComposedChart data={columnLineData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2c2c2c"/>
          <XAxis dataKey="name" stroke="#ccc"/>
          <YAxis stroke="#ccc"/>
          <Tooltip />
          <Bar dataKey="column" fill="#06b6d4" />
          <Line type="monotone" dataKey="line" stroke="#facc15" strokeWidth={2} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};
