import DashboardLayout
from "@/components/layout/DashboardLayout";

import StatsCard
from "@/components/ui/StatsCard";

import FunnelChart
from "@/components/charts/FunnelChart";

import LeadsBarChart
from "@/components/charts/BarChart";

import RecentActivities
from "@/components/ui/RecentActivities";

import UpcomingReminders
from "@/components/ui/UpcomingReminders";

import {
  Users,
  BellRing,
  DollarSign,
  CheckCircle,
} from "lucide-react";

export default function DashboardPage() {

  return (

    <DashboardLayout>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <StatsCard
          title="Total Leads"
          value="120"
          icon={Users}
          color="bg-blue-500"
        />

        <StatsCard
          title="Converted Leads"
          value="38"
          icon={CheckCircle}
          color="bg-green-500"
        />

        <StatsCard
          title="Pending Reminders"
          value="14"
          icon={BellRing}
          color="bg-orange-500"
        />

        <StatsCard
          title="Revenue Estimate"
          value="₹2.4L"
          icon={DollarSign}
          color="bg-cyan-500"
        />

      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-2 gap-6 mt-8">

        <FunnelChart />

        <LeadsBarChart />

      </div>

      {/* WIDGETS */}
      <div className="grid grid-cols-2 gap-6 mt-8">

        <RecentActivities />

        <UpcomingReminders />

      </div>

    </DashboardLayout>
  );
}