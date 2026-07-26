"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import L from "leaflet";

import {
  MapContainer,
  TileLayer,
  Marker,
 Popup,
  Polyline,
  CircleMarker,
  useMap,
} from "react-leaflet";

import {
  ref,
  onValue,
} from "firebase/database";

import { db } from "../../lib/firebase";

import {
  ROAD_ROUTE,
  STOPS,
} from "@/services/routeEngine";

const busIcon = new L.DivIcon({
  html: `
    <div style="
      width:42px;
      height:42px;
      display:flex;
      align-items:center;
      justify-content:center;
      font-size:28px;
      filter:drop-shadow(0 0 12px #2563eb);
      animation:pulse 1.5s infinite;
    ">
      🚌
    </div>
  `,
  className: "",
  iconSize: [42, 42],
  iconAnchor: [21, 21],
});

function FollowBus({
  position,
}) {

  const map = useMap();

  useEffect(() => {

    if (!position) return;

    map.flyTo(position, map.getZoom(), {

      animate: true,

      duration: 1,

    });

  }, [position, map]);

  return null;

}

export default function MapClient() {

  const route = useMemo(

    () =>

      ROAD_ROUTE.map((point) => [

        point.lat,

        point.lng,

      ]),

    []

  );

  const [position, setPosition] = useState([

    ROAD_ROUTE[0].lat,

    ROAD_ROUTE[0].lng,

  ]);

  const [speed, setSpeed] = useState(0);

  const [eta, setEta] = useState("--");

  const [distance, setDistance] = useState("--");

  const [nextStop, setNextStop] = useState("-");

  const [tripStarted, setTripStarted] =

    useState(false);

  const [timestamp, setTimestamp] =

    useState("--");

  const animationRef = useRef();

  const currentPosition = useRef([
    ROAD_ROUTE[0].lat,
    ROAD_ROUTE[0].lng,
  ]);  useEffect(() => {

    const busRef = ref(db, "busLocation");

    const unsubscribe = onValue(

      busRef,

      (snapshot) => {

        const data = snapshot.val();
        console.log(data);

        if (!data) return;

        setSpeed(
          Math.round(data.speed || 0)
        );

        setEta(
          data.eta || "--"
        );

        setDistance(
          data.distance || "--"
        );

        setNextStop(
          data.nextStop || "-"
        );

        setTripStarted(
          data.tripStarted || false
        );

        setTimestamp(
          data.timestamp || "--"
        );

        if (

          typeof data.latitude !== "number" ||

          typeof data.longitude !== "number"

        )

          return;

        const start = currentPosition.current;

        const end = [

          data.latitude,

          data.longitude,

        ];

        let frame = 0;

        cancelAnimationFrame(

          animationRef.current

        );

        function animate() {

          frame++;

          const t = Math.min(

            frame / 60,

            1

          );

          const lat =

            start[0] +

            (end[0] - start[0]) * t;

          const lng =

            start[1] +

            (end[1] - start[1]) * t;

          const nextPosition = [

            lat,

            lng,

          ];

          setPosition(

            nextPosition

          );

          currentPosition.current =

            nextPosition;

          if (t < 1) {

            animationRef.current =

              requestAnimationFrame(

                animate

              );

          }

        }

        animate();

      }

    );

    return () => {

      cancelAnimationFrame(

        animationRef.current

      );

      unsubscribe();

    };

  }, []);  return (

    <MapContainer

      center={route[0]}

      zoom={13}

      scrollWheelZoom={true}

      zoomControl={true}

      style={{

        width: "100%",

        height: "900px",

        borderRadius: "20px",

      }}

    >

      <FollowBus

        position={position}

      />

      <TileLayer

        attribution="&copy; OpenStreetMap contributors"

        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"

      />

      {/* Complete Road Route */}

      <Polyline

        positions={route}

        pathOptions={{

          color: "#2563EB",

          weight: 7,

          opacity: 0.9,

        }}

      />

      {/* Route Stops */}

      {STOPS.map((stop, index) => (

        <CircleMarker

          key={index}

          center={[

            stop.lat,

            stop.lng,

          ]}

          radius={8}

          pathOptions={{

            color: "#22C55E",

            fillColor: "#22C55E",

            fillOpacity: 1,

            weight: 3,

          }}

        >

          <Popup>

            <div className="space-y-2">

              <h3 className="font-bold">

                📍 {stop.name}

              </h3>

              <p>

                Stop {index + 1}

              </p>

              <p>

                Lat :

                {" "}

                {stop.lat.toFixed(6)}

              </p>

              <p>

                Lng :

                {" "}

                {stop.lng.toFixed(6)}

              </p>

            </div>

          </Popup>

        </CircleMarker>

      ))}

      {/* Live Bus */}

      <Marker

        position={position}

        icon={busIcon}

      >

        <Popup>

          <div className="space-y-2">

            <h2 className="text-lg font-bold">

              🚌 TransitIQ Bus

            </h2>

            <hr />

            <p>

              <strong>Status :</strong>

              {" "}

              {tripStarted

                ? "Running"

                : "Waiting"}

            </p>

            <p>

              <strong>Speed :</strong>

              {" "}

              {speed}

              {" "}km/h

            </p>

            <p>

              <strong>ETA :</strong>

              {" "}

              {eta}

            </p>

            <p>

              <strong>Distance :</strong>

              {" "}

              {distance}

            </p>

            <p>

              <strong>Next Stop :</strong>

              {" "}

              {nextStop}

            </p>

            <p>

              <strong>Updated :</strong>

              {" "}

              {timestamp}

            </p>

          </div>

        </Popup>

      </Marker>      {/* GPS Accuracy Circle */}

      <CircleMarker
        center={position}
        radius={20}
        pathOptions={{
          color: "#3B82F6",
          fillColor: "#3B82F6",
          fillOpacity: 0.15,
          weight: 2,
        }}
      />

      {/* Current Position Glow */}

      <CircleMarker
        center={position}
        radius={8}
        pathOptions={{
          color: "#60A5FA",
          fillColor: "#60A5FA",
          fillOpacity: 1,
          weight: 3,
        }}
      />

    </MapContainer>

  );

}