"use client";

import Sidebar
from "./Sidebar";

import Navbar
from "./Navbar";

import ProtectedRoute
from "@/components/ProtectedRoute";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (

    <ProtectedRoute>

      <div className="bg-base-200 min-h-screen">

        {/* SIDEBAR */}
        <Sidebar />

        {/* MAIN CONTENT */}
        <main className="ml-[280px] p-8">

          <Navbar />

          <div className="mt-8">
            {children}
          </div>

        </main>

      </div>

    </ProtectedRoute>
  );
}