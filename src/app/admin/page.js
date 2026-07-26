"use client";

import { useEffect, useMemo, useState } from "react";

import Sidebar from "@/components/Dashboard/Sidebar";
import Topbar from "@/components/Dashboard/Topbar";
import DashboardCard from "@/components/Dashboard/DashboardCard";
import EmptyState from "@/components/Dashboard/EmptyState";
import BusTable from "@/components/Dashboard/BusTable";
import RouteTable from "@/components/Dashboard/RouteTable";
import AssignmentPanel from "@/components/Dashboard/AssignmentPanel";
import LiveTrips from "@/components/Dashboard/LiveTrips";

import {
  GraduationCap,
  Users,
  UserRound,
  Bus,
  Route,
  Activity
} from "lucide-react";

export default function AdminPage() {

  const [activeTab, setActiveTab] =
    useState("dashboard");

  const [users, setUsers] = useState([]);

  const [buses, setBuses] = useState([]);

  const [routes, setRoutes] = useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const loadData = () => {

      const savedUsers =
        JSON.parse(
          localStorage.getItem("transitUsers")
        ) || [];

      const savedBuses =
        JSON.parse(
          localStorage.getItem("buses")
        ) || [];

      const savedRoutes =
        JSON.parse(
          localStorage.getItem("routes")
        ) || [];

      setUsers(savedUsers);

      setBuses(savedBuses);

      setRoutes(savedRoutes);

      setLoading(false);

    };

    loadData();

  }, []);

  const students = useMemo(() =>
      users.filter(
        user => user.role === "student"
      ),
    [users]
  );

  const parents = useMemo(() =>
      users.filter(
        user => user.role === "parent"
      ),
    [users]
  );

  const drivers = useMemo(() =>
      users.filter(
        user => user.role === "driver"
      ),
    [users]
  );

  const activeTrips =
    buses.filter(
      bus => bus.tripStarted
    );

  const cards = [

    {
      title:"Students",
      value:students.length,
      icon:GraduationCap,
      color:"text-blue-500"
    },

    {
      title:"Parents",
      value:parents.length,
      icon:Users,
      color:"text-green-500"
    },

    {
      title:"Drivers",
      value:drivers.length,
      icon:UserRound,
      color:"text-orange-500"
    },

    {
      title:"Buses",
      value:buses.length,
      icon:Bus,
      color:"text-purple-500"
    },

    {
      title:"Routes",
      value:routes.length,
      icon:Route,
      color:"text-pink-500"
    },

    {
      title:"Live Trips",
      value:activeTrips.length,
      icon:Activity,
      color:"text-red-500"
    }

  ];

  return (

    <main className="flex min-h-screen bg-[#030712] text-white">

      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="flex flex-1 flex-col">

        <Topbar
          activeTab={activeTab}
        />

        <div className="flex-1 p-8">

          {loading ? (

            <div className="flex h-[80vh] items-center justify-center">

              Loading...

            </div>

          ) :          (

            <>
              {/* Dashboard */}

              {activeTab === "dashboard" && (

                <>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

                    {cards.map((card, index) => (

                      <DashboardCard
                        key={index}
                        title={card.title}
                        value={card.value}
                        icon={card.icon}
                        color={card.color}
                      />

                    ))}

                  </div>

                  <div className="mt-8 grid gap-8 lg:grid-cols-2">

                    {/* Recent Users */}

                    <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

                      <h2 className="mb-6 text-2xl font-bold">

                        Recently Registered

                      </h2>

                      {users.length === 0 ? (

                        <EmptyState
                          title="No Users"
                          subtitle="Users will appear here after registration."
                        />

                      ) : (

                        <div className="space-y-4">

                          {users
                            .slice()
                            .reverse()
                            .slice(0, 5)
                            .map((user, index) => (

                              <div
                                key={index}
                                className="flex items-center justify-between rounded-2xl bg-[#1F2937] p-4"
                              >

                                <div>

                                  <h3 className="font-semibold">

                                    {user.name}

                                  </h3>

                                  <p className="text-sm text-gray-400">

                                    {user.role}

                                  </p>

                                </div>

                                <span className="rounded-full bg-blue-600/20 px-3 py-1 text-sm text-blue-400">

                                  {user.userId || user.id}

                                </span>

                              </div>

                            ))}

                        </div>

                      )}

                    </div>

                    {/* System Summary */}

                    <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

                      <h2 className="mb-6 text-2xl font-bold">

                        System Summary

                      </h2>

                      <div className="space-y-5">

                        <div className="flex justify-between border-b border-white/10 pb-4">

                          <span className="text-gray-400">

                            Students

                          </span>

                          <span className="font-bold">

                            {students.length}

                          </span>

                        </div>

                        <div className="flex justify-between border-b border-white/10 pb-4">

                          <span className="text-gray-400">

                            Parents

                          </span>

                          <span className="font-bold">

                            {parents.length}

                          </span>

                        </div>

                        <div className="flex justify-between border-b border-white/10 pb-4">

                          <span className="text-gray-400">

                            Drivers

                          </span>

                          <span className="font-bold">

                            {drivers.length}

                          </span>

                        </div>

                        <div className="flex justify-between border-b border-white/10 pb-4">

                          <span className="text-gray-400">

                            Buses

                          </span>

                          <span className="font-bold">

                            {buses.length}

                          </span>

                        </div>

                        <div className="flex justify-between border-b border-white/10 pb-4">

                          <span className="text-gray-400">

                            Routes

                          </span>

                          <span className="font-bold">

                            {routes.length}

                          </span>

                        </div>

                        <div className="flex justify-between">

                          <span className="text-gray-400">

                            Live Trips

                          </span>

                          <span className="font-bold text-green-400">

                            {activeTrips.length}

                          </span>

                        </div>

                      </div>

                    </div>

                  </div>

                </>

              )}              {/* ================= STUDENTS ================= */}

              {activeTab === "students" && (

                <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

                  <div className="mb-6 flex items-center justify-between">

                    <div>

                      <h2 className="text-3xl font-bold">

                        Student Management

                      </h2>

                      <p className="text-gray-400 mt-2">

                        Registered Students

                      </p>

                    </div>

                    <div className="rounded-xl bg-blue-600/20 px-4 py-2 text-blue-400">

                      {students.length} Students

                    </div>

                  </div>

                  {students.length === 0 ? (

                    <EmptyState
                      title="No Students"
                      subtitle="Students will appear here after registration."
                    />

                  ) : (

                    <div className="overflow-x-auto">

                      <table className="w-full">

                        <thead>

                          <tr className="border-b border-white/10 text-left">

                            <th className="py-4">Student ID</th>
                            <th>Name</th>
                            <th>Department</th>
                            <th>Parent ID</th>
                            <th>Assigned Bus</th>

                          </tr>

                        </thead>

                        <tbody>

                          {students.map((student, index) => (

                            <tr
                              key={index}
                              className="border-b border-white/5 hover:bg-white/5"
                            >

                              <td className="py-4">

                                {student.userId || student.id}

                              </td>

                              <td>{student.name}</td>

                              <td>

                                {student.department || "-"}

                              </td>

                              <td>

                                {student.parentId || "-"}

                              </td>

                              <td>

                                {student.assignedBus || "Not Assigned"}

                              </td>

                            </tr>

                          ))}

                        </tbody>

                      </table>

                    </div>

                  )}

                </div>

              )}

              {/* ================= PARENTS ================= */}

              {activeTab === "parents" && (

                <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

                  <div className="mb-6 flex items-center justify-between">

                    <h2 className="text-3xl font-bold">

                      Parent Management

                    </h2>

                    <div className="rounded-xl bg-green-600/20 px-4 py-2 text-green-400">

                      {parents.length} Parents

                    </div>

                  </div>

                  {parents.length === 0 ? (

                    <EmptyState
                      title="No Parents"
                      subtitle="Parents are generated automatically."
                    />

                  ) : (

                    <div className="overflow-x-auto">

                      <table className="w-full">

                        <thead>

                          <tr className="border-b border-white/10 text-left">

                            <th className="py-4">Parent ID</th>
                            <th>Name</th>
                            <th>Linked Student</th>

                          </tr>

                        </thead>

                        <tbody>

                          {parents.map((parent, index) => (

                            <tr
                              key={index}
                              className="border-b border-white/5 hover:bg-white/5"
                            >

                              <td className="py-4">

                                {parent.userId || parent.id}

                              </td>

                              <td>

                                {parent.name}

                              </td>

                              <td>

                                {parent.studentId || "-"}

                              </td>

                            </tr>

                          ))}

                        </tbody>

                      </table>

                    </div>

                  )}

                </div>

              )}

              {/* ================= DRIVERS ================= */}

              {activeTab === "drivers" && (

                <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

                  <div className="mb-6 flex items-center justify-between">

                    <h2 className="text-3xl font-bold">

                      Driver Management

                    </h2>

                    <div className="rounded-xl bg-orange-600/20 px-4 py-2 text-orange-400">

                      {drivers.length} Drivers

                    </div>

                  </div>

                  {drivers.length === 0 ? (

                    <EmptyState
                      title="No Drivers"
                      subtitle="Drivers will appear here after registration."
                    />

                  ) : (

                    <div className="overflow-x-auto">

                      <table className="w-full">

                        <thead>

                          <tr className="border-b border-white/10 text-left">

                            <th className="py-4">Driver ID</th>
                            <th>Name</th>
                            <th>Assigned Bus</th>
                            <th>Status</th>

                          </tr>

                        </thead>

                        <tbody>

                          {drivers.map((driver, index) => (

                            <tr
                              key={index}
                              className="border-b border-white/5 hover:bg-white/5"
                            >

                              <td className="py-4">

                                {driver.userId || driver.id}

                              </td>

                              <td>

                                {driver.name}

                              </td>

                              <td>

                                {driver.assignedBus || "Not Assigned"}

                              </td>

                              <td>

                                <span className="rounded-full bg-green-600/20 px-3 py-1 text-green-400">

                                  Active

                                </span>

                              </td>

                            </tr>

                          ))}

                        </tbody>

                      </table>

                    </div>

                  )}

                                 </div>

              )}

              {/* ================= BUS MANAGEMENT ================= */}

{activeTab === "buses" && (

  <BusTable />

)}

{/* ================= ROUTE MANAGEMENT ================= */}

{activeTab === "routes" && (

  <RouteTable />

)}

{/* ================= ASSIGNMENTS ================= */}

{activeTab === "assignments" && (

  <AssignmentPanel />

)}

{/* ================= LIVE TRIPS ================= */}

{activeTab === "live" && (

  <LiveTrips />

)}

            </>

          )}

        </div>

      </div>

    </main>

  );

}