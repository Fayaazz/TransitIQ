"use client";

import { useEffect, useState } from "react";

import {
  Bus,
  User,
  Route,
  MapPin,
  Clock,
} from "lucide-react";

export default function ParentDashboard() {

  const [student, setStudent] =
    useState(null);

  const [assignment, setAssignment] =
    useState(null);

  const [driver, setDriver] =
    useState(null);

  const [bus, setBus] =
    useState(null);

  const [route, setRoute] =
    useState(null);

  const [liveTrip, setLiveTrip] =
    useState(null);

  useEffect(() => {

    const currentParent =
      JSON.parse(
        localStorage.getItem("currentParent")
      );

    if (!currentParent) return;

    const users =
      JSON.parse(
        localStorage.getItem("transitUsers")
      ) || [];

    const assignments =
      JSON.parse(
        localStorage.getItem("assignments")
      ) || [];

    const buses =
      JSON.parse(
        localStorage.getItem("buses")
      ) || [];

    const routes =
      JSON.parse(
        localStorage.getItem("routes")
      ) || [];

    const trip =
      JSON.parse(
        localStorage.getItem("liveTrip")
      );

    const linkedStudent =
      users.find(
        user =>
          user.role === "student" &&
          user.parentId ===
            currentParent.parentId
      );

    if (!linkedStudent) return;

    setStudent(linkedStudent);

    const studentAssignment =
      assignments.find(
        item =>
          item.studentId ===
          linkedStudent.userId
      );

    if (!studentAssignment) return;

    setAssignment(studentAssignment);

    const assignedBus =
      buses.find(
        bus =>
          bus.busNo ===
          studentAssignment.busNo
      );

    if (assignedBus)
      setBus(assignedBus);

    const assignedDriver =
      users.find(
        user =>
          user.role === "driver" &&
          user.userId ===
            studentAssignment.driverId
      );

    if (assignedDriver)
      setDriver(assignedDriver);

    const assignedRoute =
      routes.find(
        route =>
          route.routeId ===
          studentAssignment.routeId
      );

    if (assignedRoute)
      setRoute(assignedRoute);

    if (
      trip &&
      trip.busNo ===
        studentAssignment.busNo
    ) {

      setLiveTrip(trip);

    }

  }, []);  return (

    <div className="space-y-6">

      {/* Header */}

      <div>

        <h1 className="text-3xl font-bold">

          Parent Dashboard

        </h1>

        <p className="mt-2 text-gray-400">

          Welcome! Stay updated with your child's journey.

        </p>

      </div>

      {/* Dashboard Cards */}

      <div className="grid gap-6 md:grid-cols-4">

        {/* Student */}

        <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

          <User
            size={32}
            className="mb-4 text-blue-500"
          />

          <p className="text-gray-400">

            Student

          </p>

          <h2 className="mt-2 text-xl font-bold">

            {student?.name || "-"}

          </h2>

          <p className="mt-1 text-sm text-gray-500">

            {student?.userId || "-"}

          </p>

        </div>

        {/* Bus */}

        <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

          <Bus
            size={32}
            className="mb-4 text-green-500"
          />

          <p className="text-gray-400">

            Assigned Bus

          </p>

          <h2 className="mt-2 text-xl font-bold">

            {bus?.busNo || "-"}

          </h2>

          <p className="mt-1 text-sm text-gray-500">

            {bus?.busName || "-"}

          </p>

        </div>

        {/* Driver */}

        <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

          <User
            size={32}
            className="mb-4 text-orange-500"
          />

          <p className="text-gray-400">

            Driver

          </p>

          <h2 className="mt-2 text-xl font-bold">

            {driver?.name || "-"}

          </h2>

          <p className="mt-1 text-sm text-gray-500">

            {driver?.phone || "Not Available"}

          </p>

        </div>

        {/* Live Status */}

        <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

          <Clock
            size={32}
            className="mb-4 text-purple-500"
          />

          <p className="text-gray-400">

            Trip Status

          </p>

          <h2
            className={`mt-2 text-xl font-bold ${
              liveTrip?.status === "Running"
                ? "text-green-400"
                : liveTrip?.status === "Paused"
                ? "text-yellow-400"
                : liveTrip?.status === "Completed"
                ? "text-red-400"
                : "text-blue-400"
            }`}
          >

            {liveTrip?.status || "Ready"}

          </h2>

        </div>

      </div>      {/* Journey Details & Driver Information */}

      <div className="grid gap-6 lg:grid-cols-2">

        {/* Journey Details */}

        <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

          <h2 className="mb-6 text-2xl font-bold">

            Journey Details

          </h2>

          <div className="space-y-5">

            <div className="flex items-center gap-4">

              <div className="rounded-full bg-green-600/20 p-3">

                <MapPin className="text-green-400" />

              </div>

              <div>

                <p className="text-gray-400">

                  Pickup Stop

                </p>

                <h3 className="text-lg font-semibold">

                  {assignment?.pickupStop || "-"}

                </h3>

              </div>

            </div>

            <div className="flex items-center gap-4">

              <div className="rounded-full bg-red-600/20 p-3">

                <MapPin className="text-red-400" />

              </div>

              <div>

                <p className="text-gray-400">

                  Drop Stop

                </p>

                <h3 className="text-lg font-semibold">

                  {assignment?.dropStop || "-"}

                </h3>

              </div>

            </div>

            <div className="flex items-center gap-4">

              <div className="rounded-full bg-blue-600/20 p-3">

                <Route className="text-blue-400" />

              </div>

              <div>

                <p className="text-gray-400">

                  Route

                </p>

                <h3 className="text-lg font-semibold">

                  {route?.routeName || "-"}

                </h3>

              </div>

            </div>

          </div>

        </div>

        {/* Driver Information */}

        <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

          <h2 className="mb-6 text-2xl font-bold">

            Driver Information

          </h2>

          <div className="flex items-center gap-5">

            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-orange-600 text-3xl font-bold">

              {driver?.name?.charAt(0) || "D"}

            </div>

            <div>

              <h3 className="text-xl font-bold">

                {driver?.name || "-"}

              </h3>

              <p className="text-gray-400">

                Driver ID : {driver?.userId || "-"}

              </p>

              <p className="text-gray-400">

                Phone : {driver?.phone || "Not Available"}

              </p>

            </div>

          </div>

        </div>

      </div>

      {/* Route Stops */}

      <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

        <h2 className="mb-6 text-2xl font-bold">

          Route Stops

        </h2>

        {route?.stops?.length ? (

          <div className="grid gap-4 md:grid-cols-2">

            {route.stops.map((stop, index) => (

              <div
                key={index}
                className="flex items-center gap-4 rounded-xl bg-[#1F2937] p-4"
              >

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold">

                  {index + 1}

                </div>

                <span className="font-medium">

                  {stop}

                </span>

              </div>

            ))}

          </div>

        ) : (

          <p className="text-gray-400">

            No route assigned.

          </p>

        )}

      </div>      {/* Live Bus Information */}

      <div className="grid gap-6 lg:grid-cols-2">

        {/* Live Status */}

        <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

          <h2 className="mb-6 text-2xl font-bold">

            Live Bus Status

          </h2>

          <div className="space-y-5">

            <div className="flex items-center justify-between">

              <span className="text-gray-400">

                Current Status

              </span>

              <span
                className={`rounded-full px-4 py-2 font-semibold ${
                  liveTrip?.status === "Running"
                    ? "bg-green-600/20 text-green-400"
                    : liveTrip?.status === "Paused"
                    ? "bg-yellow-600/20 text-yellow-400"
                    : liveTrip?.status === "Completed"
                    ? "bg-red-600/20 text-red-400"
                    : "bg-blue-600/20 text-blue-400"
                }`}
              >

                {liveTrip?.status || "Ready"}

              </span>

            </div>

            <div className="flex items-center justify-between">

              <span className="text-gray-400">

                Bus Number

              </span>

              <span className="font-semibold">

                {bus?.busNo || "-"}

              </span>

            </div>

            <div className="flex items-center justify-between">

              <span className="text-gray-400">

                Route

              </span>

              <span className="font-semibold">

                {route?.routeName || "-"}

              </span>

            </div>

            <div className="flex items-center justify-between">

              <span className="text-gray-400">

                ETA

              </span>

              <span className="font-semibold text-green-400">

                12 Minutes

              </span>

            </div>

          </div>

        </div>

        {/* Emergency Contact */}

        <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

          <h2 className="mb-6 text-2xl font-bold">

            Emergency Contact

          </h2>

          <div className="space-y-4">

            <div>

              <p className="text-gray-400">

                Driver

              </p>

              <h3 className="text-lg font-semibold">

                {driver?.name || "-"}

              </h3>

            </div>

            <div>

              <p className="text-gray-400">

                Phone

              </p>

              <h3 className="text-lg font-semibold">

                {driver?.phone || "Not Available"}

              </h3>

            </div>

            <div>

              <p className="text-gray-400">

                Bus

              </p>

              <h3 className="text-lg font-semibold">

                {bus?.busNo || "-"}

              </h3>

            </div>

          </div>

        </div>

      </div>

      {/* Live Map */}

      <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

        <h2 className="mb-6 text-2xl font-bold">

          Live Bus Location

        </h2>

        <div className="flex h-80 items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#1F2937]">

          <div className="text-center">

            <MapPin
              size={50}
              className="mx-auto mb-4 text-blue-500"
            />

            <h3 className="text-xl font-semibold">

              Live GPS Tracking

            </h3>

            <p className="mt-2 text-gray-400">

              The bus location will appear here while the driver is on a trip.

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}