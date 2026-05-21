"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";

import Link from "next/link";

import { useGetLeadsQuery } from "@/features/leads/leadsApi";

import StatusBadge from "@/components/ui/StatusBadge";

import LeadForm from "@/components/forms/LeadForm";

import { Plus, Search } from "lucide-react";
import PriorityBadge from "@/components/ui/PriorityBadge";

export default function LeadsPage() {
  const { data, isLoading } = useGetLeadsQuery({});

  return (
    <DashboardLayout>
      {/* HEADER */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold">Leads</h1>

          <p className="text-base-content/70 mt-2">Manage all customer leads</p>
        </div>

        <button
          className="btn btn-primary rounded-2xl"
          onClick={() =>
            (
              document.getElementById("add_lead_modal") as HTMLDialogElement
            )?.showModal()
          }
        >
          <Plus size={20} />
          Add Lead
        </button>
      </div>

      {/* SEARCH */}
      <div className="bg-base-100 rounded-3xl p-5 shadow-sm mb-6 flex items-center gap-4">
        <Search size={20} />

        <input
          type="text"
          placeholder="Search leads..."
          className="w-full outline-none"
        />
      </div>

      {/* TABLE */}
      <div className="bg-base-100 rounded-3xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>

                <th>Company</th>

                <th>Email</th>

                <th>Status</th>

                <th>Priority</th>
              </tr>
            </thead>

            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={5}>Loading...</td>
                </tr>
              ) : (
                data?.leads?.map((lead: any) => (
                  <tr key={lead._id} className="hover cursor-pointer">
                    <td>
                      <Link
                        href={`/leads/${lead._id}`}
                        className="font-semibold text-primary"
                      >
                        {lead.name}
                      </Link>
                    </td>

                    <td>{lead.company}</td>

                    <td>{lead.email}</td>

                    <td>
                      <StatusBadge status={lead.status} />
                    </td>

                    <td>
                      <PriorityBadge priority={lead.priority} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL */}
      <LeadForm />
    </DashboardLayout>
  );
}
