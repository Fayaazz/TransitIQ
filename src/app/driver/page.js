"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

import {
  Bus,
  Play,
  Square,
  MapPinned,
  Gauge,
  Clock3,
  User,
  Navigation,
} from "lucide-react";

import { db } from "../../lib/firebase";
import { ref, set } from "firebase/database";

export default function DriverDashboard() {

  const watchId = useRef(null);

  const [driver, setDriver] = useState(null);

  const [tripStarted, setTripStarted] =
    useState(false);

  const [location, setLocation] =
    useState({

      latitude: null,

      longitude: null,

      speed: 0,

      timestamp: "--",

    });

  useEffect(() => {

    const currentDriver =
      JSON.parse(
        localStorage.getItem("currentUser")
      );

    if (currentDriver) {

      setDriver(currentDriver);

    }

  }, []);

  const startTrip = () => {

    if (!navigator.geolocation) {

      alert(
        "Geolocation is not supported."
      );

      return;

    }

    setTripStarted(true);

    watchId.current =
      navigator.geolocation.watchPosition(

        async (position) => {

          const latitude =
            position.coords.latitude;

          const longitude =
            position.coords.longitude;

          const speed =
            position.coords.speed || 0;

          const timestamp =
            new Date().toLocaleTimeString();

          setLocation({

            latitude,

            longitude,

            speed:
              Math.round(speed * 3.6),

            timestamp,

          });

          await set(
            ref(db, "busLocation"),

            {

              latitude,

              longitude,

              speed:
                Math.round(speed * 3.6),

              timestamp,

              tripStarted: true,

              driver:
                driver?.name ||
                "Driver",

              busNo:
                "KL-07 AB 1234",

              route:
                "ICET ↔ Muvattupuzha",

              eta:
                "7 Min",

              nextStop:
                "Vazhakulam",

              distance:
                "2.8 km",

            }

          );

        },

        (error) => {

          alert(error.message);

        },

        {

          enableHighAccuracy: true,

          timeout: 10000,

          maximumAge: 0,

        }

      );

  };

  const endTrip = async () => {

    if (watchId.current) {

      navigator.geolocation.clearWatch(
        watchId.current
      );

    }

    setTripStarted(false);

    await set(

      ref(db, "busLocation"),

      {

        ...location,

        tripStarted: false,

        driver:
          driver?.name ||
          "Driver",

        busNo:
          "KL-07 AB 1234",

        route:
          "ICET ↔ Muvattupuzha",

      }

    );

  };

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

              Live Map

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

        <h1 className="text-5xl font-bold">

          Welcome,

          <span className="text-orange-500">

            {" "}Driver

          </span>

        </h1>

        <p className="mt-3 text-gray-400">

          Live GPS Driver Dashboard

        </p>        <div className="grid lg:grid-cols-3 gap-8 mt-10">

          {/* LEFT SIDE */}

          <div className="lg:col-span-2 space-y-8">

            {/* Top Cards */}

            <div className="grid md:grid-cols-3 gap-6">

              <div className="rounded-3xl bg-[#111827] border border-white/10 p-8">

                <Bus className="text-blue-500 mb-4" size={36} />

                <p className="text-gray-400">
                  Assigned Bus
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  KL-07 AB 1234
                </h2>

              </div>

              <div className="rounded-3xl bg-[#111827] border border-white/10 p-8">

                <Gauge className="text-green-500 mb-4" size={36} />

                <p className="text-gray-400">
                  Current Speed
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  {location.speed} km/h
                </h2>

              </div>

              <div className="rounded-3xl bg-[#111827] border border-white/10 p-8">

                <Clock3 className="text-orange-500 mb-4" size={36} />

                <p className="text-gray-400">
                  Trip Status
                </p>

                <h2
                  className={`text-2xl font-bold mt-2 ${
                    tripStarted
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {tripStarted
                    ? "On Route"
                    : "Not Started"}
                </h2>

              </div>

            </div>

            {/* Driver Information */}

            <div className="rounded-3xl bg-[#111827] border border-white/10 p-8">

              <h2 className="text-3xl font-bold mb-6">

                Driver Information

              </h2>

              <div className="space-y-4 text-lg">

                <p>

                  👤 Name :
                  <span className="font-semibold ml-2">

                    {driver?.name || "Loading..."}

                  </span>

                </p>

                <p>

                  🆔 Driver ID :
                  <span className="font-semibold ml-2">

                    {driver?.userId || "--"}

                  </span>

                </p>

                <p>

                  🚌 Assigned Bus :
                  <span className="font-semibold ml-2">

                    KL-07 AB 1234

                  </span>

                </p>

                <p>

                  🛣 Route :
                  <span className="font-semibold ml-2">

                    ICET ↔ Muvattupuzha

                  </span>

                </p>

              </div>

            </div>

            {/* Trip Controls */}

            <div className="rounded-3xl bg-[#111827] border border-white/10 p-8">

              <h2 className="text-3xl font-bold mb-6">

                Trip Controls

              </h2>

              <div className="flex gap-5">

                <button
                  onClick={startTrip}
                  disabled={tripStarted}
                  className="flex items-center gap-3 rounded-xl bg-green-600 px-8 py-4 hover:bg-green-700 disabled:opacity-50"
                >

                  <Play />

                  Start Trip

                </button>

                <button
                  onClick={endTrip}
                  disabled={!tripStarted}
                  className="flex items-center gap-3 rounded-xl bg-red-600 px-8 py-4 hover:bg-red-700 disabled:opacity-50"
                >

                  <Square />

                  End Trip

                </button>

              </div>

            </div>            {/* Live GPS */}

            <div className="rounded-3xl bg-[#111827] border border-white/10 p-8">

              <h2 className="text-3xl font-bold mb-6">

                Live GPS

              </h2>

              <div className="grid md:grid-cols-2 gap-6">

                <div>

                  <p className="text-gray-400 mb-2">

                    Latitude

                  </p>

                  <h2 className="text-xl font-bold break-all">

                    {location.latitude ?? "--"}

                  </h2>

                </div>

                <div>

                  <p className="text-gray-400 mb-2">

                    Longitude

                  </p>

                  <h2 className="text-xl font-bold break-all">

                    {location.longitude ?? "--"}

                  </h2>

                </div>

                <div>

                  <p className="text-gray-400 mb-2">

                    Speed

                  </p>

                  <h2 className="text-xl font-bold">

                    {location.speed} km/h

                  </h2>

                </div>

                <div>

                  <p className="text-gray-400 mb-2">

                    Last Updated

                  </p>

                  <h2 className="text-xl font-bold">

                    {location.timestamp}

                  </h2>

                </div>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="space-y-8">

            {/* Driver Profile */}

            <div className="rounded-3xl bg-[#111827] border border-white/10 p-8 text-center">

              <User
                size={70}
                className="mx-auto text-orange-500"
              />

              <h2 className="text-3xl font-bold mt-5">

                {driver?.name || "Driver"}

              </h2>

              <p className="text-gray-400 mt-2">

                Driver ID :
                {" "}
                {driver?.userId || "--"}

              </p>

            </div>

            {/* GPS Status */}

            <div className="rounded-3xl bg-[#111827] border border-white/10 p-8">

              <Navigation
                className="text-blue-500 mb-5"
                size={36}
              />

              <h2 className="text-2xl font-bold mb-4">

                GPS Status

              </h2>

              <p
                className={`font-semibold text-lg ${
                  tripStarted
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >

                {tripStarted
                  ? "Location Sharing Active"
                  : "Location Sharing Stopped"}

              </p>

            </div>

            {/* Firebase Status */}

            <div className="rounded-3xl bg-[#111827] border border-white/10 p-8">

              <MapPinned
                className="text-green-500 mb-5"
                size={36}
              />

              <h2 className="text-2xl font-bold mb-4">

                Live Upload

              </h2>

              <p className="text-gray-300">

                {tripStarted
                  ? "Uploading GPS to Firebase..."
                  : "Waiting to start trip."}

              </p>

            </div>

            {/* Notifications */}

            <div className="rounded-3xl bg-[#111827] border border-white/10 p-8">

              <h2 className="text-2xl font-bold mb-5">

                Notifications

              </h2>

              <div className="space-y-4">

                <p>

                  {tripStarted
                    ? "🟢 Trip Started Successfully"
                    : "🔴 Trip Not Started"}

                </p>

                <p>

                  📡 GPS :
                  {" "}
                  {tripStarted
                    ? "Connected"
                    : "Waiting"}

                </p>

                <p>

                  🚍 Bus :
                  KL-07 AB 1234

                </p>

                <p>

                  📍 Route :
                  ICET ↔ Muvattupuzha

                </p>

              </div>

            </div>

          </div>

        </div>        {/* End Main Grid */}

      </div>

      {/* Cleanup GPS Tracking */}

      <style jsx>{`
        .status-dot {
          animation: pulse 1.5s infinite;
        }

        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.2);
            opacity: 0.6;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>

    </main>

  );

}
