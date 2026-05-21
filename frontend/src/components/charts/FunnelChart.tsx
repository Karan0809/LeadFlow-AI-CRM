"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const data = [
  { name: "New", value: 30 },
  { name: "Interested", value: 20 },
  { name: "Proposal", value: 15 },
  { name: "Converted", value: 10 },
];

const COLORS = [
  "#3B82F6",
  "#06B6D4",
  "#F59E0B",
  "#22C55E",
];

export default function FunnelChart() {

  return (

    <div className="bg-base-100 rounded-3xl p-8 shadow-sm h-[400px]">

      <h2 className="text-2xl font-bold mb-6">
        Lead Funnel
      </h2>

      <ResponsiveContainer width="100%" height="100%">

        <PieChart>

          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={120}
            dataKey="value"
          >

            {data.map((entry, index) => (

              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />

            ))}

          </Pie>

          <Tooltip />

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}