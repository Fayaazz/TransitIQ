"use client";

import {
  LayoutDashboard,
  GraduationCap,
  Users,
  Bus,
  Map,
  Route,
  Activity,
  Settings,
  LogOut,
} from "lucide-react";

const menuItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    id: "students",
    label: "Students",
    icon: GraduationCap,
  },
  {
    id: "parents",
    label: "Parents",
    icon: Users,
  },
  {
    id: "drivers",
    label: "Drivers",
    icon: Users,
  },
  {
    id: "buses",
    label: "Buses",
    icon: Bus,
  },
  {
    id: "routes",
    label: "Routes",
    icon: Route,
  },
  {
    id: "assignments",
    label: "Assignments",
    icon: Map,
  },
  {
    id: "live",
    label: "Live Trips",
    icon: Activity,
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
  },
];

export default function Sidebar({
  activeTab,
  setActiveTab,
}) {
  return (
    <aside className="w-72 h-screen bg-[#111827] border-r border-white/10 flex flex-col">

      {/* Logo */}

      <div className="p-8 border-b border-white/10">

        <h1 className="text-3xl font-bold text-white">

          Transit

          <span className="text-blue-500">

            IQ

          </span>

        </h1>

        <p className="mt-2 text-sm text-gray-400">

          Smart College Bus Tracking

        </p>

      </div>

      {/* Menu */}

      <div className="flex-1 p-4 space-y-2">

        {menuItems.map((item) => {

          const Icon = item.icon;

          return (

            <button
              key={item.id}
              onClick={() =>
                setActiveTab(item.id)
              }
              className={`w-full flex items-center gap-4 rounded-xl px-4 py-3 transition-all duration-200 ${
                activeTab === item.id
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-gray-300 hover:bg-[#1F2937]"
              }`}
            >

              <Icon size={20} />

              <span className="font-medium">

                {item.label}

              </span>

            </button>

          );

        })}

      </div>

      {/* Footer */}

      <div className="border-t border-white/10 p-4">

        <button
          onClick={() => {

            localStorage.removeItem("currentUser");

            window.location.href = "/login";

          }}
          className="w-full flex items-center gap-4 rounded-xl px-4 py-3 text-red-400 hover:bg-red-500/10 transition"
        >

          <LogOut size={20} />

          Logout

        </button>

      </div>

    </aside>
  );
}