"use client";

import { Mail } from "lucide-react";
import { Input } from "@/components/UI/Input";

export default function EmailField({
  value,
  onChange,
  disabled = false,
}) {
  return (
    <div className="space-y-2">

      <label className="text-sm font-medium text-gray-300">
        Email Address
      </label>

      <div className="relative">

        <Mail
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
        />

        <Input
          type="email"
          value={value}
          onChange={onChange}
          disabled={disabled}
          placeholder="Enter your college email"
          className="h-12 pl-11"
        />

      </div>

    </div>
  );
}