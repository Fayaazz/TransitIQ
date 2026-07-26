"use client";

import { useEffect, useState } from "react";

import AssignmentForm from "./AssignmentForm";
import AssignmentTable from "./AssignmentTable";

export default function AssignmentPanel() {

  const [students, setStudents] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [assignments, setAssignments] = useState([]);

  const [selectedStudent, setSelectedStudent] = useState("");
  const [selectedDriver, setSelectedDriver] = useState("");
  const [selectedBus, setSelectedBus] = useState("");
  const [selectedRoute, setSelectedRoute] = useState("");

  const [pickupStop, setPickupStop] = useState("");
  const [dropStop, setDropStop] = useState("");

  useEffect(() => {

    const users =
      JSON.parse(localStorage.getItem("transitUsers")) || [];

    setStudents(
      users.filter((user) => user.role === "student")
    );

    setDrivers(
      users.filter((user) => user.role === "driver")
    );

    setBuses(
      JSON.parse(localStorage.getItem("buses")) || []
    );

    setRoutes(
      JSON.parse(localStorage.getItem("routes")) || []
    );

    setAssignments(
      JSON.parse(localStorage.getItem("assignments")) || []
    );

  }, []);

  const saveAssignment = () => {

    if (
      !selectedStudent ||
      !selectedDriver ||
      !selectedBus ||
      !selectedRoute ||
      !pickupStop ||
      !dropStop
    ) {

      alert("Please fill all fields.");

      return;

    }

    const exists = assignments.find(
      (item) => item.studentId === selectedStudent
    );

    if (exists) {

      alert("Student already assigned.");

      return;

    }

    const newAssignment = {

      assignmentId: Date.now(),

      studentId: selectedStudent,

      driverId: selectedDriver,

      busNo: selectedBus,

      routeId: selectedRoute,

      pickupStop,

      dropStop,

    };

    const updatedAssignments = [
      ...assignments,
      newAssignment,
    ];

    localStorage.setItem(
      "assignments",
      JSON.stringify(updatedAssignments)
    );

    setAssignments(updatedAssignments);

    const users =
      JSON.parse(localStorage.getItem("transitUsers")) || [];

    const updatedUsers = users.map((user) => {

      if (
        user.role === "student" &&
        user.userId === selectedStudent
      ) {

        return {

          ...user,

          assignedBus: selectedBus,

          assignedRoute: selectedRoute,

          pickupStop,

          dropStop,

        };

      }

      if (
        user.role === "driver" &&
        user.userId === selectedDriver
      ) {

        return {

          ...user,

          assignedBus: selectedBus,

          assignedRoute: selectedRoute,

        };

      }

      return user;

    });

    localStorage.setItem(
      "transitUsers",
      JSON.stringify(updatedUsers)
    );

    setSelectedStudent("");
    setSelectedDriver("");
    setSelectedBus("");
    setSelectedRoute("");
    setPickupStop("");
    setDropStop("");

    alert("Assignment Created Successfully!");

  };

  return (

    <div className="space-y-8">

      <AssignmentForm

        students={students}
        drivers={drivers}
        buses={buses}
        routes={routes}

        selectedStudent={selectedStudent}
        setSelectedStudent={setSelectedStudent}

        selectedDriver={selectedDriver}
        setSelectedDriver={setSelectedDriver}

        selectedBus={selectedBus}
        setSelectedBus={setSelectedBus}

        selectedRoute={selectedRoute}
        setSelectedRoute={setSelectedRoute}

        pickupStop={pickupStop}
        setPickupStop={setPickupStop}

        dropStop={dropStop}
        setDropStop={setDropStop}

        saveAssignment={saveAssignment}

      />

      <AssignmentTable

        assignments={assignments}

        setAssignments={setAssignments}

      />

    </div>

  );

}