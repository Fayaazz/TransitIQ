"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  GraduationCap,
  Users,
  Bus,
  ShieldCheck,
  User,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";

export default function LoginPage() {

  const router = useRouter();

  const [role, setRole] =
    useState("student");

  const [userId, setUserId] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [rememberMe, setRememberMe] =
    useState(false);

  const [error, setError] =
    useState("");

  useEffect(() => {

    const remembered =
      JSON.parse(
        localStorage.getItem("rememberUser")
      );

    if (remembered) {

      setUserId(
        remembered.userId
      );

      setRole(
        remembered.role
      );

      setRememberMe(true);

    }

  }, []);

  const handleLogin = () => {

    setError("");

    if (!userId || !password) {

      setError(
        "Please enter User ID and Password."
      );

      return;

    }

    const users =
      JSON.parse(
        localStorage.getItem("transitUsers")
      ) || [];

    // ===================
    // ADMIN LOGIN
    // ===================

    if (role === "admin") {

      if (
        userId === "ADMIN001" &&
        password === "admin123"
      ) {

        localStorage.setItem(
          "currentUser",
          JSON.stringify({

            role: "admin",

            name: "Administrator",

            userId: "ADMIN001",

          })
        );

        router.push("/admin");

        return;

      }

      setError(
        "Invalid Admin Credentials."
      );

      return;

    }

    let foundUser =
      users.find(

        (user) =>

          user.role === role &&

          user.userId === userId &&

          user.password === password

      );

    if (!foundUser) {

      setError(
        "Invalid ID or Password."
      );

      return;

    }

    localStorage.setItem(

      "currentUser",

      JSON.stringify(foundUser)

    );

    if (rememberMe) {

      localStorage.setItem(

        "rememberUser",

        JSON.stringify(foundUser)

      );

    } else {

      localStorage.removeItem(
        "rememberUser"
      );

    }

    switch (role) {

      case "student":

        router.push("/student");

        break;

      case "parent":

        if (
          !foundUser.parentPasswordChanged
        ) {

          router.push(
            "/parent/change-password"
          );

        } else {

          router.push("/parent");

        }

        break;

      case "driver":

        router.push("/driver");

        break;

      default:

        router.push("/");

    }

  };  return (

    <main className="min-h-screen bg-[#030712] flex items-center justify-center px-6 text-white">

      <div className="w-full max-w-2xl rounded-3xl border border-white/10 bg-[#111827] p-10 shadow-2xl">

        <h1 className="text-center text-5xl font-bold">

          Transit
          <span className="text-blue-500">
            IQ
          </span>

        </h1>

        <p className="mt-3 text-center text-gray-400">

          Smart College Bus Tracking System

        </p>

        {/* ROLE SELECTOR */}

        <div className="mt-10 grid grid-cols-4 overflow-hidden rounded-2xl bg-[#1F2937]">

          <button
            onClick={() => setRole("student")}
            className={`py-4 transition ${
              role === "student"
                ? "bg-blue-600"
                : "hover:bg-white/10"
            }`}
          >

            <GraduationCap
              className="mx-auto mb-2"
              size={22}
            />

            Student

          </button>

          <button
            onClick={() => setRole("parent")}
            className={`py-4 transition ${
              role === "parent"
                ? "bg-green-600"
                : "hover:bg-white/10"
            }`}
          >

            <Users
              className="mx-auto mb-2"
              size={22}
            />

            Parent

          </button>

          <button
            onClick={() => setRole("driver")}
            className={`py-4 transition ${
              role === "driver"
                ? "bg-orange-600"
                : "hover:bg-white/10"
            }`}
          >

            <Bus
              className="mx-auto mb-2"
              size={22}
            />

            Driver

          </button>

          <button
            onClick={() => setRole("admin")}
            className={`py-4 transition ${
              role === "admin"
                ? "bg-red-600"
                : "hover:bg-white/10"
            }`}
          >

            <ShieldCheck
              className="mx-auto mb-2"
              size={22}
            />

            Admin

          </button>

        </div>

        {/* USER ID */}

        <div className="mt-8 flex items-center rounded-xl bg-[#1F2937] px-4">

          <User
            className="text-gray-400"
            size={20}
          />

          <input
            type="text"
            value={userId}
            onChange={(e)=>setUserId(e.target.value)}
            placeholder={
              role==="student"
              ? "Student ID"
              : role==="parent"
              ? "Parent ID"
              : role==="driver"
              ? "Driver ID"
              : "Admin ID"
            }
            className="w-full bg-transparent p-4 outline-none"
          />

        </div>

        {/* PASSWORD */}

        <div className="mt-4 flex items-center rounded-xl bg-[#1F2937] px-4">

          <Lock
            className="text-gray-400"
            size={20}
          />

          <input
            type={
              showPassword
                ? "text"
                : "password"
            }
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            placeholder="Password"
            className="w-full bg-transparent p-4 outline-none"
          />

          <button
            onClick={() =>
              setShowPassword(
                !showPassword
              )
            }
          >

            {showPassword
              ? <EyeOff size={20}/>
              : <Eye size={20}/>
            }

          </button>

        </div>

        {error && (

          <p className="mt-4 text-center text-red-500">

            {error}

          </p>

        )}

        <div className="mt-6 flex items-center justify-between">

          <label className="flex items-center gap-2 text-gray-400">

            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e)=>
                setRememberMe(
                  e.target.checked
                )
              }
            />

            Remember Me

          </label>

          <button className="text-blue-400 hover:text-blue-300">

            Forgot Password?

          </button>

        </div>

        <button
          onClick={handleLogin}
          className={`mt-8 w-full rounded-xl py-4 text-lg font-semibold transition ${
            role==="student"
            ? "bg-blue-600 hover:bg-blue-700"
            : role==="parent"
            ? "bg-green-600 hover:bg-green-700"
            : role==="driver"
            ? "bg-orange-600 hover:bg-orange-700"
            : "bg-red-600 hover:bg-red-700"
          }`}
        >

          Login as {role.charAt(0).toUpperCase()+role.slice(1)}

        </button>        {/* Create Account */}

        <div className="mt-6 text-center">

          {role !== "parent" ? (

            <>

              <p className="text-gray-400">

                Don't have an account?

              </p>

              <Link
                href="/signup"
                className="font-semibold text-blue-500 hover:text-blue-400"
              >

                Create Account

              </Link>

            </>

          ) : (

            <p className="text-gray-400">

              Parent accounts are automatically created
              when a student registers.

            </p>

          )}

        </div>

        {/* Login Instructions */}

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#1F2937] p-5">

          <h3 className="mb-4 text-lg font-semibold">

            Login Instructions

          </h3>

          {role === "student" && (

            <div className="space-y-2 text-sm text-gray-400">

              <p>• Login using your Student ID.</p>

              <p>• Use the password you created during signup.</p>

              <p>• Track your assigned bus in real time.</p>

            </div>

          )}

          {role === "parent" && (

            <div className="space-y-2 text-sm text-gray-400">

              <p>• Login using the Parent ID.</p>

              <p>• Use the temporary password provided during student registration.</p>

              <p>• You will be asked to change your password on your first login.</p>

            </div>

          )}

          {role === "driver" && (

            <div className="space-y-2 text-sm text-gray-400">

              <p>• Login using your Driver ID.</p>

              <p>• Start and stop live GPS tracking from the Driver Dashboard.</p>

              <p>• Only assigned drivers can operate a bus.</p>

            </div>

          )}

          {role === "admin" && (

            <div className="space-y-2 text-sm text-gray-400">

              <p>• Administrator Portal</p>

              <p>Admin ID : <span className="text-red-400">ADMIN001</span></p>

              <p>Password : <span className="text-red-400">admin123</span></p>

            </div>

          )}

        </div>

      </div>

    </main>

  );

}