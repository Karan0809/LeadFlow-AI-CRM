"use client";

import Link from "next/link";

import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  BarChart3,
  BellRing,
} from "lucide-react";

export default function HomePage() {

  return (

    <div className="min-h-screen bg-base-200 text-base-content overflow-hidden">

      {/* NAVBAR */}
      <header className="border-b border-base-300 bg-base-100/80 backdrop-blur sticky top-0 z-50">

        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

          {/* LOGO */}
          <div>

            <h1 className="text-3xl font-black text-primary">
              LeadFlow AI
            </h1>

          </div>

          {/* ACTIONS */}
          <div className="flex items-center gap-4">

            <Link
              href="/login"
              className="btn btn-ghost rounded-2xl"
            >
              Login
            </Link>

            <Link
              href="/dashboard"
              className="btn btn-primary rounded-2xl"
            >
              Get Started
            </Link>

          </div>

        </div>

      </header>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* LEFT */}
        <div>

          <div className="badge badge-primary badge-lg mb-6 p-5">

            AI Powered CRM SaaS

          </div>

          <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight">

            Smart CRM
            <br />

            For Modern

            <span className="text-primary">
              {" "}Sales Teams
            </span>

          </h1>

          <p className="text-lg lg:text-xl text-base-content/70 mt-8 leading-9 max-w-2xl">

            LeadFlow AI helps businesses manage leads,
            automate follow-ups, generate AI insights,
            and increase conversions with a modern
            CRM experience.

          </p>

          <div className="flex flex-wrap items-center gap-5 mt-10">

            <Link
              href="/dashboard"
              className="btn btn-primary btn-lg rounded-2xl"
            >

              Launch Dashboard

              <ArrowRight size={20} />

            </Link>

            <Link
              href="/login"
              className="btn btn-outline btn-lg rounded-2xl"
            >
              Login
            </Link>

          </div>

        </div>

        {/* RIGHT */}
        <div className="relative">

          <div className="bg-base-100 rounded-[40px] shadow-2xl p-10 border border-base-300">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* CARD */}
              <div className="bg-primary text-primary-content rounded-3xl p-8">

                <h3 className="text-lg opacity-80">
                  Total Leads
                </h3>

                <h1 className="text-5xl lg:text-6xl font-black mt-4">
                  1.2K
                </h1>

              </div>

              {/* CARD */}
              <div className="bg-success text-success-content rounded-3xl p-8">

                <h3 className="text-lg opacity-80">
                  Conversion
                </h3>

                <h1 className="text-5xl lg:text-6xl font-black mt-4">
                  78%
                </h1>

              </div>

              {/* AI CARD */}
              <div className="bg-base-200 rounded-3xl p-8 md:col-span-2">

                <div className="flex items-center justify-between gap-6">

                  <div>

                    <h2 className="text-2xl lg:text-3xl font-bold">
                      AI Assistant
                    </h2>

                    <p className="mt-2 text-base-content/70">

                      Generate follow-up emails instantly.

                    </p>

                  </div>

                  <div className="w-20 h-20 rounded-3xl bg-primary flex items-center justify-center shrink-0">

                    <Sparkles
                      className="text-white"
                      size={40}
                    />

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 pb-24">

        <div className="text-center mb-16">

          <h2 className="text-4xl lg:text-5xl font-black">

            Powerful CRM Features

          </h2>

          <p className="text-lg lg:text-xl text-base-content/70 mt-5">

            Everything needed to manage sales workflow.

          </p>

        </div>

        {/* FEATURE GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

          {/* FEATURE */}
          <div className="bg-base-100 rounded-3xl p-10 shadow-sm border border-base-300">

            <BarChart3
              size={50}
              className="text-primary"
            />

            <h3 className="text-3xl font-bold mt-8">

              Analytics Dashboard

            </h3>

            <p className="text-base-content/70 mt-4 leading-8">

              Track leads, conversions, revenue and
              CRM performance using advanced analytics.

            </p>

          </div>

          {/* FEATURE */}
          <div className="bg-base-100 rounded-3xl p-10 shadow-sm border border-base-300">

            <BellRing
              size={50}
              className="text-primary"
            />

            <h3 className="text-3xl font-bold mt-8">

              Smart Reminders

            </h3>

            <p className="text-base-content/70 mt-4 leading-8">

              Never miss follow-ups with intelligent
              reminders and workflow automation.

            </p>

          </div>

          {/* FEATURE */}
          <div className="bg-base-100 rounded-3xl p-10 shadow-sm border border-base-300">

            <ShieldCheck
              size={50}
              className="text-primary"
            />

            <h3 className="text-3xl font-bold mt-8">

              Secure Authentication

            </h3>

            <p className="text-base-content/70 mt-4 leading-8">

              Production-ready JWT authentication
              with protected routes and secure cookies.

            </p>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-base-300 bg-base-100">

        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row items-center justify-between gap-5">

          <div>

            <h2 className="text-2xl font-black text-primary">
              LeadFlow AI
            </h2>

            <p className="text-base-content/70 mt-2">

              AI Powered CRM SaaS Platform

            </p>

          </div>

          <p className="text-base-content/60 text-sm">

            © 2026 LeadFlow AI. All rights reserved.

          </p>

        </div>

      </footer>

    </div>
  );
}