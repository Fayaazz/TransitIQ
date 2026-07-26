"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
} from "lucide-react";

export default function ParentChangePassword() {

  const router = useRouter();

  const [parent, setParent] = useState(null);

  const [currentPassword, setCurrentPassword] =
    useState("");

  const [newPassword, setNewPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [error, setError] =
    useState("");

  useEffect(() => {

    const loggedParent =
      JSON.parse(
        localStorage.getItem("currentParent")
      );

    if (!loggedParent) {

      router.push("/login");

      return;

    }

    setParent(loggedParent);

  }, [router]);

  const handleSave = () => {

    setError("");

    if (
      !currentPassword ||
      !newPassword ||
      !confirmPassword
    ) {

      setError("Please fill all fields.");

      return;

    }

    if (
      currentPassword !==
      parent.parentPassword
    ) {

      setError(
        "Current password is incorrect."
      );

      return;

    }

    if (
      newPassword !== confirmPassword
    ) {

      setError(
        "Passwords do not match."
      );

      return;

    }

    const users =
      JSON.parse(
        localStorage.getItem("transitUsers")
      ) || [];

    const updatedUsers = users.map((user) => {

      if (
        user.parentId === parent.parentId
      ) {

        return {

          ...user,

          parentPassword: newPassword,

          parentPasswordChanged: true,

        };

      }

      return user;

    });

    localStorage.setItem(
      "transitUsers",
      JSON.stringify(updatedUsers)
    );

    const updatedParent = {

      ...parent,

      parentPassword: newPassword,

      parentPasswordChanged: true,

    };

    localStorage.setItem(
      "currentParent",
      JSON.stringify(updatedParent)
    );    alert("Password Changed Successfully!");

    router.push("/parent");

  };

  return (

    <main className="min-h-screen bg-[#030712] flex items-center justify-center px-6 text-white">

      <Link
        href="/login"
        className="absolute top-8 left-8 flex items-center gap-2 text-gray-400 hover:text-white"
      >
        <ArrowLeft size={20} />
        Back
      </Link>

      <div className="w-full max-w-lg rounded-3xl bg-[#111827] border border-white/10 p-10">

        <h1 className="text-4xl font-bold text-center">

          Change

          <span className="text-green-500">

            {" "}Password

          </span>

        </h1>

        <p className="text-center text-gray-400 mt-3">

          This is your first login.
          Please change your temporary password.

        </p>

        {/* Current Password */}

        <div className="relative mt-8">

          <div className="flex items-center rounded-xl bg-[#1F2937] px-4">

            <Lock className="text-gray-400" />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Current Password"
              value={currentPassword}
              onChange={(e) =>
                setCurrentPassword(e.target.value)
              }
              className="w-full bg-transparent p-4 outline-none"
            />

            <button
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword ? (
                <EyeOff />
              ) : (
                <Eye />
              )}
            </button>

          </div>

        </div>

        {/* New Password */}

        <div className="relative mt-4">

          <div className="flex items-center rounded-xl bg-[#1F2937] px-4">

            <Lock className="text-gray-400" />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="New Password"
              value={newPassword}
              onChange={(e) =>
                setNewPassword(e.target.value)
              }
              className="w-full bg-transparent p-4 outline-none"
            />

          </div>

        </div>

        {/* Confirm Password */}

        <div className="relative mt-4">

          <div className="flex items-center rounded-xl bg-[#1F2937] px-4">

            <Lock className="text-gray-400" />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              className="w-full bg-transparent p-4 outline-none"
            />

          </div>

        </div>

        {error && (

          <p className="text-red-500 mt-4 text-center">

            {error}

          </p>

        )}

        <button
          onClick={handleSave}
          className="w-full mt-8 bg-green-600 hover:bg-green-700 rounded-xl py-4 text-lg font-semibold transition"
        >
          Save Password
        </button>

        <div className="mt-8 rounded-2xl bg-[#1F2937] border border-white/10 p-5">

          <h3 className="font-semibold mb-3">

            Security Notice

          </h3>

          <ul className="text-sm text-gray-400 space-y-2">

            <li>
              • This password will replace your temporary password.
            </li>

            <li>
              • Use this password for all future parent logins.
            </li>

            <li>
              • Keep your password secure.
            </li>

          </ul>

        </div>

      </div>

    </main>

  );

}