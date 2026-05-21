"use client";

import Link from "next/link";

import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Users,
  BellRing,
  BarChart3,
  Sparkles,
  Settings,
} from "lucide-react";

const menuItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },

  {
    label: "Leads",
    href: "/leads",
    icon: Users,
  },

  {
    label: "Reminders",
    href: "/reminders",
    icon: BellRing,
  },

  {
    label: "Analytics",
    href: "/analytics",
    icon: BarChart3,
  },

  {
    label: "AI Assistant",
    href: "/ai-assistant",
    icon: Sparkles,
  },

  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {

  const pathname = usePathname();

  return (

    <aside className="w-[280px] bg-neutral text-neutral-content h-screen fixed left-0 top-0 p-6 flex flex-col">

      {/* LOGO */}
      <div className="mb-10">

        <h1 className="text-3xl font-bold text-primary">
          LeadFlow AI
        </h1>

        <p className="text-slate-400 text-sm mt-1">
          Smart CRM Platform
        </p>

      </div>

      {/* MENU */}
      <nav className="flex-1 space-y-3">

        {menuItems.map((item) => {

          const Icon = item.icon;

          const isActive =
            pathname === item.href;

          return (

            <Link
              key={item.href}
              href={item.href}
              className={`
                flex items-center gap-4 p-4 rounded-2xl transition-all duration-300
                ${
                  isActive
                    ? "bg-primary text-neutral-content"
                    : "hover:bg-slate-800 text-slate-300"
                }
              `}
            >

              <Icon size={22} />

              <span className="font-medium">
                {item.label}
              </span>

            </Link>
          );
        })}
      </nav>

      {/* FOOTER */}
      <div className="bg-slate-900 rounded-2xl p-5 mt-6">

        <h3 className="font-semibold">
          LeadFlow AI CRM
        </h3>

        <p className="text-sm text-slate-400 mt-2">
          AI Powered Sales Automation
        </p>

      </div>

    </aside>
  );
}