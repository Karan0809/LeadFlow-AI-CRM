"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", leads: 20 },
  { month: "Feb", leads: 35 },
  { month: "Mar", leads: 28 },
  { month: "Apr", leads: 45 },
  { month: "May", leads: 50 },
];

export default function LeadsBarChart() {

  return (

    <div className="bg-base-100 rounded-3xl p-8 shadow-sm h-[400px]">

      <h2 className="text-2xl font-bold mb-6">
        Monthly Growth
      </h2>

      <ResponsiveContainer width="100%" height="100%">

        <BarChart data={data}>

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="leads"
            fill="#2563EB"
            radius={[8, 8, 0, 0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}