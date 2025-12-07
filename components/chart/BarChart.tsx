"use client";

import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { DataPoint } from "@/types/data.type";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

const chartConfig = {
  temp: {
    label: "temp",
    color: "#60a5fa",
  },
} satisfies ChartConfig;

export function MyBarChart({ data }: { data: DataPoint[] }) {
  return (
    <ChartContainer
      config={chartConfig}
      className="min-h-60 w-full max-w-[600px]"
    >
      <BarChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="time"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value + ""}
        />
        <YAxis
          tickLine={false}
          tickMargin={10}
          domain={[0, 100]}
          axisLine={false}
          tickFormatter={(value) => value + " °C"}
        />
        {data.length > 0 && <ChartTooltip content={<ChartTooltipContent />} />}
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="temp" fill="var(--color-temp)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
