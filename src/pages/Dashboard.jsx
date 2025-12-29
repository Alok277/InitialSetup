import { useState } from "react";
import { useRequireAuth } from "../hooks/useRequireAuth";
import { isAuthenticated, getUser } from "../utils/auth";

const Dashboard = () => {
  const { requireAuth } = useRequireAuth();
  const authenticated = isAuthenticated();
  const user = getUser();

  const stats = [
    {
      id: 1,
      name: "Total Users",
      value: "12,345",
      change: "+12.5%",
      changeType: "positive",
      icon: "👥",
    },
    {
      id: 2,
      name: "Active Projects",
      value: "48",
      change: "+8.2%",
      changeType: "positive",
      icon: "📊",
    },
    {
      id: 3,
      name: "Revenue",
      value: "$125,430",
      change: "+23.1%",
      changeType: "positive",
      icon: "💰",
    },
    {
      id: 4,
      name: "Conversion Rate",
      value: "3.24%",
      change: "-2.4%",
      changeType: "negative",
      icon: "📈",
    },
  ];

  const recentActivities = [
    {
      id: 1,
      action: "New user registered",
      time: "2 minutes ago",
      type: "user",
    },
    {
      id: 2,
      action: "Project updated",
      time: "15 minutes ago",
      type: "project",
    },
    { id: 3, action: "Payment received", time: "1 hour ago", type: "payment" },
    { id: 4, action: "Report generated", time: "2 hours ago", type: "report" },
    {
      id: 5,
      action: "System backup completed",
      time: "3 hours ago",
      type: "system",
    },
  ];

  const handleExportData = requireAuth(() => {
    alert("Exporting data... (This action requires authentication)");
  });

  const handleCreateProject = requireAuth(() => {
    alert("Creating new project... (This action requires authentication)");
  });

  const handleAdvancedSettings = requireAuth(() => {
    alert("Opening advanced settings... (This action requires authentication)");
  });

  return (
    <div className="px-4 py-6 sm:px-0">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome to Dashboard
        </h1>
        <p className="text-gray-600">
          {authenticated
            ? `Hello, ${user?.name || "User"}! Here's your overview.`
            : "View your analytics and insights. Sign in to access advanced features."}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">{stat.icon}</div>
              <span
                className={`text-sm font-medium ${
                  stat.changeType === "positive"
                    ? "text-success-600"
                    : "text-danger-600"
                }`}
              >
                {stat.change}
              </span>
            </div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">
              {stat.name}
            </h3>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Quick Actions
          </h2>
          <div className="space-y-3">
            <button
              onClick={handleCreateProject}
              className="w-full bg-primary-600 hover:bg-primary-700 text-white px-4 py-3 rounded-lg font-medium transition-colors flex items-center justify-center"
            >
              <span className="mr-2">➕</span>
              Create New Project
            </button>
            <button
              onClick={handleExportData}
              className="w-full bg-secondary-600 hover:bg-secondary-700 text-white px-4 py-3 rounded-lg font-medium transition-colors flex items-center justify-center"
            >
              <span className="mr-2">📥</span>
              Export Data
            </button>
            <button
              onClick={handleAdvancedSettings}
              className="w-full bg-warning-500 hover:bg-warning-600 text-white px-4 py-3 rounded-lg font-medium transition-colors flex items-center justify-center"
            >
              <span className="mr-2">⚙️</span>
              Advanced Settings
            </button>
          </div>
          {!authenticated && (
            <p className="mt-4 text-sm text-gray-500 text-center">
              Sign in to access these features
            </p>
          )}
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Recent Activity
          </h2>
          <div className="space-y-3">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-600">
                      {activity.type === "user" && "👤"}
                      {activity.type === "project" && "📁"}
                      {activity.type === "payment" && "💳"}
                      {activity.type === "report" && "📄"}
                      {activity.type === "system" && "🔧"}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {activity.action}
                    </p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Info Banner */}
      {!authenticated && (
        <div className="bg-primary-50 border border-primary-200 rounded-lg p-6">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <span className="text-2xl">🔒</span>
            </div>
            <div className="ml-4 flex-1">
              <h3 className="text-lg font-semibold text-primary-900 mb-1">
                Unlock Full Access
              </h3>
              <p className="text-primary-700 mb-4">
                Sign in to access advanced features, create projects, export
                data, and manage your account settings.
              </p>
              <a
                href="/login"
                className="inline-block bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
              >
                Sign In Now
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
