"use client";

import { useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";

import { Input } from "@/components/UI/Input";

export default function PasswordField({
  value,
  onChange,
  disabled = false,
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-2">

      <label className="text-sm font-medium text-gray-300">
        Password
      </label>

      <div className="relative">

        {/* Lock Icon */}

        <Lock
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
        />

        {/* Input */}

        <Input
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={onChange}
          disabled={disabled}
          placeholder="Enter your password"
          className="h-12 pl-11 pr-11"
        />

        {/* Eye Toggle */}

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-blue-400"
        >
          {showPassword ? (
            <EyeOff size={18} />
          ) : (
            <Eye size={18} />
          )}
        </button>

      </div>

    </div>
  );
}