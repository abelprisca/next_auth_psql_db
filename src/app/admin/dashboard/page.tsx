import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser } from "../../../lib/auth";
import LogoutButton from "../../../components/logout-button";

function DashboardLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">
      <p className="text-lg font-medium text-gray-600">
        Loading Admin Dashboard...
      </p>
    </main>
  );
}


async function ProtectedAdminDashboard() {
  const user = await getCurrentUser();

  // Check authentication
  if (!user) {
    redirect("/login");
  }

  // Only administrators can access this dashboard
  if (user.role !== "ADMIN") {
    redirect("/user/dashboard");
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-xl bg-white p-8 shadow-md">

          {/* Dashboard Header */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Admin Dashboard
              </h1>

              <p className="mt-2 text-gray-600">
                Welcome back, {user.name}!
              </p>
            </div>

            <LogoutButton />
          </div>

          {/* Dashboard Cards */}
          <div className="mt-8 grid gap-6 md:grid-cols-3">

            {/* Users */}
            <div className="rounded-lg bg-blue-50 p-6">
              <h2 className="text-lg font-semibold text-blue-900">
                Total Users
              </h2>

              <p className="mt-2 text-3xl font-bold text-blue-700">
                Manage Users
              </p>
            </div>

            {/* Administration */}
            <div className="rounded-lg bg-green-50 p-6">
              <h2 className="text-lg font-semibold text-green-900">
                Administration
              </h2>

              <p className="mt-2 text-gray-700">
                Manage application activities.
              </p>
            </div>

            {/* Account Role */}
            <div className="rounded-lg bg-purple-50 p-6">
              <h2 className="text-lg font-semibold text-purple-900">
                Account Role
              </h2>

              <p className="mt-2 text-2xl font-bold text-purple-700">
                {user.role}
              </p>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}

export default function AdminDashboard() {
  return (
    <Suspense fallback={<DashboardLoading />}>
      <ProtectedAdminDashboard />
    </Suspense>
  );
}

