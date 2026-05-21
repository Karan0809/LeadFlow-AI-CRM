"use client";

import useAuth
from "@/hooks/useAuth";

import LogoutButton
from "@/components/LogoutButton";

export default function Navbar() {

  const { user } = useAuth();

  return (

    <div className="bg-base-100 h-[90px] rounded-3xl shadow-sm flex items-center justify-between px-8">

      {/* LEFT */}
      <div>

        <h2 className="text-3xl font-bold text-base-content">
          Dashboard
        </h2>

        <p className="text-base-content/70 mt-1">
          Welcome back 👋
        </p>

      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-5">

        <div className="text-right">

          <h3 className="font-semibold">
            {user?.name}
          </h3>

          <p className="text-sm text-base-content/70">
            {user?.email}
          </p>

        </div>

        <div className="avatar placeholder">

          <div className="bg-primary text-neutral-content rounded-full w-14">

            <span className="text-xl font-bold">
              {user?.name?.charAt(0)}
            </span>

          </div>

        </div>

        <LogoutButton />

      </div>

    </div>
  );
}