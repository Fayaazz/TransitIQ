"use client";

import { useEffect, useState } from "react";

import {
  Route,
  Plus,
  Pencil,
  Trash2,
  X
} from "lucide-react";

export default function RouteTable() {

  const [routes, setRoutes] =
    useState([]);

  const [showForm, setShowForm] =
    useState(false);

  const [editingIndex, setEditingIndex] =
    useState(null);

  const [routeName, setRouteName] =
    useState("");

  const [source, setSource] =
    useState("");

  const [destination, setDestination] =
    useState("");

  const [distance, setDistance] =
    useState("");

  const [duration, setDuration] =
    useState("");

  const [status, setStatus] =
    useState("Active");

  const [stops, setStops] =
    useState([]);

  const [newStop, setNewStop] =
    useState("");

  useEffect(() => {

    const saved =
      JSON.parse(
        localStorage.getItem("routes")
      ) || [];

    setRoutes(saved);

  }, []);  const addStop = () => {

    if (!newStop.trim()) return;

    setStops([
      ...stops,
      newStop.trim(),
    ]);

    setNewStop("");

  };

  const removeStop = (index) => {

    setStops(
      stops.filter(
        (_, i) => i !== index
      )
    );

  };

  const resetForm = () => {

    setRouteName("");

    setSource("");

    setDestination("");

    setDistance("");

    setDuration("");

    setStatus("Active");

    setStops([]);

    setNewStop("");

    setEditingIndex(null);

    setShowForm(false);

  };

  const saveRoute = () => {

    if (
      !routeName ||
      !source ||
      !destination ||
      !distance ||
      !duration
    ) {

      alert("Please fill all fields.");

      return;

    }

    if (stops.length === 0) {

      alert("Please add at least one stop.");

      return;

    }

    const updatedRoutes = [...routes];

    const routeData = {

      routeId:
        editingIndex !== null
          ? updatedRoutes[editingIndex].routeId
          : `RT${String(
              routes.length + 1
            ).padStart(3, "0")}`,

      routeName,

      source,

      destination,

      distance,

      duration,

      status,

      stops,

    };

    if (editingIndex !== null) {

      updatedRoutes[editingIndex] =
        routeData;

    } else {

      updatedRoutes.push(
        routeData
      );

    }

    setRoutes(updatedRoutes);

    localStorage.setItem(

      "routes",

      JSON.stringify(updatedRoutes)

    );

    resetForm();

  };

  const editRoute = (index) => {

    const route = routes[index];

    setRouteName(route.routeName);

    setSource(route.source);

    setDestination(route.destination);

    setDistance(route.distance);

    setDuration(route.duration);

    setStatus(route.status);

    setStops(route.stops);

    setEditingIndex(index);

    setShowForm(true);

  };

  const deleteRoute = (index) => {

    if (
      !confirm(
        "Delete this route?"
      )
    ) return;

    const updated =
      routes.filter(
        (_, i) => i !== index
      );

    setRoutes(updated);

    localStorage.setItem(

      "routes",

      JSON.stringify(updated)

    );

  };  return (

    <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

      <div className="mb-6 flex items-center justify-between">

        <div>

          <h2 className="text-3xl font-bold">

            Route Management

          </h2>

          <p className="mt-2 text-gray-400">

            Create and manage bus routes

          </p>

        </div>

        <button
          onClick={() => {

            resetForm();

            setShowForm(true);

          }}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-700"
        >

          <Plus size={18} />

          Add Route

        </button>

      </div>

      {showForm && (

        <div className="mb-8 rounded-2xl bg-[#1F2937] p-6">

          <div className="grid gap-4 md:grid-cols-2">

            <input
              placeholder="Route Name"
              value={routeName}
              onChange={(e)=>setRouteName(e.target.value)}
              className="rounded-xl bg-[#111827] p-4 outline-none"
            />

            <input
              placeholder="Source"
              value={source}
              onChange={(e)=>setSource(e.target.value)}
              className="rounded-xl bg-[#111827] p-4 outline-none"
            />

            <input
              placeholder="Destination"
              value={destination}
              onChange={(e)=>setDestination(e.target.value)}
              className="rounded-xl bg-[#111827] p-4 outline-none"
            />

            <input
              placeholder="Distance (KM)"
              value={distance}
              onChange={(e)=>setDistance(e.target.value)}
              className="rounded-xl bg-[#111827] p-4 outline-none"
            />

            <input
              placeholder="Estimated Time"
              value={duration}
              onChange={(e)=>setDuration(e.target.value)}
              className="rounded-xl bg-[#111827] p-4 outline-none"
            />

            <select
              value={status}
              onChange={(e)=>setStatus(e.target.value)}
              className="rounded-xl bg-[#111827] p-4 outline-none"
            >

              <option>Active</option>
              <option>Inactive</option>

            </select>

          </div>

          {/* Stops */}

          <div className="mt-6">

            <h3 className="mb-3 font-semibold">

              Route Stops

            </h3>

            <div className="flex gap-3">

              <input
                value={newStop}
                onChange={(e)=>setNewStop(e.target.value)}
                placeholder="Add Stop"
                className="flex-1 rounded-xl bg-[#111827] p-4 outline-none"
              />

              <button
                onClick={addStop}
                className="rounded-xl bg-green-600 px-6 hover:bg-green-700"
              >

                Add

              </button>

            </div>

            <div className="mt-4 flex flex-wrap gap-3">

              {stops.map((stop,index)=>(

                <div
                  key={index}
                  className="flex items-center gap-2 rounded-full bg-blue-600/20 px-4 py-2"
                >

                  {stop}

                  <button
                    onClick={()=>removeStop(index)}
                  >

                    <X size={16}/>

                  </button>

                </div>

              ))}

            </div>

          </div>

          <div className="mt-6 flex gap-4">

            <button
              onClick={saveRoute}
              className="rounded-xl bg-green-600 px-6 py-3 font-semibold hover:bg-green-700"
            >

              Save Route

            </button>

            <button
              onClick={resetForm}
              className="rounded-xl bg-gray-700 px-6 py-3 hover:bg-gray-600"
            >

              Cancel

            </button>

          </div>

        </div>

      )}

      {routes.length===0 ? (

        <div className="py-16 text-center">

          <Route
            size={60}
            className="mx-auto mb-4 text-gray-500"
          />

          <h3 className="text-xl font-semibold">

            No Routes Created

          </h3>

          <p className="mt-2 text-gray-400">

            Click "Add Route" to create your first route.

          </p>

        </div>

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b border-white/10">

                <th className="py-4 text-left">ID</th>
                <th className="text-left">Route</th>
                <th className="text-left">Stops</th>
                <th className="text-left">Distance</th>
                <th className="text-left">Time</th>
                <th className="text-left">Status</th>
                <th className="text-center">Actions</th>

              </tr>

            </thead>

            <tbody>

              {routes.map((route,index)=>(

                <tr
                  key={index}
                  className="border-b border-white/5 hover:bg-white/5"
                >

                  <td className="py-4">

                    {route.routeId}

                  </td>

                  <td>

                    <div>

                      <p className="font-semibold">

                        {route.routeName}

                      </p>

                      <p className="text-sm text-gray-400">

                        {route.source} → {route.destination}

                      </p>

                    </div>

                  </td>

                  <td>

                    {route.stops.length}

                  </td>

                  <td>

                    {route.distance} KM

                  </td>

                  <td>

                    {route.duration}

                  </td>

                  <td>

                    <span className={`rounded-full px-3 py-1 text-sm ${
                      route.status==="Active"
                        ? "bg-green-600/20 text-green-400"
                        : "bg-red-600/20 text-red-400"
                    }`}>

                      {route.status}

                    </span>

                  </td>

                  <td>

                    <div className="flex justify-center gap-3">

                      <button
                        onClick={()=>editRoute(index)}
                        className="text-blue-400 hover:text-blue-300"
                      >

                        <Pencil size={18}/>

                      </button>

                      <button
                        onClick={()=>deleteRoute(index)}
                        className="text-red-400 hover:text-red-300"
                      >

                        <Trash2 size={18}/>

                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>

  );

}