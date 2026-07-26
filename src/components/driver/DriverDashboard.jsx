"use client";

import { useEffect, useState } from "react";

import {
  Bus,
  Route,
  Users,
  Play,
  Pause,
  Square,
  MapPin,
  Clock,
} from "lucide-react";

import {
  initializeTrip,
  startTrip as startLiveTrip,
  pauseTrip as pauseLiveTrip,
  endTrip as endLiveTrip,
  updateBusPosition,
  getTrip,
} from "@/services/liveTracking";

export default function DriverDashboard() {
  const [driver, setDriver] = useState(null);
  const [bus, setBus] = useState(null);
  const [route, setRoute] = useState(null);
  const [students, setStudents] = useState([]);
  const [tripStatus, setTripStatus] = useState("Ready");
  const [liveTrip, setLiveTrip] = useState(null);

  useEffect(() => {
    const currentDriver = JSON.parse(
      localStorage.getItem("currentUser")
    );

    if (!currentDriver) return;

    setDriver(currentDriver);

    const users =
      JSON.parse(localStorage.getItem("transitUsers")) || [];

    const buses =
      JSON.parse(localStorage.getItem("buses")) || [];

    const routes =
      JSON.parse(localStorage.getItem("routes")) || [];

    const assignments =
      JSON.parse(localStorage.getItem("assignments")) || [];

    const assignment = assignments.find(
      (item) => item.driverId === currentDriver.userId
    );

    if (!assignment) return;

    const assignedBus = buses.find(
      (item) => item.busNo === assignment.busNo
    );

    if (assignedBus) {
      setBus(assignedBus);
    }

    const assignedRoute = routes.find(
      (item) => item.routeId === assignment.routeId
    );

    if (assignedRoute) {
      setRoute(assignedRoute);
    }

    const assignedStudents = assignments.filter(
      (item) => item.driverId === currentDriver.userId
    );

    const studentDetails = users.filter((user) =>
      assignedStudents.some(
        (item) => item.studentId === user.userId
      )
    );

    setStudents(studentDetails);

    const trip = getTrip();

    if (
      trip &&
      trip.driverId === currentDriver.userId
    ) {
      setLiveTrip(trip);
      setTripStatus(trip.status);
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const trip = updateBusPosition();

      if (trip) {
        setLiveTrip(trip);
        setTripStatus(trip.status);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);const handleStartTrip = () => {
  if (!driver || !bus) {
    alert("No Bus Assigned.");
    return;
  }

  initializeTrip(
    driver.userId,
    bus.busNo
  );

  startLiveTrip();

  const trip = getTrip();

  setLiveTrip(trip);
  setTripStatus(trip.status);
};

const handlePauseTrip = () => {
  pauseLiveTrip();

  const trip = getTrip();

  if (trip) {
    setLiveTrip(trip);
    setTripStatus(trip.status);
  }
};

const handleEndTrip = () => {
  endLiveTrip();

  const trip = getTrip();

  if (trip) {
    setLiveTrip(trip);
    setTripStatus(trip.status);
  }
};

const getStatusColor = () => {
  switch (tripStatus) {
    case "Running":
      return "text-green-400";

    case "Paused":
      return "text-yellow-400";

    case "Completed":
      return "text-red-400";

    default:
      return "text-blue-400";
  }
};

const getStatusBackground = () => {
  switch (tripStatus) {
    case "Running":
      return "bg-green-500/20";

    case "Paused":
      return "bg-yellow-500/20";

    case "Completed":
      return "bg-red-500/20";

    default:
      return "bg-blue-500/20";
  }
};

const lastUpdated = liveTrip
  ? new Date(liveTrip.updatedAt).toLocaleTimeString()
  : "--";return (
  <div className="space-y-8">

    {/* Header */}
    <div className="flex flex-col md:flex-row md:items-center md:justify-between">

      <div>
        <h1 className="text-4xl font-bold">
          Driver Dashboard
        </h1>

        <p className="mt-2 text-gray-400">
          Welcome back,

          <span className="ml-2 font-semibold text-white">
            {driver?.name || "Driver"}
          </span>

        </p>

      </div>

      <div
        className={`mt-5 rounded-2xl px-5 py-3 font-semibold md:mt-0 ${getStatusBackground()} ${getStatusColor()}`}
      >
        {tripStatus}
      </div>

    </div>

    {/* Dashboard Cards */}
    <div className="grid gap-6 lg:grid-cols-6">

      {/* Bus */}
      <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

        <Bus
          size={34}
          className="mb-4 text-blue-500"
        />

        <p className="text-gray-400">
          Assigned Bus
        </p>

        <h2 className="mt-2 text-2xl font-bold">
          {bus?.busNo || "-"}
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {bus?.busName || "-"}
        </p>

      </div>

      {/* Route */}
      <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

        <Route
          size={34}
          className="mb-4 text-green-500"
        />

        <p className="text-gray-400">
          Route
        </p>

        <h2 className="mt-2 text-xl font-bold">
          {route?.routeName || "-"}
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          {route?.routeId || "-"}
        </p>

      </div>

      {/* Students */}
      <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

        <Users
          size={34}
          className="mb-4 text-purple-500"
        />

        <p className="text-gray-400">
          Students
        </p>

        <h2 className="mt-2 text-2xl font-bold">
          {students.length}
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Assigned
        </p>

      </div>

      {/* Current Stop */}
      <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

        <MapPin
          size={34}
          className="mb-4 text-red-500"
        />

        <p className="text-gray-400">
          Current Stop
        </p>

        <h2 className="mt-2 text-lg font-bold">
          {liveTrip?.currentStop || "--"}
        </h2>

      </div>

      {/* Next Stop */}
      <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

        <MapPin
          size={34}
          className="mb-4 text-yellow-500"
        />

        <p className="text-gray-400">
          Next Stop
        </p>

        <h2 className="mt-2 text-lg font-bold">
          {liveTrip?.nextStop || "--"}
        </h2>

      </div>

      {/* Speed */}
      <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

        <Clock
          size={34}
          className="mb-4 text-cyan-500"
        />

        <p className="text-gray-400">
          Speed
        </p>

        <h2 className="mt-2 text-2xl font-bold">
          {liveTrip?.speed || 35}

          <span className="ml-2 text-sm text-gray-400">
            km/h
          </span>

        </h2>

      </div>

    </div>

    {/* Today's Journey */}
    <div className="rounded-3xl border border-white/10 bg-[#111827] p-8">

      <div className="flex items-center justify-between">

        <h2 className="text-2xl font-bold">
          Today's Journey
        </h2>

        <div className="text-right">

          <p className="text-gray-400">
            Last Update
          </p>

          <h3 className="font-semibold">
            {lastUpdated}
          </h3>

        </div>

      </div>

      <div className="mt-8">

        <div className="flex justify-between text-sm text-gray-400">

          <span>Start</span>

          <span>
            {Math.round(liveTrip?.progress || 0)}%
          </span>

          <span>Destination</span>

        </div>

        <div className="mt-3 h-4 overflow-hidden rounded-full bg-[#1F2937]">

          <div
            className="h-full rounded-full bg-blue-500 transition-all duration-500"
            style={{
              width: `${liveTrip?.progress || 0}%`,
            }}
          />

        </div>

      </div>

      <div className="mt-10 flex flex-wrap gap-4">

        <button
          onClick={handleStartTrip}
          className="flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold hover:bg-green-700"
        >
          <Play size={18} />
          Start Trip
        </button>

        <button
          onClick={handlePauseTrip}
          className="flex items-center gap-2 rounded-xl bg-yellow-600 px-6 py-3 font-semibold hover:bg-yellow-700"
        >
          <Pause size={18} />
          Pause Trip
        </button>

        <button
          onClick={handleEndTrip}
          className="flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 font-semibold hover:bg-red-700"
        >
          <Square size={18} />
          End Trip
        </button>

      </div>

    </div>    {/* Route & Students */}
    <div className="grid gap-6 lg:grid-cols-2">

      {/* Route Stops */}
      <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

        <h2 className="mb-6 text-2xl font-bold">
          Route Stops
        </h2>

        {route?.stops?.length ? (

          <div className="space-y-4">

            {route.stops.map((stop, index) => (

              <div
                key={index}
                className={`flex items-center gap-4 rounded-2xl p-4 transition
                ${
                  stop === liveTrip?.currentStop
                    ? "bg-green-600/20 border border-green-500"
                    : stop === liveTrip?.nextStop
                    ? "bg-yellow-600/20 border border-yellow-500"
                    : "bg-[#1F2937]"
                }`}
              >

                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full font-bold
                  ${
                    stop === liveTrip?.currentStop
                      ? "bg-green-600"
                      : stop === liveTrip?.nextStop
                      ? "bg-yellow-600"
                      : "bg-blue-600"
                  }`}
                >
                  {index + 1}
                </div>

                <div>
                  <h3 className="font-semibold">
                    {stop}
                  </h3>

                  <p className="text-sm text-gray-400">
                    {stop === liveTrip?.currentStop
                      ? "Current Stop"
                      : stop === liveTrip?.nextStop
                      ? "Next Stop"
                      : "Upcoming Stop"}
                  </p>
                </div>

              </div>

            ))}

          </div>

        ) : (

          <p className="text-gray-400">
            No Route Assigned
          </p>

        )}

      </div>

      {/* Assigned Students */}
      <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

        <h2 className="mb-6 text-2xl font-bold">
          Assigned Students
        </h2>

        {students.length === 0 ? (

          <p className="text-gray-400">
            No Students Assigned
          </p>

        ) : (

          <div className="space-y-4 max-h-[450px] overflow-y-auto pr-2">

            {students.map((student) => (

              <div
                key={student.userId}
                className="rounded-2xl bg-[#1F2937] p-4"
              >

                <div className="flex items-center justify-between">

                  <div>

                    <h3 className="font-semibold">
                      {student.name}
                    </h3>

                    <p className="text-sm text-gray-400">
                      {student.userId}
                    </p>

                  </div>

                  <div className="rounded-full bg-blue-600/20 px-3 py-1 text-sm text-blue-400">
                    On Route
                  </div>

                </div>

                <div className="mt-4 grid grid-cols-2 gap-4">

                  <div>
                    <p className="text-xs text-gray-500">
                      Department
                    </p>

                    <p>
                      {student.department || "-"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Phone
                    </p>

                    <p>
                      {student.phone || "-"}
                    </p>
                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

    {/* Journey Summary */}
    <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

      <h2 className="mb-6 text-2xl font-bold">
        Journey Summary
      </h2>

      <div className="grid gap-6 md:grid-cols-6">

        <div>
          <p className="text-gray-400">
            Bus
          </p>

          <h3 className="mt-2 font-semibold">
            {bus?.busNo || "-"}
          </h3>
        </div>

        <div>
          <p className="text-gray-400">
            Driver
          </p>

          <h3 className="mt-2 font-semibold">
            {driver?.name || "-"}
          </h3>
        </div>

        <div>
          <p className="text-gray-400">
            Students
          </p>

          <h3 className="mt-2 font-semibold">
            {students.length}
          </h3>
        </div>

        <div>
          <p className="text-gray-400">
            Current Stop
          </p>

          <h3 className="mt-2 font-semibold">
            {liveTrip?.currentStop || "--"}
          </h3>
        </div>

        <div>
          <p className="text-gray-400">
            Next Stop
          </p>

          <h3 className="mt-2 font-semibold">
            {liveTrip?.nextStop || "--"}
          </h3>
        </div>

        <div>
          <p className="text-gray-400">
            Status
          </p>

          <h3 className={`${getStatusColor()} mt-2 font-semibold`}>
            {tripStatus}
          </h3>
        </div>

      </div>

    </div>

  </div>
);
}