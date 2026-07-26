"use client";

import dynamic from "next/dynamic";

const MapClient = dynamic(
  () => import("./MapClient"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[900px] items-center justify-center rounded-3xl bg-[#111827] text-white">
        Loading Live Map...
      </div>
    ),
  }
);

export default function Map() {
  return <MapClient />;
}