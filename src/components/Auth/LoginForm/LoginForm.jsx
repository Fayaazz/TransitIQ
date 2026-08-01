"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

import EmailField from "../Fields/EmailField";
import PasswordField from "../Fields/PasswordField";

import { Button } from "@/components/UI/Button";

import { login } from "@/services/authService";
import { getUserProfile } from "@/services/userService";
import { getDashboardRoute } from "@/services/roleService";

export default function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      // Firebase Authentication
      const user = await login(email, password);

      // Get Firestore User Profile
      const profile = await getUserProfile(user.uid);

      // Redirect based on role
      const dashboard = getDashboardRoute(profile.role);

      router.push(dashboard);

    } catch (err) {
      setError(err.message || "Failed to sign in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Heading */}

      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-white">
          Welcome Back
        </h2>

        <p className="mt-2 text-gray-400">
          Sign in to continue to TransitIQ
        </p>
      </div>

      {/* Login Form */}

      <form
        onSubmit={handleLogin}
        className="space-y-6"
      >
        <EmailField
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
        />

        <PasswordField
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={loading}
        />

        <div className="flex justify-end">
          <button
            type="button"
            className="text-sm text-blue-400 transition hover:text-blue-300"
          >
            Forgot Password?
          </button>
        </div>

        {error && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <motion.div
          whileHover={{
            scale: 1.02,
            y: -2,
          }}
          whileTap={{
            scale: 0.98,
          }}
        >
          <Button
            type="submit"
            disabled={loading}
            className="
              h-12
              w-full
              rounded-xl
              bg-gradient-to-r
              from-blue-600
              to-blue-500
              text-base
              font-semibold
              text-white
              shadow-lg
              shadow-blue-600/20
              transition-all
              duration-300
              hover:shadow-blue-500/40
            "
          >
            {loading ? "Signing In..." : "Sign In"}
          </Button>
        </motion.div>
      </form>
    </div>
  );
}