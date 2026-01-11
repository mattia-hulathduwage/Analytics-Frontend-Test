import React from "react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { DualAxisChartProps } from "./config";

const CustomAxisTick = ({ x, y, payload }: any) => {
  const text = payload.value;
  const words = text.split(" ");

  return (
    <g transform={`translate(${x},${y})`}>
      <text
        x={0}
        y={0}
        dy={16}
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="10px"
      >
        {words.map((word: string, index: number) => (
          <tspan
            key={index}
            x={0}
            dy={index === 5 ? 0 : 12}
          >
            {word}
          </tspan>
        ))}
      </text>
    </g>
  );
};

const MonthlyPerformanceChart: React.FC<DualAxisChartProps> = ({ data, xAxisKey }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart data={data}>
        <defs>
          <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F2C8ED" stopOpacity={1} />
            <stop offset="100%" stopColor="#1D1E26" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis
          dataKey={xAxisKey}
          interval={0}
          stroke="#FFFFFF"
          fontSize={'10px'}
          tickFormatter={(val) => val.length > 10 ? `${val.substring(0, 10)}...` : val}
          tick={<CustomAxisTick />}
        />

        <YAxis
          yAxisId="left"
          orientation="left"
          stroke="#F2C8ED"
          fontSize={'10px'}
          tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
        />

        <YAxis
          yAxisId="right"
          orientation="right"
          stroke="#82ca9d"
          fontSize={'10px'}
        />

        <Tooltip
          formatter={(value: any, name: any) => {
            if (name === "revenue") return [`$${value.toLocaleString()}`, "Revenue"];
            if (name === "transaction_count") return [value.toLocaleString(), "Transactions"];
            return [value, name];
          }}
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

        <Legend
          verticalAlign="top" />

        <Bar
          yAxisId="left"
          dataKey="revenue"
          fill="url(#colorRevenue)"
          radius={[6, 6, 0, 0]}
          name="revenue"
        />

        <Line
          yAxisId="right"
          type="monotone"
          dataKey="transaction_count"
          stroke="#82ca9d"
          strokeWidth={2}
          name="transaction_count"
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
};

export default MonthlyPerformanceChart;