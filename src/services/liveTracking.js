import { ROAD_ROUTE, STOPS } from "./routeEngine";
import { db } from "../lib/firebase";
import { ref, set } from "firebase/database";

const STORAGE_KEY = "transit_live_tracking";

const DEFAULT_SPEED = 38;

function save(trip) {

  if (typeof window === "undefined") return;

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(trip)
  );

  updateFirebase(trip);

}

function updateFirebase(trip) {

  set(ref(db, "busLocation"), {

    busNo: trip.busNo,

    driver: trip.driverId,

    latitude: trip.latitude,

    longitude: trip.longitude,

    speed: trip.speed,

    progress: trip.progress,

    currentStop: trip.currentStop,

    nextStop: trip.nextStop,

    eta: `${trip.eta} Min`,

    distance: `${((100 - trip.progress) * 0.12).toFixed(1)} km`,

    tripStarted: trip.status === "Running",

    timestamp: new Date().toLocaleTimeString(),

    route: "Thodupuzha ↔ ICET",

  });

}

export function getTrip() {

  if (typeof window === "undefined")
    return null;

  const data = localStorage.getItem(
    STORAGE_KEY
  );

  return data ? JSON.parse(data) : null;

}

export function initializeTrip(
  driverId,
  busNo
) {

  const trip = {

    driverId,

    busNo,

    status: "Ready",

    routeIndex: 0,

    speed: DEFAULT_SPEED,

    latitude: ROAD_ROUTE[0].lat,

    longitude: ROAD_ROUTE[0].lng,

    currentStop: STOPS[0].name,

    nextStop: STOPS[1].name,

    progress: 0,

    eta: 0,

    updatedAt: Date.now(),

  };

  save(trip);

  return trip;

}

export function startTrip() {

  const trip = getTrip();

  if (!trip) return;

  trip.status = "Running";

  trip.updatedAt = Date.now();

  save(trip);

}

export function pauseTrip() {

  const trip = getTrip();

  if (!trip) return;

  trip.status = "Paused";

  trip.updatedAt = Date.now();

  save(trip);

}

export function endTrip() {

  const trip = getTrip();

  if (!trip) return;

  trip.status = "Completed";

  trip.routeIndex =
    ROAD_ROUTE.length - 1;

  trip.latitude =
    ROAD_ROUTE[
      ROAD_ROUTE.length - 1
    ].lat;

  trip.longitude =
    ROAD_ROUTE[
      ROAD_ROUTE.length - 1
    ].lng;

  trip.currentStop =
    STOPS[STOPS.length - 1].name;

  trip.nextStop = "Destination";

  trip.progress = 100;

  trip.eta = 0;

  trip.updatedAt = Date.now();

  save(trip);

}function getCurrentStop(routeIndex) {

  const segmentSize = Math.floor(
    ROAD_ROUTE.length / (STOPS.length - 1)
  );

  const stopIndex = Math.min(
    Math.floor(routeIndex / segmentSize),
    STOPS.length - 2
  );

  return {

    current: STOPS[stopIndex].name,

    next: STOPS[stopIndex + 1].name,

  };

}

function calculateETA(
  remainingPoints,
  speed
) {

  const metresPerPoint = 10;

  const remainingDistance =
    remainingPoints * metresPerPoint;

  const metresPerSecond =
    (speed * 1000) / 3600;

  return Math.max(

    Math.ceil(
      remainingDistance /
        metresPerSecond /
        60
    ),

    1

  );

}

export function updateBusPosition() {

  const trip = getTrip();

  if (!trip) return null;

  if (trip.status !== "Running")
    return trip;

  trip.speed =
    32 + Math.floor(Math.random() * 12);

  const step = Math.max(
    Math.floor(trip.speed / 5),
    1
  );

  trip.routeIndex += step;

  if (
    trip.routeIndex >=
    ROAD_ROUTE.length - 1
  ) {

    trip.routeIndex =
      ROAD_ROUTE.length - 1;

    trip.status = "Completed";

  }

  const point =
    ROAD_ROUTE[trip.routeIndex];

  trip.latitude = point.lat;

  trip.longitude = point.lng;

  const stop =
    getCurrentStop(
      trip.routeIndex
    );

  trip.currentStop =
    stop.current;

  trip.nextStop =
    trip.status === "Completed"
      ? "Destination"
      : stop.next;

  trip.progress = Math.round(

    (trip.routeIndex /
      (ROAD_ROUTE.length - 1)) *
      100

  );

  const remainingPoints =

    ROAD_ROUTE.length -
    trip.routeIndex;

  trip.eta = calculateETA(

    remainingPoints,

    trip.speed

  );

  trip.updatedAt = Date.now();

  save(trip);

  return trip;

}export function resetTrip() {

  if (typeof window === "undefined")
    return;

  localStorage.removeItem(STORAGE_KEY);

}

export function isTripRunning() {

  const trip = getTrip();

  if (!trip) return false;

  return trip.status === "Running";

}

export function isTripCompleted() {

  const trip = getTrip();

  if (!trip) return false;

  return trip.status === "Completed";

}

export function getCurrentLocation() {

  const trip = getTrip();

  if (!trip) return null;

  return {

    latitude: trip.latitude,

    longitude: trip.longitude,

  };

}

export function getJourneyProgress() {

  const trip = getTrip();

  if (!trip) return 0;

  return trip.progress;

}

export function getCurrentSpeed() {

  const trip = getTrip();

  if (!trip) return DEFAULT_SPEED;

  return trip.speed;

}

export function getETA() {

  const trip = getTrip();

  if (!trip) return 0;

  return trip.eta;

}

export function getStops() {

  return STOPS;

}

export function getRoute() {

  return ROAD_ROUTE;

}

export {

  ROAD_ROUTE,

  STOPS,

};