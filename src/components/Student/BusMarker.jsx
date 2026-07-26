"use client";

import { Marker, Popup } from "react-leaflet";
import L from "leaflet";

const busIcon = new L.DivIcon({
  html: `
    <div style="
      width:40px;
      height:40px;
      border-radius:50%;
      background:#2563eb;
      display:flex;
      align-items:center;
      justify-content:center;
      color:white;
      font-size:22px;
      box-shadow:0 0 15px rgba(37,99,235,.6);
    ">
      🚌
    </div>
  `,
  className: "",
  iconSize: [40, 40],
});

export default function BusMarker({
  position,
  busNo,
}) {
  return (
    <Marker position={position} icon={busIcon}>
      <Popup>
        <strong>{busNo}</strong>
        <br />
        Live Location
      </Popup>
    </Marker>
  );
}