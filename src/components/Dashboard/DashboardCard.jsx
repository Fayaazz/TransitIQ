"use client";

import { ArrowUpRight } from "lucide-react";

export default function DashboardCard({
  title,
  value,
  icon: Icon,
  color = "text-blue-500",
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#111827] p-6 transition hover:border-blue-500/40 hover:shadow-xl">

      <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="flex items-start justify-between">

        <div>

          <p className="text-sm text-gray-400">
            {title}
          </p>

          <h2 className="mt-3 text-4xl font-bold text-white">
            {value}
          </h2>

        </div>

        <div
          className={`rounded-2xl bg-white/5 p-4 ${color}`}
        >
          {Icon && <Icon size={28} />}
        </div>

      </div>

      <div className="mt-8 flex items-center justify-between">

        <span className="text-sm text-gray-500">
          Live Data
        </span>

        <ArrowUpRight
          size={18}
          className="text-blue-500"
        />

      </div>

    </div>
  );
}