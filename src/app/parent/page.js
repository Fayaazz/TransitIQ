"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  User,
  Bus,
  MapPinned,
  Bell,
  Phone,
  Clock3,
  ArrowLeft,
} from "lucide-react";

export default function ParentDashboard() {

  const [student, setStudent] = useState(null);

  const [busData, setBusData] = useState({
    tripStarted: false,
    speed: 0,
    lastUpdated: "--",
  });

  useEffect(() => {

    const parent = JSON.parse(
      localStorage.getItem("currentParent")
    );

    if (parent) {
      setStudent(parent);
    }

    const bus = JSON.parse(
      localStorage.getItem("busData")
    );

    if (bus) {
      setBusData(bus);
    }

  }, []);

  return (

    <main className="min-h-screen bg-[#030712] text-white">

      {/* Navbar */}

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#030712]/80 backdrop-blur-md">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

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
              className="rounded-xl bg-blue-600 px-5 py-2 hover:bg-blue-700"
            >
              Track Bus
            </Link>

            <Link
              href="/login"
              className="rounded-xl border border-white/10 px-5 py-2 hover:bg-white/10"
            >
              Logout
            </Link>

          </div>

        </div>

      </header>

      <div className="mx-auto max-w-7xl p-8">

        <Link
          href="/login"
          className="mb-8 inline-flex items-center gap-2 text-gray-400 hover:text-white"
        >
          <ArrowLeft size={18} />
          Back
        </Link>

        <h1 className="text-5xl font-bold">

          Welcome,

          <span className="text-green-500">

            {" "}
            Parent

          </span>

        </h1>

        <p className="mt-2 mb-10 text-gray-400">

          Parent Dashboard

        </p>

        <div className="grid gap-8 lg:grid-cols-3">

          {/* LEFT */}

          <div className="space-y-8 lg:col-span-2">

            {/* Top Cards */}

            <div className="grid gap-6 md:grid-cols-3">

              <div className="rounded-3xl border border-white/10 bg-[#111827] p-8">

                <Bus
                  className="mb-4 text-blue-500"
                  size={34}
                />

                <p className="text-gray-400">
                  Assigned Bus
                </p>

                <h2 className="mt-2 text-3xl font-bold">
                  KL-07 AB 1234
                </h2>

              </div>

              <div className="rounded-3xl border border-white/10 bg-[#111827] p-8">

                <Clock3
                  className="mb-4 text-green-500"
                  size={34}
                />

                <p className="text-gray-400">
                  ETA
                </p>

                <h2 className="mt-2 text-3xl font-bold">

                  7 Min

                </h2>

              </div>

              <div className="rounded-3xl border border-white/10 bg-[#111827] p-8">

                <MapPinned
                  className="mb-4 text-red-500"
                  size={34}
                />

                <p className="text-gray-400">

                  Bus Status

                </p>

                <h2
                  className={`mt-2 text-2xl font-bold ${
                    busData.tripStarted
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {busData.tripStarted
                    ? "On Route"
                    : "Not Started"}
                </h2>

              </div>

            </div>            {/* Child Information */}

            <div className="rounded-3xl bg-[#111827] border border-white/10 p-8">

              <h2 className="text-3xl font-bold mb-6">
                Child Information
              </h2>

              <div className="space-y-4 text-lg">

                <p>
                  👨‍🎓 Student :
                  <span className="font-semibold ml-2">
                    {student?.name || "N/A"}
                  </span>
                </p>

                <p>
                  🆔 Student ID :
                  <span className="font-semibold ml-2">
                    {student?.userId || "N/A"}
                  </span>
                </p>

                <p>
                  🏫 Department :
                  <span className="font-semibold ml-2">
                    {student?.department || "N/A"}
                  </span>
                </p>

                <p>
                  📧 Email :
                  <span className="font-semibold ml-2">
                    {student?.email || "N/A"}
                  </span>
                </p>

                <p>
                  📱 Phone :
                  <span className="font-semibold ml-2">
                    {student?.phone || "N/A"}
                  </span>
                </p>

                <p>
                  🚌 Bus :
                  <span className="font-semibold ml-2">
                    KL-07 AB 1234
                  </span>
                </p>

                <p>
                  ✅ Boarding Status :
                  <span className="text-green-400 font-semibold ml-2">
                    Boarded
                  </span>
                </p>

              </div>

            </div>

            {/* Live Tracking */}

            <Link
              href="/tracking"
              className="block rounded-3xl bg-blue-600 hover:bg-blue-700 transition p-8"
            >

              <h2 className="text-3xl font-bold">

                Track My Child

              </h2>

              <p className="mt-3 opacity-80">

                View the live location of the assigned bus →

              </p>

            </Link>

          </div>

          {/* RIGHT SIDE */}

          <div className="space-y-8">

            {/* Parent Card */}

            <div className="rounded-3xl bg-[#111827] border border-white/10 p-8 text-center">

              <User
                size={70}
                className="mx-auto text-green-500"
              />

              <h2 className="text-3xl font-bold mt-5">

                Parent Portal

              </h2>

              <p className="text-gray-400">

                Connected Successfully

              </p>

            </div>

            {/* Driver Contact */}

            <div className="rounded-3xl bg-[#111827] border border-white/10 p-8">

              <Phone
                className="text-blue-500 mb-5"
                size={36}
              />

              <p className="text-gray-400">

                Driver Contact

              </p>

              <h2 className="text-3xl font-bold mt-3">

                +91 9876543210

              </h2>

            </div>            {/* Notifications */}

            <div className="rounded-3xl bg-[#111827] border border-white/10 p-8">

              <Bell
                className="text-yellow-500 mb-5"
                size={36}
              />

              <h2 className="text-3xl font-bold mb-5">

                Notifications

              </h2>

              <div className="space-y-4 text-gray-300">

                <p>
                  {busData.tripStarted
                    ? "🟢 Bus has started its trip."
                    : "🔴 Bus has not started yet."}
                </p>

                <p>
                  📍 Last Updated :
                  {" "}
                  {busData.lastUpdated || "--"}
                </p>

                <p>
                  🚍 Current Speed :
                  {" "}
                  {busData.speed || 0}
                  {" "}
                  km/h
                </p>

                <p>
                  🚌 Route :
                  ICET → Muvattupuzha
                </p>

              </div>

            </div>

            {/* Live Status */}

            <div className="rounded-3xl bg-[#111827] border border-white/10 p-8">

              <h2 className="text-2xl font-bold mb-4">

                Live Bus Information

              </h2>

              <div className="space-y-3">

                <div className="flex justify-between">

                  <span className="text-gray-400">
                    Status
                  </span>

                  <span
                    className={
                      busData.tripStarted
                        ? "text-green-400 font-semibold"
                        : "text-red-400 font-semibold"
                    }
                  >
                    {busData.tripStarted
                      ? "On Route"
                      : "Not Started"}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="text-gray-400">
                    Speed
                  </span>

                  <span>
                    {busData.speed || 0} km/h
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="text-gray-400">
                    Last Updated
                  </span>

                  <span>
                    {busData.lastUpdated || "--"}
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </main>

  );

}