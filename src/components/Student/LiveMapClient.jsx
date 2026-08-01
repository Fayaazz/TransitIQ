"use client";

import { useMemo } from "react";
import L from "leaflet";

import {
  ROAD_ROUTE,
  STOPS,
} from "@/services/routeEngine";

export default function LiveMapClient({ liveTrip }) {

  console.log("✅ LiveMapClient Loaded");
  console.log("ROAD_ROUTE:", ROAD_ROUTE);
  console.log("Total Points:", ROAD_ROUTE.length);


}

import { useMemo } from "react";

import L from "leaflet";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";

import {
  ROAD_ROUTE,
  STOPS,
} from "@/services/routeEngine";

const busIcon = new L.DivIcon({

  html: `
    <div style="
      font-size:28px;
      transform:rotate(0deg);
      filter:drop-shadow(0 0 8px rgba(37,99,235,.7));
    ">
      🚌
    </div>
  `,

  className: "",

  iconSize: [36,36],

  iconAnchor: [18,18],

});

const stopIcon = new L.DivIcon({

  html: `
    <div style="
      width:16px;
      height:16px;
      border-radius:50%;
      background:#2563eb;
      border:3px solid white;
      box-shadow:0 0 10px rgba(37,99,235,.8);
    "></div>
  `,

  className: "",

  iconSize:[16,16],

  iconAnchor:[8,8],

});

function FollowBus({ position }) {

  const map = useMap();

  useMemo(() => {

    if(position){

      map.flyTo(position,map.getZoom(),{

        animate:true,

        duration:1,

      });

    }

  },[position,map]);

  return null;

}

export default function LiveMapClient({

  liveTrip,

}) {

  const route = useMemo(

    ()=>ROAD_ROUTE.map(point=>[

      point.lat,

      point.lng,

    ]),

    []

  );

  const position=[

    liveTrip?.latitude ??

    ROAD_ROUTE[0].lat,

    liveTrip?.longitude ??

    ROAD_ROUTE[0].lng,

  ];

  const progress=

    liveTrip?.progress ?? 0;

  const speed=

    liveTrip?.speed ?? 0;

  const eta=

    liveTrip?.eta ?? 0;

  const currentStop=

    liveTrip?.currentStop ??

    STOPS[0].name;

  const nextStop=

    liveTrip?.nextStop ??

    STOPS[1].name;return (
   
      <><div className="bg-red-600 p-4 text-2xl font-bold text-white">
        TEST LIVE MAP CLIENT
      </div><div className="rounded-3xl border border-white/10 bg-[#111827] p-6">

          <div className="mb-6 flex items-center justify-between">

            <div>

              <h2 className="text-2xl font-bold">

                Live Bus Tracking

              </h2>

              <p className="mt-1 text-gray-400">

                Real-Time GPS Tracking

              </p>

            </div>

            <div

              className={`rounded-full px-5 py-2 font-semibold

${liveTrip?.status === "Running"

                  ? "bg-green-600/20 text-green-400"

                  : liveTrip?.status === "Paused"

                    ? "bg-yellow-600/20 text-yellow-400"

                    : liveTrip?.status === "Completed"

                      ? "bg-red-600/20 text-red-400"

                      : "bg-blue-600/20 text-blue-400"}

`}

            >

              {liveTrip?.status || "Ready"}

            </div>

          </div>

          <div className="overflow-hidden rounded-2xl">

            <MapContainer

              center={position}

              zoom={14}

              scrollWheelZoom={true}

              style={{
                height: "520px",

                width: "100%",
              }}

            >

              <FollowBus

                position={position} />

              <TileLayer

                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

                attribution="&copy; OpenStreetMap contributors" />

              <Polyline

                positions={route}

                pathOptions={{
                  color: "#2563eb",

                  weight: 6,

                  opacity: 0.9,
                }} />

              {STOPS.map((stop, index) => (

                <Marker

                  key={index}

                  position={[
                    stop.lat,

                    stop.lng,
                  ]}

                  icon={stopIcon}

                >

                  <Popup>

                    <strong>

                      {stop.name}

                    </strong>

                  </Popup>

                </Marker>

              ))}

              <Marker

                position={position}

                icon={busIcon}

              >

                <Popup>

                  <div className="space-y-2">

                    <h3 className="font-bold">

                      🚌 TransitIQ Bus

                    </h3>

                    <p>

                      Status :

                      <strong>

                        {" "}

                        {liveTrip?.status}

                      </strong>

                    </p>

                    <p>

                      Current Stop :

                      <strong>

                        {" "}

                        {currentStop}

                      </strong>

                    </p>

                    <p>

                      Next Stop :

                      <strong>

                        {" "}

                        {nextStop}

                      </strong>

                    </p>

                    <p>

                      Speed :

                      <strong>

                        {" "}

                        {speed}

                        km/h

                      </strong>

                    </p>

                    <p>

                      ETA :

                      <strong>

                        {" "}

                        {eta}

                        min

                      </strong>

                    </p>

                  </div>

                </Popup>

              </Marker>

            </MapContainer>

          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-5">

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

                Progress

              </p>

              <h3 className="mt-2 text-lg font-semibold">

                {progress}%

              </h3>

            </div>

            <div>

              <p className="text-gray-400">

                Speed

              </p>

              <h3 className="mt-2 text-lg font-semibold">

                {speed} km/h

              </h3>

            </div>

            <div>

              <p className="text-gray-400">

                ETA

              </p>

              <h3 className="mt-2 text-lg font-semibold text-green-400">

                {eta} min

              </h3>

            </div>

          </div><div className="mt-10">

            <div className="mb-4 flex items-center justify-between">

              <h3 className="text-xl font-bold">

                Journey Progress

              </h3>

              <span className="font-semibold text-blue-400">

                {progress}%

              </span>

            </div>

            <div className="h-4 overflow-hidden rounded-full bg-[#1F2937]">

              <div

                className="h-full rounded-full bg-blue-500 transition-all duration-500"

                style={{
                  width: `${progress}%`
                }}

              ></div>

            </div>

          </div>

          <div className="mt-10">

            <h3 className="mb-6 text-xl font-bold">

              Route Timeline

            </h3>

            <div className="space-y-4">

              {STOPS.map((stop, index) => (

                <div

                  key={index}

                  className={`flex items-center gap-4 rounded-2xl border p-4 transition-all

${stop.name === currentStop

                      ? "border-green-500 bg-green-500/10"

                      : stop.name === nextStop

                        ? "border-yellow-500 bg-yellow-500/10"

                        : "border-white/10 bg-[#1F2937]"}

`}

                >

                  <div

                    className={`flex h-10 w-10 items-center justify-center rounded-full font-bold

${stop.name === currentStop

                        ? "bg-green-600"

                        : stop.name === nextStop

                          ? "bg-yellow-600"

                          : "bg-blue-600"}

`}

                  >

                    {index + 1}

                  </div>

                  <div className="flex-1">

                    <h4 className="font-semibold">

                      {stop.name}

                    </h4>

                    <p className="text-sm text-gray-400">

                      {stop.name === currentStop

                        ? "Current Stop"

                        : stop.name === nextStop

                          ? "Next Stop"

                          : "Upcoming Stop"}

                    </p>

                  </div>

                  {stop.name === currentStop && (

                    <span className="rounded-full bg-green-600 px-3 py-1 text-xs font-semibold">

                      LIVE

                    </span>

                  )}

                </div>

              ))}

            </div>

          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-[#0F172A] p-5">

            <div className="grid gap-6 md:grid-cols-4">

              <div>

                <p className="text-gray-400">

                  Latitude

                </p>

                <h3 className="mt-2 font-semibold">

                  {position[0].toFixed(6)}

                </h3>

              </div>

              <div>

                <p className="text-gray-400">

                  Longitude

                </p>

                <h3 className="mt-2 font-semibold">

                  {position[1].toFixed(6)}

                </h3>

              </div>

              <div>

                <p className="text-gray-400">

                  Tracking Status

                </p>

                <h3

                  className={`mt-2 font-semibold

${liveTrip?.status === "Running"

                      ? "text-green-400"

                      : liveTrip?.status === "Paused"

                        ? "text-yellow-400"

                        : liveTrip?.status === "Completed"

                          ? "text-red-400"

                          : "text-blue-400"}

`}

                >

                  {liveTrip?.status || "Ready"}

                </h3>

              </div>

              <div>

                <p className="text-gray-400">

                  GPS Accuracy

                </p>

                <h3 className="mt-2 font-semibold text-cyan-400">

                  ±5 m

                </h3>

              </div>

            </div>

          </div>

        </div></>

);

}