"use client";

import { Save } from "lucide-react";

export default function AssignmentForm({
  students,
  drivers,
  buses,
  routes,
  selectedStudent,
  setSelectedStudent,
  selectedDriver,
  setSelectedDriver,
  selectedBus,
  setSelectedBus,
  selectedRoute,
  setSelectedRoute,
  pickupStop,
  setPickupStop,
  dropStop,
  setDropStop,
  saveAssignment,
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

      <h2 className="mb-8 text-3xl font-bold">
        New Assignment
      </h2>

      <div className="grid gap-6 md:grid-cols-2">

        {/* Student */}

        <div>

          <label className="mb-2 block text-sm text-gray-400">
            Student
          </label>

          <select
            value={selectedStudent}
            onChange={(e)=>setSelectedStudent(e.target.value)}
            className="w-full rounded-xl bg-[#1F2937] p-4 outline-none"
          >

            <option value="">
              Select Student
            </option>

            {students.map((student)=>(
              <option
                key={student.userId}
                value={student.userId}
              >
                {student.userId} • {student.name}
              </option>
            ))}

          </select>

        </div>

        {/* Driver */}

        <div>

          <label className="mb-2 block text-sm text-gray-400">
            Driver
          </label>

          <select
            value={selectedDriver}
            onChange={(e)=>setSelectedDriver(e.target.value)}
            className="w-full rounded-xl bg-[#1F2937] p-4 outline-none"
          >

            <option value="">
              Select Driver
            </option>

            {drivers.map((driver)=>(
              <option
                key={driver.userId}
                value={driver.userId}
              >
                {driver.userId} • {driver.name}
              </option>
            ))}

          </select>

        </div>

        {/* Bus */}

        <div>

          <label className="mb-2 block text-sm text-gray-400">
            Bus
          </label>

          <select
            value={selectedBus}
            onChange={(e)=>setSelectedBus(e.target.value)}
            className="w-full rounded-xl bg-[#1F2937] p-4 outline-none"
          >

            <option value="">
              Select Bus
            </option>

            {buses.map((bus)=>(
              <option
                key={bus.busNo}
                value={bus.busNo}
              >
                {bus.busNo} • {bus.busName}
              </option>
            ))}

          </select>

        </div>

        {/* Route */}

        <div>

          <label className="mb-2 block text-sm text-gray-400">
            Route
          </label>

          <select
            value={selectedRoute}
            onChange={(e)=>setSelectedRoute(e.target.value)}
            className="w-full rounded-xl bg-[#1F2937] p-4 outline-none"
          >

            <option value="">
              Select Route
            </option>

            {routes.map((route)=>(
              <option
                key={route.routeId}
                value={route.routeId}
              >
                {route.routeId} • {route.routeName}
              </option>
            ))}

          </select>

        </div>

        {/* Pickup */}

        <div>

          <label className="mb-2 block text-sm text-gray-400">
            Pickup Stop
          </label>

          <input
            value={pickupStop}
            onChange={(e)=>setPickupStop(e.target.value)}
            className="w-full rounded-xl bg-[#1F2937] p-4 outline-none"
            placeholder="Enter Pickup Stop"
          />

        </div>

        {/* Drop */}

        <div>

          <label className="mb-2 block text-sm text-gray-400">
            Drop Stop
          </label>

          <input
            value={dropStop}
            onChange={(e)=>setDropStop(e.target.value)}
            className="w-full rounded-xl bg-[#1F2937] p-4 outline-none"
            placeholder="Enter Drop Stop"
          />

        </div>

      </div>

      <button
        onClick={saveAssignment}
        className="mt-8 flex items-center gap-3 rounded-xl bg-blue-600 px-8 py-4 font-semibold hover:bg-blue-700"
      >

        <Save size={18} />

        Save Assignment

      </button>

    </div>
  );
}