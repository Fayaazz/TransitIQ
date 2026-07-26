"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ref, onValue } from "firebase/database";
import { db } from "../../lib/firebase";
import Map from "../../components/Tracking/Map";

export default function TrackingPage() {

  const [busData, setBusData] = useState({

    busNo: "KL-07 AB 1234",

    driver: "Waiting...",

    route: "Thodupuzha ↔ ICET",

    latitude: 0,

    longitude: 0,

    speed: 0,

    tripStarted: false,

    timestamp: "--",

    eta: "Calculating...",

    nextStop: "Waiting for Driver",

    distance: "--",

  });

  useEffect(() => {

    const busRef = ref(db, "busLocation");

    const unsubscribe = onValue(

      busRef,

      (snapshot) => {

        const data = snapshot.val();

        if (data) {

          setBusData({

            busNo:
              data.busNo ||
              "KL-07 AB 1234",

            driver:
              data.driver ||
              "Driver",

            route:
              data.route ||
              "Thodupuzha ↔ ICET",

            latitude:
              data.latitude,

            longitude:
              data.longitude,

            speed:
              Math.round(data.speed || 0),

            tripStarted:
              data.tripStarted,

            timestamp:
              data.timestamp ||
              "--",

            eta:
              data.eta ||
              "7 Min",

            nextStop:
              data.nextStop ||
              "Vazhakulam",

            distance:
              data.distance ||
              "2.8 km",

          });

        }

      }

    );

    return () => unsubscribe();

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

          <div className="flex gap-4">

            <Link
              href="/"
              className="rounded-xl border border-white/10 px-5 py-2 hover:bg-white/10 transition"
            >
              Home
            </Link>

            <button
              className={`rounded-xl px-5 py-2 font-semibold ${
                busData.tripStarted
                  ? "bg-green-600"
                  : "bg-red-600"
              }`}
            >

              {busData.tripStarted
                ? "🟢 LIVE"
                : "🔴 OFFLINE"}

            </button>

          </div>

        </div>

      </header>

      <section className="mx-auto grid max-w-[1700px] grid-cols-1 gap-8 px-8 py-8 lg:grid-cols-[2.3fr_1fr]">

        {/* MAP */}

        <div className="h-[900px] overflow-hidden rounded-3xl border border-white/10 shadow-2xl">

          <Map />

        </div>        {/* Right Panel */}

        <div className="space-y-6 sticky top-24 h-fit">

          {/* Assigned Bus */}

          <div className="rounded-3xl bg-[#111827] border border-white/10 p-6">

            <h2 className="text-2xl font-bold mb-5">

              Assigned Bus

            </h2>

            <div className="space-y-4 text-gray-300">

              <p>

                <span className="font-semibold text-white">

                  Bus No :

                </span>

                {" "}

                {busData.busNo}

              </p>

              <p>

                <span className="font-semibold text-white">

                  Driver :

                </span>

                {" "}

                {busData.driver}

              </p>

              <p>

                <span className="font-semibold text-white">

                  Route :

                </span>

                {" "}

                {busData.route}

              </p>

            </div>

          </div>

          {/* Current Status */}

          <div className="rounded-3xl bg-[#111827] border border-white/10 p-6">

            <h2 className="text-2xl font-bold mb-5">

              Current Status

            </h2>

            <div className="flex items-center gap-3">

              <div
                className={`h-3 w-3 rounded-full animate-pulse ${
                  busData.tripStarted
                    ? "bg-green-500"
                    : "bg-red-500"
                }`}
              />

              <span
                className={`font-semibold ${
                  busData.tripStarted
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >

                {busData.tripStarted
                  ? "Bus is On Route"
                  : "Trip Not Started"}

              </span>

            </div>

          </div>

          {/* Live Bus Data */}

          <div className="rounded-3xl bg-[#111827] border border-white/10 p-6">

            <h2 className="text-2xl font-bold mb-5">

              Live Bus Data

            </h2>

            <div className="space-y-5">

              <div>

                <p className="text-gray-400 text-sm">

                  ETA

                </p>

                <h1 className="text-5xl font-bold text-blue-500">

                  {busData.eta}

                </h1>

              </div>

              <div>

                <p className="text-gray-400 text-sm">

                  Speed

                </p>

                <h2 className="text-3xl font-bold">

                  {busData.speed} km/h

                </h2>

              </div>

              <div>

                <p className="text-gray-400 text-sm">

                  Distance Remaining

                </p>

                <h2 className="text-3xl font-bold">

                  {busData.distance}

                </h2>

              </div>

              <div>

                <p className="text-gray-400 text-sm">

                  Last Updated

                </p>

                <h2 className="text-lg font-semibold">

                  {busData.timestamp}

                </h2>

              </div>

            </div>

          </div>

          {/* GPS Coordinates */}

          <div className="rounded-3xl bg-[#111827] border border-white/10 p-6">

            <h2 className="text-2xl font-bold mb-5">

              Live GPS

            </h2>

            <div className="space-y-3">

              <p>

                <span className="font-semibold">

                  Latitude :

                </span>

                {" "}

                {busData.latitude || "--"}

              </p>

              <p>

                <span className="font-semibold">

                  Longitude :

                </span>

                {" "}

                {busData.longitude || "--"}

              </p>

            </div>

          </div>          {/* Next Stop */}

          <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-blue-500 p-6">

            <p className="uppercase text-sm opacity-80">
              Next Stop
            </p>

            <h2 className="text-3xl font-bold mt-2">
              {busData.nextStop}
            </h2>

            <p className="mt-3 text-white/80">
              ETA : {busData.eta}
            </p>

          </div>

          {/* Notifications */}

          <div className="rounded-3xl bg-[#111827] border border-white/10 p-6">

            <h2 className="text-2xl font-bold mb-5">
              Live Notifications
            </h2>

            <div className="space-y-4">

              <div className="flex gap-3">

                <span>
                  {busData.tripStarted ? "🟢" : "🔴"}
                </span>

                <p>

                  {busData.tripStarted
                    ? "Trip Started Successfully"
                    : "Waiting for Driver"}

                </p>

              </div>

              <div className="flex gap-3">

                <span>📍</span>

                <p>

                  Live GPS Connected

                </p>

              </div>

              <div className="flex gap-3">

                <span>🚍</span>

                <p>

                  Current Speed :
                  {" "}
                  {busData.speed}
                  {" "}
                  km/h

                </p>

              </div>

              <div className="flex gap-3">

                <span>⏰</span>

                <p>

                  Last Update :
                  {" "}
                  {busData.timestamp}

                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>

  );

}