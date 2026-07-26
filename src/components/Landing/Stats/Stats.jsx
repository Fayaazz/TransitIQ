"use client";

import { Bus, MapPinned, Clock3, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  {
    icon: Clock3,
    number: "95%+",
    title: "AI ETA Accuracy",
  },
  {
    icon: MapPinned,
    number: "Real-Time",
    title: "GPS Tracking",
  },
  {
    icon: ShieldCheck,
    number: "24/7",
    title: "Live Monitoring",
  },
  {
    icon: Bus,
    number: "< 2 Sec",
    title: "Response Time",
  },
];

export default function Stats() {
  return (
    <section id="tracking" className="bg-[#030712] py-24">

      <div className="mx-auto max-w-7xl px-6 mb-14 text-center">

        <h2 className="text-5xl font-bold text-white">

          Live Tracking Technology

        </h2>

        <p className="mt-5 text-lg text-gray-400">

          Powered by AI, GPS tracking, and intelligent analytics to
          provide a safer and smarter transportation experience.

        </p>

      </div>

      <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2 lg:grid-cols-4">

        {stats.map((item, index) => {

          const Icon = item.icon;

          return (

            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.25 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
            >

              <Icon
                className="mb-6 text-blue-500"
                size={38}
              />

              <h2 className="text-5xl font-bold text-white">

                {item.number}

              </h2>

              <p className="mt-3 text-gray-400">

                {item.title}

              </p>

            </motion.div>

          );

        })}

      </div>

    </section>
  );
}