import roadData from "@/data/roadRoute.json";

// Convert OSRM coordinates [lng, lat] -> { lat, lng }
export const ROAD_ROUTE =
  roadData.routes[0].geometry.coordinates.map(([lng, lat]) => ({
    lat,
    lng,
  }));

// Route Stops (ICET → KSRTC Thodupuzha)
export const STOPS = [
  {
    name: "Ilahia College (ICET)",
    lat: 10.0280500,
    lng: 76.5956970,
  },
  {
    name: "Nehru Park",
    lat: 9.9886674,
    lng: 76.5755562,
  },
  {
    name: "Anicadu",
    lat: 9.9665472,
    lng: 76.6051292,
  },
  {
    name: "Vazhakulam",
    lat: 9.9450425,
    lng: 76.6321384,
  },
  {
    name: "Vengalloor Signal",
    lat: 9.9087253,
    lng: 76.7000209,
  },
  {
    name: "KSRTC Thodupuzha",
    lat: 9.8944227,
    lng: 76.7135062,
  },
];

// Debug (remove after confirming)
console.log("ROAD_ROUTE Points:", ROAD_ROUTE.length);
console.log("First Point:", ROAD_ROUTE[0]);
console.log("Last Point:", ROAD_ROUTE[ROAD_ROUTE.length - 1]);
console.log("Stops:", STOPS);