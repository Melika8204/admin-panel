"use client";
import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useLiveData } from "@/src/features/dashboard/hooks/useLiveData";

export const BarChartComponent = () => {
  const { barData } = useLiveData();

  const placeholderData = Array.from({ length: 6 }, (_, i) => ({ name: `کاربر ${i + 1}`, value: 0 }));
  const dataToRender = barData.length ? barData : placeholderData;

  return (
    <div className="p-4 bg-[#0d1117] rounded-lg min-h-[250px]">
      <h3 className="text-white mb-2 text-sm font-medium">تعداد پست‌ها هر کاربر</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={dataToRender}>
          <XAxis dataKey="name" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip   />
          <Bar dataKey="value" fill="#06b6d4" radius={[4,4,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
