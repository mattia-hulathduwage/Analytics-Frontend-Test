export interface ChartData {
  [key: string]: any; 
  revenue: number;
  transaction_count: number;
}

export interface DualAxisChartProps {
  data: ChartData[];
  xAxisKey: string;
}