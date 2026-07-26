"use client";

import { useEffect, useState } from "react";

import {
  Plus,
  Pencil,
  Trash2,
  Bus
} from "lucide-react";

export default function BusTable() {

  const [buses, setBuses] = useState([]);

  const [drivers, setDrivers] = useState([]);

  const [showForm, setShowForm] =
    useState(false);

  const [editingIndex, setEditingIndex] =
    useState(null);

  const [busNo, setBusNo] =
    useState("");

  const [busName, setBusName] =
    useState("");

  const [capacity, setCapacity] =
    useState("");

  const [driver, setDriver] =
    useState("");

  const [status, setStatus] =
    useState("Active");

  useEffect(() => {

    const savedBuses =
      JSON.parse(
        localStorage.getItem("buses")
      ) || [];

    const users =
      JSON.parse(
        localStorage.getItem("transitUsers")
      ) || [];

    setBuses(savedBuses);

    setDrivers(
      users.filter(
        u => u.role === "driver"
      )
    );

  }, []);  const resetForm = () => {

    setBusNo("");

    setBusName("");

    setCapacity("");

    setDriver("");

    setStatus("Active");

    setEditingIndex(null);

    setShowForm(false);

  };

  const saveBus = () => {

    if (
      !busNo ||
      !busName ||
      !capacity
    ) {

      alert("Please fill all fields.");

      return;

    }

    const updatedBuses = [...buses];

    const newBus = {

      busNo,

      busName,

      capacity,

      driver,

      status,

      tripStarted: false,

    };

    if (editingIndex !== null) {

      updatedBuses[editingIndex] =
        newBus;

    } else {

      updatedBuses.push(newBus);

    }

    setBuses(updatedBuses);

    localStorage.setItem(

      "buses",

      JSON.stringify(updatedBuses)

    );

    // Update driver's assigned bus

    const users =
      JSON.parse(
        localStorage.getItem("transitUsers")
      ) || [];

    const updatedUsers =
      users.map((user) => {

        if (
          user.role === "driver" &&
          user.userId === driver
        ) {

          return {

            ...user,

            assignedBus: busNo,

          };

        }

        return user;

      });

    localStorage.setItem(

      "transitUsers",

      JSON.stringify(updatedUsers)

    );

    resetForm();

  };

  const editBus = (index) => {

    const bus = buses[index];

    setBusNo(bus.busNo);

    setBusName(bus.busName);

    setCapacity(bus.capacity);

    setDriver(bus.driver);

    setStatus(bus.status);

    setEditingIndex(index);

    setShowForm(true);

  };

  const deleteBus = (index) => {

    if (
      !confirm(
        "Delete this bus?"
      )
    ) return;

    const updated =
      buses.filter(
        (_, i) => i !== index
      );

    setBuses(updated);

    localStorage.setItem(

      "buses",

      JSON.stringify(updated)

    );

  };  return (

    <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

      <div className="mb-6 flex items-center justify-between">

        <div>

          <h2 className="text-3xl font-bold">

            Bus Management

          </h2>

          <p className="mt-2 text-gray-400">

            Create and manage college buses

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

          Add Bus

        </button>

      </div>

      {showForm && (

        <div className="mb-8 grid gap-4 rounded-2xl bg-[#1F2937] p-6 md:grid-cols-2">

          <input
            placeholder="Bus Number"
            value={busNo}
            onChange={(e)=>setBusNo(e.target.value)}
            className="rounded-xl bg-[#111827] p-4 outline-none"
          />

          <input
            placeholder="Bus Name"
            value={busName}
            onChange={(e)=>setBusName(e.target.value)}
            className="rounded-xl bg-[#111827] p-4 outline-none"
          />

          <input
            type="number"
            placeholder="Capacity"
            value={capacity}
            onChange={(e)=>setCapacity(e.target.value)}
            className="rounded-xl bg-[#111827] p-4 outline-none"
          />

          <select
            value={driver}
            onChange={(e)=>setDriver(e.target.value)}
            className="rounded-xl bg-[#111827] p-4 outline-none"
          >

            <option value="">

              Select Driver

            </option>

            {drivers.map((d)=>(

              <option
                key={d.userId}
                value={d.userId}
              >

                {d.userId} - {d.name}

              </option>

            ))}

          </select>

          <select
            value={status}
            onChange={(e)=>setStatus(e.target.value)}
            className="rounded-xl bg-[#111827] p-4 outline-none"
          >

            <option>

              Active

            </option>

            <option>

              Maintenance

            </option>

            <option>

              Inactive

            </option>

          </select>

          <div className="flex gap-3">

            <button
              onClick={saveBus}
              className="rounded-xl bg-green-600 px-6 py-3 font-semibold hover:bg-green-700"
            >

              Save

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

      {buses.length === 0 ? (

        <div className="rounded-2xl border border-dashed border-white/10 py-16 text-center">

          <Bus
            size={60}
            className="mx-auto mb-4 text-gray-500"
          />

          <h3 className="text-xl font-semibold">

            No Buses Added

          </h3>

          <p className="mt-2 text-gray-400">

            Click "Add Bus" to create your first bus.

          </p>

        </div>

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b border-white/10">

                <th className="py-4 text-left">

                  Bus No

                </th>

                <th className="text-left">

                  Bus Name

                </th>

                <th className="text-left">

                  Capacity

                </th>

                <th className="text-left">

                  Driver

                </th>

                <th className="text-left">

                  Status

                </th>

                <th className="text-center">

                  Actions

                </th>

              </tr>

            </thead>

            <tbody>

              {buses.map((bus,index)=>(

                <tr
                  key={index}
                  className="border-b border-white/5 hover:bg-white/5"
                >

                  <td className="py-4">

                    {bus.busNo}

                  </td>

                  <td>

                    {bus.busName}

                  </td>

                  <td>

                    {bus.capacity}

                  </td>

                  <td>

                    {bus.driver || "-"}

                  </td>

                  <td>

                    <span className={`rounded-full px-3 py-1 text-sm ${
                      bus.status==="Active"
                        ? "bg-green-600/20 text-green-400"
                        : bus.status==="Maintenance"
                        ? "bg-yellow-600/20 text-yellow-400"
                        : "bg-red-600/20 text-red-400"
                    }`}>

                      {bus.status}

                    </span>

                  </td>

                  <td>

                    <div className="flex justify-center gap-3">

                      <button
                        onClick={()=>editBus(index)}
                        className="text-blue-400 hover:text-blue-300"
                      >

                        <Pencil size={18}/>

                      </button>

                      <button
                        onClick={()=>deleteBus(index)}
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