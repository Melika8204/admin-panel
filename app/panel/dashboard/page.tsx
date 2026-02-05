import { BarChartComponent } from "@/src/components/charts/BarChartComponent";
import { BoxChartComponent } from "@/src/components/charts/BoxChartComponent";
import { ColumnChartComponent } from "@/src/components/charts/ColumnChartComponent.tsx";
import { ColumnLineChartComponent } from "@/src/components/charts/ColumnLineChartComponent";
import { DashboardCards } from "@/src/components/charts/DashboardCards";
import { DonutChartComponent } from "@/src/components/charts/DonutChartComponent";
import { GoldPriceChart } from "@/src/components/charts/GoldPriceChart";
import { LineChartComponent } from "@/src/components/charts/LineChartComponent";
import { PieChartComponent } from "@/src/components/charts/PieChartComponent";


export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      <DashboardCards />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
    <BarChartComponent />
  <LineChartComponent />
  <PieChartComponent />
  <BoxChartComponent />
  <ColumnChartComponent />
  <ColumnLineChartComponent />
  <DonutChartComponent />
      </div>
    </div>
  );
}
