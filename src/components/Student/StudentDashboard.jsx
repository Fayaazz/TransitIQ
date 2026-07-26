"use client";

import { useEffect, useState } from "react";

import {
  Bus,
  Route,
  User,
  MapPin,
  Clock,
  Phone,
  Navigation,
  Bell,
  Shield,
  CheckCircle2,
} from "lucide-react";

import LiveMap from "@/components/Student/LiveMapClient";

import {
  getTrip,
  ROUTE,
} from "@/services/liveTracking";

export default function StudentDashboard() {

  const [student, setStudent] = useState(null);

  const [assignment, setAssignment] = useState(null);

  const [bus, setBus] = useState(null);

  const [driver, setDriver] = useState(null);

  const [route, setRoute] = useState(null);

  const [liveTrip, setLiveTrip] =
    useState(null);

  const [eta, setEta] =
    useState("--");

  const [currentStop, setCurrentStop] =
    useState("-");

  const [nextStop, setNextStop] =
    useState("-");

  const [journeyProgress, setJourneyProgress] =
    useState(0);

  const [notifications, setNotifications] =
    useState([]);

  useEffect(() => {

    const currentStudent =
      JSON.parse(
        localStorage.getItem("currentUser")
      );

    if (!currentStudent) return;

    setStudent(currentStudent);

    const assignments =
      JSON.parse(
        localStorage.getItem("assignments")
      ) || [];

    const buses =
      JSON.parse(
        localStorage.getItem("buses")
      ) || [];

    const routes =
      JSON.parse(
        localStorage.getItem("routes")
      ) || [];

    const users =
      JSON.parse(
        localStorage.getItem("transitUsers")
      ) || [];

    const studentAssignment =
      assignments.find(
        item =>
          item.studentId ===
          currentStudent.userId
      );

    if (!studentAssignment) return;

    setAssignment(studentAssignment);

    const assignedBus =
      buses.find(
        item =>
          item.busNo ===
          studentAssignment.busNo
      );

    if (assignedBus)
      setBus(assignedBus);

    const assignedDriver =
      users.find(
        item =>
          item.role === "driver" &&
          item.userId ===
          studentAssignment.driverId
      );

    if (assignedDriver)
      setDriver(assignedDriver);

    const assignedRoute =
      routes.find(
        item =>
          item.routeId ===
          studentAssignment.routeId
      );

    if (assignedRoute)
      setRoute(assignedRoute);

  }, []);

  useEffect(() => {

    const timer = setInterval(() => {

      const trip = getTrip();

      if (!trip) return;

      if (
        assignment &&
        trip.busNo !== assignment.busNo
      )
        return;

      setLiveTrip(trip);

      setCurrentStop(
        trip.currentStop
      );

      setNextStop(
        trip.nextStop
      );

      setJourneyProgress(
        trip.progress
      );

      if (
        trip.status === "Completed"
      ) {

        setEta("Arrived");

      }

      else if (
        trip.status === "Paused"
      ) {

        setEta("Delayed");

      }

      else {

        const minutes = Math.max(

          Math.ceil(
            (100 - trip.progress) / 8
          ),

          1

        );

        setEta(`${minutes} min`);

      }

      setNotifications([

        {
          id: 1,
          text: `Bus Status : ${trip.status}`,
        },

        {
          id: 2,
          text: `Current Stop : ${trip.currentStop}`,
        },

        {
          id: 3,
          text: `Next Stop : ${trip.nextStop}`,
        },

      ]);

    }, 1000);

    return () => clearInterval(timer);

  }, [assignment]);const calculateETA = () => {

  if (!liveTrip || !route) {

    setEta("--");

    return;

  }

  if (liveTrip.status === "Completed") {

    setEta("Arrived");

    return;

  }

  if (liveTrip.status === "Paused") {

    setEta("Delayed");

    return;

  }

  const remaining =

    Math.max(

      100 - (liveTrip.progress || 0),

      0

    );

  const minutes =

    Math.max(

      Math.ceil(remaining / 8),

      1

    );

  setEta(`${minutes} min`);

};

useEffect(() => {

  calculateETA();

}, [liveTrip]);

const getStatusColor = () => {

  switch (liveTrip?.status) {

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

  switch (liveTrip?.status) {

    case "Running":

      return "bg-green-600/20";

    case "Paused":

      return "bg-yellow-600/20";

    case "Completed":

      return "bg-red-600/20";

    default:

      return "bg-blue-600/20";

  }

};

const callDriver = () => {

  if (!driver?.phone) {

    alert("Driver phone number unavailable.");

    return;

  }

  window.location.href = `tel:${driver.phone}`;

};

const emergencyAlert = () => {

  alert(

`Emergency Alert

Your emergency request has been sent successfully.

Driver:
${driver?.name || "-"}

Bus:
${bus?.busNo || "-"}

Status:
${liveTrip?.status || "Ready"}`

  );

};

return (

<div className="space-y-8">

{/* Header */}

<div>

<h1 className="text-4xl font-bold">

Student Dashboard

</h1>

<p className="mt-2 text-gray-400">

Welcome back,

<span className="ml-2 font-semibold text-white">

{student?.name || "Student"}

</span>

</p>

</div>

{/* Dashboard Cards */}

<div className="grid gap-6 lg:grid-cols-5">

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

{/* Driver */}

<div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

<User

size={34}

className="mb-4 text-green-500"

/>

<p className="text-gray-400">

Driver

</p>

<h2 className="mt-2 text-xl font-bold">

{driver?.name || "-"}

</h2>

<p className="mt-2 text-sm text-gray-500">

{driver?.phone || "-"}

</p>

</div>

{/* Route */}

<div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

<Route

size={34}

className="mb-4 text-orange-500"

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

{/* ETA */}

<div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

<Clock

size={34}

className="mb-4 text-purple-500"

/>

<p className="text-gray-400">

ETA

</p>

<h2 className="mt-2 text-2xl font-bold text-green-400">

{eta}

</h2>

<p className="mt-2 text-sm text-gray-500">

Estimated Arrival

</p>

</div>

{/* Status */}

<div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

<Navigation

size={34}

className="mb-4 text-cyan-500"

/>

<p className="text-gray-400">

Trip Status

</p>

<h2

className={`mt-2 text-xl font-bold ${getStatusColor()}`}

>

{liveTrip?.status || "Ready"}

</h2>

</div>

</div>

{/* Journey Progress */}

<div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

<div className="flex items-center justify-between">

<h2 className="text-2xl font-bold">

Journey Progress

</h2>

<span className="text-blue-400 font-semibold">

{Math.round(journeyProgress)}%

</span>

</div>

<div className="mt-8 h-4 overflow-hidden rounded-full bg-[#1F2937]">

<div

className="h-full rounded-full bg-blue-500 transition-all duration-500"

style={{

width:`${journeyProgress}%`

}}

></div>

</div>

<div className="mt-8 grid gap-6 md:grid-cols-3">

<div>

<p className="text-gray-400">

Current Stop

</p>

<h3 className="mt-2 text-lg font-semibold">

{currentStop}

</h3>

</div>

<div>

<p className="text-gray-400">

Next Stop

</p>

<h3 className="mt-2 text-lg font-semibold">

{nextStop}

</h3>

</div>

<div>

<p className="text-gray-400">

Estimated Arrival

</p>

<h3 className="mt-2 text-lg font-semibold text-green-400">

{eta}

</h3>

</div>

</div>

</div>{/* Journey Details & Driver */}

<div className="grid gap-6 lg:grid-cols-2">

{/* Journey Details */}

<div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

<h2 className="mb-6 text-2xl font-bold">

Journey Details

</h2>

<div className="space-y-5">

<div className="flex items-center gap-4">

<div className="rounded-full bg-green-600/20 p-3">

<MapPin className="text-green-400"/>

</div>

<div>

<p className="text-gray-400">

Pickup Stop

</p>

<h3 className="text-lg font-semibold">

{assignment?.pickupStop || "-"}

</h3>

</div>

</div>

<div className="flex items-center gap-4">

<div className="rounded-full bg-red-600/20 p-3">

<MapPin className="text-red-400"/>

</div>

<div>

<p className="text-gray-400">

Drop Stop

</p>

<h3 className="text-lg font-semibold">

{assignment?.dropStop || "-"}

</h3>

</div>

</div>

<div className="flex items-center gap-4">

<div className="rounded-full bg-blue-600/20 p-3">

<Bus className="text-blue-400"/>

</div>

<div>

<p className="text-gray-400">

Bus Number

</p>

<h3 className="text-lg font-semibold">

{bus?.busNo || "-"}

</h3>

</div>

</div>

<div className="flex items-center gap-4">

<div className="rounded-full bg-orange-600/20 p-3">

<Route className="text-orange-400"/>

</div>

<div>

<p className="text-gray-400">

Route

</p>

<h3 className="text-lg font-semibold">

{route?.routeName || "-"}

</h3>

</div>

</div>

</div>

</div>

{/* Driver Information */}

<div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

<h2 className="mb-6 text-2xl font-bold">

Driver Information

</h2>

<div className="flex items-center gap-5">

<div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-3xl font-bold">

{driver?.name?.charAt(0) || "D"}

</div>

<div>

<h3 className="text-xl font-bold">

{driver?.name || "-"}

</h3>

<p className="text-gray-400">

{driver?.userId || "-"}

</p>

<p className="text-gray-400">

{driver?.phone || "-"}

</p>

</div>

</div>

<div className="mt-8 grid grid-cols-2 gap-4">

<button

onClick={callDriver}

className="flex items-center justify-center gap-2 rounded-xl bg-green-600 py-3 font-semibold hover:bg-green-700"

>

<Phone size={18}/>

Call Driver

</button>

<button

onClick={emergencyAlert}

className="flex items-center justify-center gap-2 rounded-xl bg-red-600 py-3 font-semibold hover:bg-red-700"

>

<Shield size={18}/>

Emergency

</button>

</div>

</div>

</div>

{/* Notifications */}

<div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

<div className="mb-6 flex items-center gap-3">

<Bell className="text-yellow-400"/>

<h2 className="text-2xl font-bold">

Notifications

</h2>

</div>

<div className="space-y-4">

{notifications.length===0 ? (

<p className="text-gray-400">

No Notifications

</p>

) : (

notifications.map((notification)=>(

<div

key={notification.id}

className="flex items-center gap-4 rounded-2xl bg-[#1F2937] p-4"

>

<CheckCircle2

size={22}

className="text-green-400"

/>

<p>

{notification.text}

</p>

</div>

))

)}

</div>

</div>

{/* Route Stops */}

<div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

<h2 className="mb-6 text-2xl font-bold">

Route Stops

</h2>

{route?.stops?.length ? (

<div className="grid gap-4 md:grid-cols-2">

{route.stops.map((stop,index)=>(

<div

key={index}

className={`flex items-center gap-4 rounded-2xl p-4 transition

${
stop===currentStop
?"bg-green-600/20 border border-green-500"
:stop===nextStop
?"bg-yellow-600/20 border border-yellow-500"
:"bg-[#1F2937]"
}

`}

>

<div

className={`flex h-10 w-10 items-center justify-center rounded-full font-bold

${
stop===currentStop
?"bg-green-600"
:stop===nextStop
?"bg-yellow-600"
:"bg-blue-600"
}

`}

>

{index+1}

</div>

<div>

<h3 className="font-semibold">

{stop}

</h3>

<p className="text-sm text-gray-400">

{
stop===currentStop
?"Current Stop"
:stop===nextStop
?"Next Stop"
:"Upcoming Stop"
}

</p>

</div>

</div>

))}

</div>

) : (

<p className="text-gray-400">

No Route Available

</p>

)}

</div>{/* Live Bus Tracking */}

<div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

<div className="flex items-center justify-between">

<h2 className="text-2xl font-bold">

Live Bus Tracking

</h2>

<span

className={`rounded-full px-4 py-2 font-semibold ${getStatusBackground()} ${getStatusColor()}`}

>

{liveTrip?.status || "Offline"}

</span>

</div>

<div className="mt-8 grid gap-6 md:grid-cols-4">

<div>

<p className="text-gray-400">

Current Stop

</p>

<h3 className="mt-2 text-lg font-semibold">

{currentStop}

</h3>

</div>

<div>

<p className="text-gray-400">

Next Stop

</p>

<h3 className="mt-2 text-lg font-semibold">

{nextStop}

</h3>

</div>

<div>

<p className="text-gray-400">

ETA

</p>

<h3 className="mt-2 text-lg font-semibold text-green-400">

{eta}

</h3>

</div>

<div>

<p className="text-gray-400">

Trip Status

</p>

<h3

className={`mt-2 text-lg font-semibold ${getStatusColor()}`}

>

{liveTrip?.status || "Ready"}

</h3>

</div>

</div>

<div className="mt-8">

<LiveMap

liveTrip={liveTrip}

route={ROUTE}

/>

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

Current Stop

</p>

<h3 className="mt-2 font-semibold">

{currentStop}

</h3>

</div>

<div>

<p className="text-gray-400">

Next Stop

</p>

<h3 className="mt-2 font-semibold">

{nextStop}

</h3>

</div>

<div>

<p className="text-gray-400">

Progress

</p>

<h3 className="mt-2 font-semibold text-blue-400">

{Math.round(journeyProgress)}%

</h3>

</div>

<div>

<p className="text-gray-400">

ETA

</p>

<h3 className="mt-2 font-semibold text-green-400">

{eta}

</h3>

</div>

</div>

</div>

</div>

);

}