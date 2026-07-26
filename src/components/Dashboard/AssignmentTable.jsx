"use client";

import { Trash2, Pencil } from "lucide-react";
import { useState } from "react";

export default function AssignmentTable({
  assignments,
  setAssignments,
}) {
  const [search, setSearch] = useState("");

  const deleteAssignment = (id) => {
    if (!confirm("Delete this assignment?")) return;

    const updated = assignments.filter(
      (item) => item.assignmentId !== id
    );

    localStorage.setItem(
      "assignments",
      JSON.stringify(updated)
    );

    setAssignments(updated);
  };

  const filteredAssignments = assignments.filter(
    (item) =>
      item.studentId
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      item.driverId
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      item.busNo
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      item.routeId
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="mt-10">

      <div className="flex items-center justify-between mb-6">

        <h2 className="text-2xl font-bold">
          Current Assignments
        </h2>

        <input
          placeholder="Search..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
          className="rounded-xl bg-[#1F2937] px-4 py-3 outline-none"
        />

      </div>

      {filteredAssignments.length === 0 ? (

        <div className="rounded-2xl border border-dashed border-white/10 py-12 text-center text-gray-400">

          No Assignments Found

        </div>

      ) : (

        <div className="overflow-x-auto rounded-2xl border border-white/10">

          <table className="w-full">

            <thead className="bg-[#1F2937]">

              <tr>

                <th className="p-4 text-left">
                  Student
                </th>

                <th className="p-4 text-left">
                  Driver
                </th>

                <th className="p-4 text-left">
                  Bus
                </th>

                <th className="p-4 text-left">
                  Route
                </th>

                <th className="p-4 text-left">
                  Pickup
                </th>

                <th className="p-4 text-left">
                  Drop
                </th>

                <th className="p-4 text-center">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {filteredAssignments.map((item)=>(
                <tr
                  key={item.assignmentId}
                  className="border-t border-white/10 hover:bg-white/5"
                >

                  <td className="p-4">
                    {item.studentId}
                  </td>

                  <td className="p-4">
                    {item.driverId}
                  </td>

                  <td className="p-4">
                    {item.busNo}
                  </td>

                  <td className="p-4">
                    {item.routeId}
                  </td>

                  <td className="p-4">
                    {item.pickupStop}
                  </td>

                  <td className="p-4">
                    {item.dropStop}
                  </td>

                  <td className="p-4">

                    <div className="flex justify-center gap-3">

                      <button className="rounded-lg bg-blue-600 p-2 hover:bg-blue-700">

                        <Pencil size={16} />

                      </button>

                      <button
                        onClick={() =>
                          deleteAssignment(item.assignmentId)
                        }
                        className="rounded-lg bg-red-600 p-2 hover:bg-red-700"
                      >

                        <Trash2 size={16} />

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