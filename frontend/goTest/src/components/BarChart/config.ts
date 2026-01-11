export interface MonthlySalesData {
  month: string;
  sales: number;
}

export interface BarChartProps {
  data: MonthlySalesData[]
}