"use client";

import DashboardLayout
from "@/components/layout/DashboardLayout";

import ReminderCard
from "@/components/ui/ReminderCard";

import ReminderForm
from "@/components/forms/ReminderForm";

import {
  Plus,
  BellRing,
} from "lucide-react";

export default function RemindersPage() {

  const reminders = [
    {
      title: "Schedule Product Demo",
      lead: "Rahul Sharma",
      dueDate: "Tomorrow • 10:00 AM",
      priority: "High",
      status: "Pending",
    },

    {
      title: "Send Pricing Proposal",
      lead: "Infosys Ltd",
      dueDate: "Today • 5:00 PM",
      priority: "Urgent",
      status: "Overdue",
    },

    {
      title: "Follow-up Meeting",
      lead: "Startup Founder",
      dueDate: "Friday • 11:00 AM",
      priority: "Medium",
      status: "Upcoming",
    },
  ];

  return (

    <DashboardLayout>

      {/* HEADER */}
      <div className="flex items-center justify-between mb-8">

        <div>

          <h1 className="text-4xl font-bold">
            Reminders
          </h1>

          <p className="text-base-content/70 mt-2">
            Manage all follow-ups and tasks
          </p>

        </div>

        <button
          className="btn btn-primary rounded-2xl"
          onClick={() =>
            (
              document.getElementById(
                "add_reminder_modal"
              ) as HTMLDialogElement
            )?.showModal()
          }
        >

          <Plus size={20} />

          Create Reminder

        </button>

      </div>

      {/* FILTERS */}
      <div className="flex gap-4 mb-8">

        <button className="btn rounded-2xl">
          All
        </button>

        <button className="btn rounded-2xl">
          Pending
        </button>

        <button className="btn rounded-2xl">
          Overdue
        </button>

        <button className="btn rounded-2xl">
          Completed
        </button>

      </div>

      {/* REMINDERS GRID */}
      <div className="grid grid-cols-2 gap-6">

        {reminders.map((reminder, index) => (

          <ReminderCard
            key={index}
            title={reminder.title}
            lead={reminder.lead}
            dueDate={reminder.dueDate}
            priority={reminder.priority}
            status={reminder.status}
          />

        ))}

      </div>

      {/* EMPTY STATE */}
      {
        reminders.length === 0 && (

          <div className="bg-base-100 rounded-3xl p-16 text-center shadow-sm">

            <BellRing
              size={60}
              className="mx-auto text-slate-300"
            />

            <h2 className="text-3xl font-bold mt-6">
              No reminders found
            </h2>

            <p className="text-base-content/70 mt-3">
              Create reminders to manage follow-ups
            </p>

          </div>

        )
      }

      {/* MODAL */}
      <ReminderForm />

    </DashboardLayout>
  );
}