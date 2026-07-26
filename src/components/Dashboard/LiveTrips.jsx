"use client";

import { useEffect, useState } from "react";

import {
  Bus,
  Route,
  User,
  Activity,
} from "lucide-react";

export default function LiveTrips() {

  const [trip, setTrip] =
    useState(null);

  useEffect(() => {

    const liveTrip =
      JSON.parse(
        localStorage.getItem("liveTrip")
      );

    if (liveTrip) {

      setTrip(liveTrip);

    }

  }, []);  return (

    <div className="space-y-6">

      {/* Header */}

      <div>

        <h1 className="text-3xl font-bold">

          Live Trips

        </h1>

        <p className="mt-2 text-gray-400">

          Monitor all currently running bus trips.

        </p>

      </div>

      {!trip ? (

        <div className="rounded-3xl border border-dashed border-white/10 bg-[#111827] py-20 text-center">

          <Activity
            size={60}
            className="mx-auto mb-4 text-gray-500"
          />

          <h2 className="text-2xl font-bold">

            No Active Trips

          </h2>

          <p className="mt-3 text-gray-400">

            Start a trip from the Driver Dashboard to see it here.

          </p>

        </div>

      ) : (

        <div className="grid gap-6 md:grid-cols-4">

          {/* Bus */}

          <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

            <Bus
              size={32}
              className="mb-4 text-blue-500"
            />

            <p className="text-gray-400">

              Bus

            </p>

            <h2 className="mt-2 text-xl font-bold">

              {trip.busNo}

            </h2>

            <p className="mt-2 text-gray-500">

              {trip.busName}

            </p>

          </div>

          {/* Driver */}

          <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

            <User
              size={32}
              className="mb-4 text-green-500"
            />

            <p className="text-gray-400">

              Driver

            </p>

            <h2 className="mt-2 text-xl font-bold">

              {trip.driverName}

            </h2>

            <p className="mt-2 text-gray-500">

              {trip.driverId}

            </p>

          </div>

          {/* Route */}

          <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

            <Route
              size={32}
              className="mb-4 text-orange-500"
            />

            <p className="text-gray-400">

              Route

            </p>

            <h2 className="mt-2 text-xl font-bold">

              {trip.routeId}

            </h2>

            <p className="mt-2 text-gray-500">

              {trip.routeName}

            </p>

          </div>

          {/* Status */}

          <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

            <Activity
              size={32}
              className="mb-4 text-red-500"
            />

            <p className="text-gray-400">

              Status

            </p>

            <h2
              className={`mt-2 text-xl font-bold ${
                trip.status === "Running"
                  ? "text-green-400"
                  : trip.status === "Paused"
                  ? "text-yellow-400"
                  : "text-red-400"
              }`}
            >

              {trip.status}

            </h2>

          </div>

        </div>

      )}      {trip && (

        <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

          <h2 className="mb-6 text-2xl font-bold">

            Trip Details

          </h2>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b border-white/10 text-left">

                  <th className="py-4">

                    Bus

                  </th>

                  <th>

                    Driver

                  </th>

                  <th>

                    Route

                  </th>

                  <th>

                    Status

                  </th>

                  <th>

                    Started

                  </th>

                  <th>

                    Last Updated

                  </th>

                </tr>

              </thead>

              <tbody>

                <tr className="border-b border-white/5">

                  <td className="py-4">

                    {trip.busNo}

                  </td>

                  <td>

                    {trip.driverName}

                  </td>

                  <td>

                    {trip.routeName}

                  </td>

                  <td>

                    <span
                      className={`rounded-full px-3 py-1 text-sm font-semibold ${
                        trip.status === "Running"
                          ? "bg-green-600/20 text-green-400"
                          : trip.status === "Paused"
                          ? "bg-yellow-600/20 text-yellow-400"
                          : "bg-red-600/20 text-red-400"
                      }`}
                    >

                      {trip.status}

                    </span>

                  </td>

                  <td>

                    {trip.startedAt || "-"}

                  </td>

                  <td>

                    {trip.updatedAt || "-"}

                  </td>

                </tr>

              </tbody>

            </table>

          </div>

        </div>

      )}

    </div>

  );

}