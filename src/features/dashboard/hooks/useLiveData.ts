"use client";

import { useState, useEffect, useCallback } from "react";
import { dashboardApi, DashboardData } from "@/src/services/dashboardApi";

export interface ColumnLineData {
  name: string;
  column: number;
  line: number;
}

export const useLiveData = () => {
  const [barData, setBarData] = useState<DashboardData[]>([]);
  const [lineData, setLineData] = useState<DashboardData[]>([]);
  const [pieData, setPieData] = useState<DashboardData[]>([]);
  const [boxData, setBoxData] = useState<DashboardData[]>([]);
  const [columnData, setColumnData] = useState<DashboardData[]>([]);
  const [columnLineData, setColumnLineData] = useState<ColumnLineData[]>([]);
  const [donutData, setDonutData] = useState<DashboardData[]>([]);

  const [errorBar, setErrorBar] = useState<string | null>(null);
  const [errorLine, setErrorLine] = useState<string | null>(null);
  const [errorPie, setErrorPie] = useState<string | null>(null);
  const [errorBox, setErrorBox] = useState<string | null>(null);
  const [errorColumn, setErrorColumn] = useState<string | null>(null);
  const [errorColumnLine, setErrorColumnLine] = useState<string | null>(null);
  const [errorDonut, setErrorDonut] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const bar = await dashboardApi.getBarChartData();
      setBarData(bar);
      setErrorBar(null);
    } catch (e: any) {
      console.error("BarChart Error:", e);
      setBarData([]);
      setErrorBar(e.message || "خطا در بارچارت");
    }

    try {
      const line = await dashboardApi.getLineChartData();
      setLineData(line);
      setErrorLine(null);
    } catch (e: any) {
      console.error("LineChart Error:", e);
      setLineData([]);
      setErrorLine(e.message || "خطا در لاین چارت");
    }

    try {
      const pie = await dashboardApi.getPieChartData();
      setPieData(pie);
      setErrorPie(null);
    } catch (e: any) {
      console.error("PieChart Error:", e);
      setPieData([]);
      setErrorPie(e.message || "خطا در پای چارت");
    }

    try {
      const box = await dashboardApi.getBoxChartData();
      setBoxData(box);
      setErrorBox(null);
    } catch (e: any) {
      console.error("BoxChart Error:", e);
      setBoxData([]);
      setErrorBox(e.message || "خطا در باکس چارت");
    }

    try {
      const column = await dashboardApi.getColumnChartData();
      setColumnData(column);
      setErrorColumn(null);
    } catch (e: any) {
      console.error("ColumnChart Error:", e);
      setColumnData([]);
      setErrorColumn(e.message || "خطا در Column Chart");
    }

    try {
      const columnLine = await dashboardApi.getColumnLineData();
      setColumnLineData(columnLine);
      setErrorColumnLine(null);
    } catch (e: any) {
      console.error("ColumnLineChart Error:", e);
      setColumnLineData([]);
      setErrorColumnLine(e.message || "خطا در Column + Line Chart");
    }

    try {
      const donut = await dashboardApi.getDonutChartData();
      setDonutData(donut);
      setErrorDonut(null);
    } catch (e: any) {
      console.error("DonutChart Error:", e);
      setDonutData([]);
      setErrorDonut(e.message || "خطا در Donut Chart");
    }
  }, []);

  useEffect(() => {
    fetchData(); 

    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, [fetchData]);

  return {
    barData,
    lineData,
    pieData,
    boxData,
    columnData,
    columnLineData,
    donutData,
    errorBar,
    errorLine,
    errorPie,
    errorBox,
    errorColumn,
    errorColumnLine,
    errorDonut,
  };
};
