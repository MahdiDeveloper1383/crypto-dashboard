
"use client";

import { PortfolioSnapshot } from "@/Interfaces/users/users";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface PortfolioChartProps {
  history: PortfolioSnapshot[];
}

export default function PortfolioChart({
  history,
}: PortfolioChartProps) {
  const chartData = [...history]
    .sort(
      (a, b) =>
        new Date(a.date).getTime() -
        new Date(b.date).getTime()
    )
    .map((item) => ({
      ...item,
      timestamp: new Date(item.date).getTime(),
    }));

  if (chartData.length === 0) {
    return (
      <div className="flex h-[300px] items-center justify-center">
        <p className="text-gray-500">
          No portfolio history available.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient
              id="portfolioGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="#10b981"
                stopOpacity={0.3}
              />
              <stop
                offset="100%"
                stopColor="#10b981"
                stopOpacity={0}
              />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#374151"
          />

          <XAxis
            dataKey="timestamp"
            type="number"
            scale="time"
            domain={["dataMin", "dataMax"]}
            tickFormatter={(value) =>
              new Date(value).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })
            }
            stroke="#9ca3af"
            tickLine={false}
            axisLine={false}
          />

          <YAxis
            domain={["auto", "auto"]}
            tickFormatter={(value) => `$${value}`}
            stroke="#9ca3af"
            tickLine={false}
            axisLine={false}
          />

          <Tooltip
            labelFormatter={(value) =>
              new Date(Number(value)).toLocaleString()
            }
            formatter={(value) => [
              `$${Number(value).toLocaleString("en-US", {
                maximumFractionDigits: 2,
              })}`,
              "Portfolio Value",
            ]}
            contentStyle={{
              backgroundColor: "#111827",
              border: "1px solid #374151",
              borderRadius: "8px",
              color: "#fff",
            }}
          />

          <Area
            type="monotone"
            dataKey="totalValue"
            stroke="#10b981"
            strokeWidth={2}
            fill="url(#portfolioGradient)"
            dot={false}
            activeDot={{ r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
