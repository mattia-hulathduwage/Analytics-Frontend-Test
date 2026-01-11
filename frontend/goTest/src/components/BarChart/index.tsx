import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { BarChartProps } from "./config";

const MonthlySalesBarChart: React.FC<BarChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%" >
      <BarChart data={data}>
        <defs>
          <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A9DFD8" stopOpacity={1} />
            <stop offset="100%" stopColor="#A9DFD8" stopOpacity={0.01} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" stroke="#FFFFFF" fontSize={'10px'} />
        <YAxis stroke="#FFFFFF" fontSize={'10px'} />
        <Tooltip
          cursor={{ fill: 'transparent' }}
          contentStyle={{
            backgroundColor: '#1D1E26',
            border: 'none',
            borderRadius: '8px',
          }}
          labelStyle={{
            color: '#A0AEC0',
            fontWeight: 'bold',
            marginBottom: '5px'
          }}
          itemStyle={{
            color: '#A9DFD8'
          }}
        />
        <Bar dataKey="sales" fill="url(#colorSales)" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default MonthlySalesBarChart;
