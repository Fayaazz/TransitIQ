"use client";

import { Search } from "lucide-react";

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search..."
}) {
  return (
    <div className="relative w-full">

      <Search
        size={18}
        className="absolute left-4 top-3.5 text-gray-400"
      />

      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-[#111827] py-3 pl-12 pr-4 text-white outline-none focus:border-blue-500"
      />

    </div>
  );
}