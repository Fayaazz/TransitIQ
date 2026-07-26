"use client";

import { Database } from "lucide-react";

export default function EmptyState({
  title = "No Data",
  subtitle = "Nothing to display."
}) {
  return (
    <div className="flex h-[400px] flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 bg-[#111827]">

      <Database
        size={60}
        className="text-gray-500"
      />

      <h2 className="mt-6 text-2xl font-bold text-white">
        {title}
      </h2>

      <p className="mt-2 text-gray-400">
        {subtitle}
      </p>

    </div>
  );
}