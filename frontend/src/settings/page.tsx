"use client";

import DashboardLayout
from "@/components/layout/DashboardLayout";

import useAuth
from "@/hooks/useAuth";

export default function SettingsPage() {

  const { user } = useAuth();

  return (

    <DashboardLayout>

      {/* HEADER */}
      <div className="mb-10">

        <h1 className="text-5xl font-bold">
          Settings
        </h1>

        <p className="text-base-content/70 mt-3 text-lg">
          Manage your account preferences
        </p>

      </div>

      <div className="grid grid-cols-3 gap-8">

        {/* PROFILE CARD */}
        <div className="bg-base-100 rounded-3xl p-8 shadow-sm">

          <div className="flex flex-col items-center text-center">

            <div className="avatar placeholder mb-6">

              <div className="bg-primary text-neutral-content rounded-full w-28">

                <span className="text-5xl font-bold">

                  {user?.name?.charAt(0)}

                </span>

              </div>

            </div>

            <h2 className="text-3xl font-bold">

              {user?.name}

            </h2>

            <p className="text-base-content/70 mt-2">

              {user?.email}

            </p>

            <button className="btn btn-primary rounded-2xl mt-8">

              Upload Avatar

            </button>

          </div>

        </div>

        {/* FORMS */}
        <div className="col-span-2 space-y-8">

          {/* PROFILE SETTINGS */}
          <div className="bg-base-100 rounded-3xl p-8 shadow-sm">

            <h2 className="text-3xl font-bold mb-8">
              Profile Settings
            </h2>

            <div className="grid grid-cols-2 gap-5">

              <input
                defaultValue={user?.name}
                placeholder="Name"
                className="input input-bordered w-full"
              />

              <input
                defaultValue={user?.email}
                placeholder="Email"
                className="input input-bordered w-full"
              />

              <input
                placeholder="Phone Number"
                className="input input-bordered w-full"
              />

              <input
                placeholder="Company"
                className="input input-bordered w-full"
              />

            </div>

            <button className="btn btn-primary rounded-2xl mt-8">

              Save Changes

            </button>

          </div>

          {/* PASSWORD */}
          <div className="bg-base-100 rounded-3xl p-8 shadow-sm">

            <h2 className="text-3xl font-bold mb-8">
              Change Password
            </h2>

            <div className="space-y-5">

              <input
                type="password"
                placeholder="Current Password"
                className="input input-bordered w-full"
              />

              <input
                type="password"
                placeholder="New Password"
                className="input input-bordered w-full"
              />

              <input
                type="password"
                placeholder="Confirm Password"
                className="input input-bordered w-full"
              />

            </div>

            <button className="btn btn-error rounded-2xl mt-8">

              Update Password

            </button>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
}