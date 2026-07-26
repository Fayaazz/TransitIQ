"use client";

import { useEffect } from "react";

import { useMap } from "react-leaflet";

import L from "leaflet";

import "leaflet-routing-machine";

export default function RoutingMachine({

start,

end,

}){

const map=useMap();

useEffect(()=>{

if(!map) return;

const routing=L.Routing.control({

waypoints:[

L.latLng(start[0],start[1]),

L.latLng(end[0],end[1])

],

lineOptions:{

styles:[

{

color:"#2563eb",

weight:7

}

]

},

addWaypoints:false,

draggableWaypoints:false,

fitSelectedRoutes:true,

show:false,

createMarker:()=>null

}).addTo(map);

return()=>{

map.removeControl(routing);

};

},[map,start,end]);

return null;

}