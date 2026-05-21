"use client";

import DashboardLayout
from "@/components/layout/DashboardLayout";

import {
  useParams,
} from "next/navigation";

import {
  useGetLeadByIdQuery,
} from "@/features/leads/leadsApi";

import StatusBadge
from "@/components/ui/StatusBadge";

import PriorityBadge
from "@/components/ui/PriorityBadge";

export default function LeadDetailsPage() {

  const params = useParams();

  const {
    data,
    isLoading,
  } = useGetLeadByIdQuery(
    params.id
  );

  const lead = data?.lead;

  if (isLoading) {

    return (
      <DashboardLayout>

        <div className="flex items-center justify-center h-[500px]">

          <span className="loading loading-spinner loading-lg"></span>

        </div>

      </DashboardLayout>
    );
  }

  return (

    <DashboardLayout>

      <div className="grid grid-cols-3 gap-8">

        {/* LEFT PANEL */}
        <div className="col-span-1 space-y-6">

          {/* PROFILE CARD */}
          <div className="bg-base-100 rounded-3xl p-8 shadow-sm">

            <div className="flex flex-col items-center text-center">

              <div className="avatar placeholder mb-5">

                <div className="bg-primary text-neutral-content rounded-full w-24">

                  <span className="text-4xl font-bold">

                    {lead?.name?.charAt(0)}

                  </span>

                </div>

              </div>

              <h1 className="text-3xl font-bold">

                {lead?.name}

              </h1>

              <p className="text-base-content/70 mt-2">

                {lead?.company}

              </p>

            </div>

            <div className="divider"></div>

            <div className="space-y-5">

              <div>

                <p className="text-sm text-slate-400">
                  Email
                </p>

                <h3 className="font-semibold">
                  {lead?.email}
                </h3>

              </div>

              <div>

                <p className="text-sm text-slate-400">
                  Phone
                </p>

                <h3 className="font-semibold">
                  {lead?.phone}
                </h3>

              </div>

              <div>

                <p className="text-sm text-slate-400">
                  Source
                </p>

                <h3 className="font-semibold">
                  {lead?.source}
                </h3>

              </div>

              <div className="flex gap-3">

                <StatusBadge
                  status={lead?.status}
                />

                <PriorityBadge
                  priority={lead?.priority}
                />

              </div>

            </div>

          </div>

          {/* AI SUMMARY */}
          <div className="bg-base-100 rounded-3xl p-8 shadow-sm">

            <h2 className="text-2xl font-bold mb-5">
              AI Summary
            </h2>

            <p className="text-slate-600 leading-7">

              This lead is highly interested in CRM
              automation and analytics solutions.
              Recommended next step is scheduling
              a product demo and sending pricing
              proposal.

            </p>

          </div>

        </div>

        {/* RIGHT PANEL */}
        <div className="col-span-2 space-y-6">

          {/* NOTES */}
          <div className="bg-base-100 rounded-3xl p-8 shadow-sm">

            <h2 className="text-2xl font-bold mb-5">
              Notes
            </h2>

            <p className="text-slate-600 leading-7">

              {lead?.notes || "No notes added."}

            </p>

          </div>

          {/* ACTIVITIES */}
          <div className="bg-base-100 rounded-3xl p-8 shadow-sm">

            <h2 className="text-2xl font-bold mb-8">
              Activity Timeline
            </h2>

            <div className="space-y-8">

              <div className="flex gap-5">

                <div className="w-4 h-4 rounded-full bg-primary mt-2"></div>

                <div>

                  <h3 className="font-semibold text-lg">
                    Follow-up Call Completed
                  </h3>

                  <p className="text-base-content/70 mt-1">
                    Discussed pricing and CRM features
                  </p>

                  <span className="text-sm text-slate-400">
                    2 hours ago
                  </span>

                </div>

              </div>

              <div className="flex gap-5">

                <div className="w-4 h-4 rounded-full bg-success mt-2"></div>

                <div>

                  <h3 className="font-semibold text-lg">
                    Proposal Sent
                  </h3>

                  <p className="text-base-content/70 mt-1">
                    Shared enterprise pricing proposal
                  </p>

                  <span className="text-sm text-slate-400">
                    Yesterday
                  </span>

                </div>

              </div>

            </div>

          </div>

          {/* REMINDERS */}
          <div className="bg-base-100 rounded-3xl p-8 shadow-sm">

            <div className="flex items-center justify-between mb-6">

              <h2 className="text-2xl font-bold">
                Upcoming Reminders
              </h2>

              <button className="btn btn-primary btn-sm rounded-xl">

                Add Reminder

              </button>

            </div>

            <div className="space-y-5">

              <div className="flex items-center justify-between border-b border-slate-100 pb-5">

                <div>

                  <h3 className="font-semibold">
                    Schedule product demo
                  </h3>

                  <p className="text-sm text-base-content/70 mt-1">
                    Tomorrow • 10:00 AM
                  </p>

                </div>

                <span className="badge badge-warning">
                  Pending
                </span>

              </div>

              <div className="flex items-center justify-between">

                <div>

                  <h3 className="font-semibold">
                    Send final quotation
                  </h3>

                  <p className="text-sm text-base-content/70 mt-1">
                    Friday • 5:00 PM
                  </p>

                </div>

                <span className="badge badge-info">
                  Upcoming
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
}