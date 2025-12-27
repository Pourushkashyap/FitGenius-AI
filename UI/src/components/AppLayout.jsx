import { Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../hooks/useAppContext";

export default function AppLayout() {
  const navigate = useNavigate();
  const { user, dispatch } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    navigate("/auth/signin");
  };

  const navItems = [
    { label: "Dashboard", path: "/app/dashboard", icon: "📊" },
    { label: "Workout Plan", path: "/app/workout-plan", icon: "💪" },
    { label: "Diet Plan", path: "/app/diet-plan", icon: "🥗" },
    { label: "Reports", path: "/app/reports", icon: "📈" },
    { label: "Settings", path: "/app/settings", icon: "⚙️" },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-white border-r border-gray-200 transition-all duration-300 flex flex-col`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-gray-200">
          <div className="text-2xl font-bold text-purple-600">
            {sidebarOpen ? "FitGenius AI" : "FG"}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-purple-50 transition"
            >
              <span className="text-xl">{item.icon}</span>
              {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 text-2xl font-medium text-red-600 hover:bg-red-50 rounded-lg transition"
          >
            {sidebarOpen ? "Logout" : "x"}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-gray-600 hover:text-gray-900">
            ☰
          </button>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Welcome back, {user?.name}</span>
            <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-semibold">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
