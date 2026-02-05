"use client";

import { FC } from "react";
import { useLiveData } from "@/src/features/dashboard/hooks/useLiveData"; 
import { Users, ShoppingCart, CurrencyDollar, ChartBar } from "phosphor-react";

const cards = [
  { name: "تعداد کاربران", icon: Users, valueKey: "barData" },
  { name: "سفارشات", icon: ShoppingCart, valueKey: "lineData" },
  { name: "درآمد", icon: CurrencyDollar, valueKey: "pieData" },
  { name: "موارد نمونه", icon: ChartBar, valueKey: "boxData" },
];

export const DashboardCards: FC = () => {
  const { barData, lineData, pieData, boxData } = useLiveData();

  const dataMap: any = { barData, lineData, pieData, boxData };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {cards.map((c) => {
        const Icon = c.icon;
        const valueArray = dataMap[c.valueKey];
        const value = valueArray?.reduce((sum: number, d: any) => sum + d.value, 0) ?? 0;

        return (
          <div key={c.name} className="bg-[#0d1117] p-4 rounded-2xl flex items-center justify-between border border-white/10">
            <div>
              <p className="text-xs text-slate-400 uppercase">{c.name}</p>
              <h2 className="text-xl font-black">{  value}</h2>
            </div>
            <Icon size={32} className="text-cyan-400" />
          </div>
        );
      })}
    </div>
  );
};
