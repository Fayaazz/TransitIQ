"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();

  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (
      adminId === "ADMIN001" &&
      password === "admin123"
    ) {
      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          id: "ADMIN001",
          name: "TransitIQ Admin",
          role: "admin",
        })
      );

      router.push("/admin");
    } else {
      setError("Invalid Admin Credentials");
    }
  };

  return (
    <main className="min-h-screen bg-[#030712] flex items-center justify-center px-6">

      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#111827] p-10 shadow-2xl">

        <div className="flex justify-center">

          <div className="rounded-full bg-blue-600/20 p-5">

            <ShieldCheck
              size={48}
              className="text-blue-500"
            />

          </div>

        </div>

        <h1 className="mt-8 text-center text-4xl font-bold text-white">

          TransitIQ

        </h1>

        <p className="mt-2 text-center text-gray-400">

          Admin Portal

        </p>

        <div className="mt-10 space-y-5">

          <div>

            <label className="mb-2 block text-sm text-gray-300">

              Admin ID

            </label>

            <input
              type="text"
              value={adminId}
              onChange={(e) =>
                setAdminId(e.target.value)
              }
              className="w-full rounded-xl border border-white/10 bg-[#1F2937] px-4 py-3 text-white outline-none focus:border-blue-500"
              placeholder="Enter Admin ID"
            />

          </div>

          <div>

            <label className="mb-2 block text-sm text-gray-300">

              Password

            </label>

            <div className="relative">

              <input
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                className="w-full rounded-xl border border-white/10 bg-[#1F2937] px-4 py-3 pr-12 text-white outline-none focus:border-blue-500"
                placeholder="Enter Password"
              />

              <button
                type="button"
                onClick={() => setShow(!show)}
                className="absolute right-4 top-3 text-gray-400"
              >
                {show ? <EyeOff /> : <Eye />}
              </button>

            </div>

          </div>          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <button
            onClick={handleLogin}
            className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Login to Admin Portal
          </button>

        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-center">

          <p className="text-sm text-gray-500">
            TransitIQ Transport Management System
          </p>

          <p className="mt-2 text-xs text-gray-600">
            Authorized Administrators Only
          </p>

        </div>

      </div>

    </main>
  );
}