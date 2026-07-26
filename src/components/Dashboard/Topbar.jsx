"use client";

import { Bell, Search, UserCircle } from "lucide-react";

export default function Topbar({ activeTab }) {
  const title =
    activeTab.charAt(0).toUpperCase() + activeTab.slice(1);

  return (
    <header className="h-20 bg-[#111827] border-b border-white/10 flex items-center justify-between px-8">

      <div>
        <h1 className="text-3xl font-bold text-white">
          {title}
        </h1>

        <p className="text-sm text-gray-400 mt-1">
          TransitIQ Transport Management System
        </p>
      </div>

      <div className="flex items-center gap-5">

        {/* Search */}

        <div className="relative">

          <Search
            className="absolute left-4 top-3 text-gray-400"
            size={18}
          />

          <input
            type="text"
            placeholder="Search..."
            className="w-72 rounded-xl border border-white/10 bg-[#1F2937] py-3 pl-12 pr-4 text-white outline-none focus:border-blue-500"
          />

        </div>

        {/* Notification */}

        <button className="relative rounded-xl bg-[#1F2937] p-3 hover:bg-[#374151] transition">

          <Bell size={20} className="text-white" />

          <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500"></span>

        </button>

        {/* Admin */}

        <div className="flex items-center gap-3 rounded-xl bg-[#1F2937] px-4 py-2">

          <UserCircle
            size={34}
            className="text-blue-500"
          />

          <div>

            <p className="font-semibold text-white">
              TransitIQ Admin
            </p>

            <p className="text-xs text-gray-400">
              Administrator
            </p>

          </div>

        </div>

      </div>

    </header>
  );
}