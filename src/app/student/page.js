"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  User,
  Bus,
  Clock3,
  Bell,
  MapPinned,
  QrCode,
  ArrowLeft,
  Navigation,
  ShieldCheck,
} from "lucide-react";

export default function StudentDashboard() {

  const [student, setStudent] = useState(null);

  useEffect(() => {

    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    if (currentUser) {
      setStudent(currentUser);
    }

  }, []);

  return (

    <main className="min-h-screen bg-[#030712] text-white">

      {/* Navbar */}

      <header className="border-b border-white/10 bg-[#030712]/80 backdrop-blur-md sticky top-0 z-50">

        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

          <Link
            href="/"
            className="text-3xl font-bold"
          >
            Transit
            <span className="text-blue-500">
              IQ
            </span>
          </Link>

          <div className="flex gap-3">

            <Link
              href="/tracking"
              className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-xl"
            >
              Live Tracking
            </Link>

            <Link
              href="/login"
              className="border border-white/10 px-5 py-2 rounded-xl hover:bg-white/10"
            >
              Logout
            </Link>

          </div>

        </div>

      </header>

      <div className="max-w-7xl mx-auto p-8">

        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8"
        >
          <ArrowLeft size={18} />
          Back
        </Link>

        <h1 className="text-5xl font-bold">

          Welcome,

          <span className="text-blue-500">

            {" "}
            {student?.name || "Student"}

          </span>

        </h1>

        <p className="text-gray-400 mt-3 mb-10">

          Student Dashboard

        </p>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* LEFT */}

          <div className="lg:col-span-2 space-y-8">

            {/* Stats */}

            <div className="grid md:grid-cols-4 gap-6">

              <div className="rounded-3xl bg-[#111827] border border-white/10 p-6">

                <Bus
                  className="text-blue-500 mb-4"
                  size={34}
                />

                <p className="text-gray-400">
                  Bus Number
                </p>

                <h2 className="text-2xl font-bold mt-2">
                  KL-07 AB 1234
                </h2>

              </div>

              <div className="rounded-3xl bg-[#111827] border border-white/10 p-6">

                <Clock3
                  className="text-green-500 mb-4"
                  size={34}
                />

                <p className="text-gray-400">
                  ETA
                </p>

                <h2 className="text-2xl font-bold mt-2">
                  7 Min
                </h2>

              </div>

              <div className="rounded-3xl bg-[#111827] border border-white/10 p-6">

                <Navigation
                  className="text-yellow-500 mb-4"
                  size={34}
                />

                <p className="text-gray-400">
                  Speed
                </p>

                <h2 className="text-2xl font-bold mt-2">
                  38 km/h
                </h2>

              </div>

              <div className="rounded-3xl bg-[#111827] border border-white/10 p-6">

                <ShieldCheck
                  className="text-green-500 mb-4"
                  size={34}
                />

                <p className="text-gray-400">
                  Status
                </p>

                <h2 className="text-xl font-bold text-green-400 mt-2">
                  On Route
                </h2>

              </div>

            </div>

            {/* Student Details */}

            <div className="rounded-3xl bg-[#111827] border border-white/10 p-8">

              <h2 className="text-3xl font-bold mb-8">
                Student Information
              </h2>

              <div className="grid md:grid-cols-2 gap-8">

                <div>

                  <p className="text-gray-400">
                    Name
                  </p>

                  <h3 className="text-2xl font-bold mt-2">
                    {student?.name}
                  </h3>

                </div>

                <div>

                  <p className="text-gray-400">
                    Department
                  </p>

                  <h3 className="text-2xl font-bold mt-2">
                    {student?.department}
                  </h3>

                </div>

                <div>

                  <p className="text-gray-400">
                    Student ID
                  </p>

                  <h3 className="text-2xl font-bold mt-2">
                    {student?.userId}
                  </h3>

                </div>

                <div>

                  <p className="text-gray-400">
                    Email
                  </p>

                  <h3 className="text-lg font-bold mt-2 break-all">
                    {student?.email}
                  </h3>

                </div>

              </div>

            </div>            {/* Live Tracking */}

            <Link
              href="/tracking"
              className="block rounded-3xl bg-gradient-to-r from-blue-600 to-blue-500 p-8 hover:scale-[1.02] transition"
            >

              <div className="flex items-center justify-between">

                <div>

                  <h2 className="text-3xl font-bold">
                    Live Bus Tracking
                  </h2>

                  <p className="mt-3 text-white/80">
                    View your bus location in real time
                  </p>

                </div>

                <MapPinned size={55} />

              </div>

            </Link>

          </div>

          {/* RIGHT PANEL */}

          <div className="space-y-8">

            {/* Student Profile */}

            <div className="rounded-3xl bg-[#111827] border border-white/10 p-8 text-center">

              <User
                size={75}
                className="mx-auto text-blue-500"
              />

              <h2 className="text-3xl font-bold mt-5">
                {student?.name}
              </h2>

              <p className="text-gray-400 mt-2">
                Student Portal
              </p>

            </div>

            {/* Digital Bus Pass */}

            <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-blue-500 p-8">

              <QrCode
                size={55}
                className="mb-5"
              />

              <p className="opacity-80">
                Digital Bus Pass
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {student?.userId}
              </h2>

              <p className="mt-5">
                Bus : KL-07 AB 1234
              </p>

            </div>

            {/* Notifications */}

            <div className="rounded-3xl bg-[#111827] border border-white/10 p-8">

              <Bell
                className="text-yellow-500 mb-5"
                size={36}
              />

              <h2 className="text-2xl font-bold mb-5">
                Notifications
              </h2>

              <div className="space-y-4 text-gray-300">

                <p>
                  🟢 Bus Started
                </p>

                <p>
                  📍 Bus reached Pipeline Junction
                </p>

                <p>
                  ⏳ ETA Updated : 7 Minutes
                </p>

                <p>
                  🚌 Bus arriving soon
                </p>

              </div>

            </div>

            {/* Journey */}

            <div className="rounded-3xl bg-[#111827] border border-white/10 p-8">

              <h2 className="text-2xl font-bold mb-6">
                Journey Status
              </h2>

              <div className="space-y-5">

                <div className="flex gap-4">
                  <span>✅</span>
                  <p>Boarded Bus</p>
                </div>

                <div className="flex gap-4">
                  <span>🚌</span>
                  <p>Currently Travelling</p>
                </div>

                <div className="flex gap-4">
                  <span>📍</span>
                  <p>Pipeline Junction</p>
                </div>

                <div className="flex gap-4">
                  <span>🏫</span>
                  <p>Arrival at College : 8:55 AM</p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}