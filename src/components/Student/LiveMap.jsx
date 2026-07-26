"use client";

import dynamic from "next/dynamic";

const LiveMapClient = dynamic(
  () => import("./LiveMapClient"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[520px] items-center justify-center rounded-3xl bg-[#111827] text-white">
        Loading Map...
      </div>
    ),
  }
);

export default function LiveMap(props) {
  return <LiveMapClient {...props} />;
}