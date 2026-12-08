export const instant = false;

import { redirect } from "next/navigation";
import { getCurrentUser } from "../../../lib/auth";
import LogoutButton from "../../../components/logout-button";

export default async function UserDashboard() {
  const user = await getCurrentUser();

  // Check whether the user is logged in
  if (!user) {
    redirect("/login");
  }

  // Prevent administrators from accessing the user dashboard
  if (user.role !== "USER") {
    redirect("/admin/dashboard");
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-xl bg-white p-8 shadow-md">

          {/* Dashboard Header */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                User Dashboard
              </h1>

              <p className="mt-2 text-gray-600">
                Welcome back, {user.name}!
              </p>
            </div>

            <LogoutButton />
          </div>

          {/* Dashboard Cards */}
          <div className="mt-8 grid gap-6 md:grid-cols-3">

            {/* Profile */}
            <div className="rounded-lg bg-blue-50 p-6">
              <h2 className="text-lg font-semibold text-blue-900">
                My Profile
              </h2>

              <p className="mt-3 text-gray-700">
                Name: {user.name}
              </p>

              <p className="mt-2 text-gray-700">
                Email: {user.email}
              </p>
            </div>

            {/* Account Status */}
            <div className="rounded-lg bg-green-50 p-6">
              <h2 className="text-lg font-semibold text-green-900">
                Account Status
              </h2>

              <p className="mt-3 text-2xl font-bold text-green-700">
                Active
              </p>
            </div>

            {/* Account Role */}
            <div className="rounded-lg bg-purple-50 p-6">
              <h2 className="text-lg font-semibold text-purple-900">
                Account Role
              </h2>

              <p className="mt-3 text-2xl font-bold text-purple-700">
                {user.role}
              </p>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}