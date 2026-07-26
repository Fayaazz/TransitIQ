"use client";

import { motion } from "framer-motion";
import {
  MapPinned,
  Brain,
  Bell,
  ShieldCheck,
  BarChart3,
  Cloud,
} from "lucide-react";

const features = [
  {
    icon: MapPinned,
    title: "Real-Time GPS Tracking",
    desc: "Track every college bus live with accurate GPS updates and monitor its exact location in real time.",
  },
  {
    icon: Brain,
    title: "AI ETA Prediction",
    desc: "Advanced AI predicts arrival times using traffic conditions, historical data and live movement.",
  },
  {
    icon: Bell,
    title: "Smart Notifications",
    desc: "Students and parents receive instant alerts before the bus reaches their boarding point.",
  },
  {
    icon: ShieldCheck,
    title: "Student Safety",
    desc: "Emergency alerts, attendance monitoring and secure transportation for every student.",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    desc: "Powerful admin dashboard with trip reports, driver performance and operational analytics.",
  },
  {
    icon: Cloud,
    title: "Cloud Synchronization",
    desc: "All buses, drivers and routes stay synchronized securely across every connected device.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-[#030712] py-32"
    >
      {/* Background Glow */}

      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[180px]" />

        <div className="absolute right-0 bottom-0 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[180px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-sm text-blue-400">

            Powerful Features

          </span>

          <h2 className="mt-8 text-5xl font-black text-white lg:text-6xl">

            Everything You Need

          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">

            TransitIQ combines Artificial Intelligence,
            GPS technology and cloud computing to
            create the smartest college transportation
            platform for students, parents,
            drivers and administrators.

          </p>

        </motion.div>

        {/* Cards */}

        <div className="mt-24 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature, index) => {

            const Icon = feature.icon;

            return (

              <motion.div
                key={index}
                initial={{
                  opacity:0,
                  y:40
                }}
                whileInView={{
                  opacity:1,
                  y:0
                }}
                whileHover={{
                  y:-12,
                  scale:1.02
                }}
                transition={{
                  duration:.5,
                  delay:index*.08
                }}
                viewport={{
                  once:true
                }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:border-blue-500/40"
              >

                {/* Glow */}

                <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">

                  <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-600/20 blur-3xl" />

                </div>

                {/* Icon */}

                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600/20">

                  <Icon
                    size={32}
                    className="text-blue-500"
                  />

                </div>

                {/* Title */}

                <h3 className="relative mt-8 text-2xl font-bold text-white">

                  {feature.title}

                </h3>

                {/* Description */}

                <p className="relative mt-4 leading-8 text-gray-400">

                  {feature.desc}

                </p>

              </motion.div>

            );

          })}

        </div>

        {/* Bottom Banner */}

        <motion.div

          initial={{
            opacity:0,
            y:40
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          viewport={{
            once:true
          }}

          transition={{
            duration:.7
          }}

          className="mt-28 rounded-[40px] border border-white/10 bg-gradient-to-r from-blue-600/20 to-cyan-500/20 p-10 backdrop-blur-xl"

        >

          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">

            <div>

              <h2 className="text-4xl font-black text-white">

                Ready to Transform College Transportation?

              </h2>

              <p className="mt-4 max-w-2xl text-lg text-gray-300">

                Experience AI-powered GPS tracking,
                smart notifications, route optimization
                and real-time monitoring in one platform.

              </p>

            </div>

            <button
              className="rounded-full bg-blue-600 px-8 py-4 text-lg font-semibold text-white transition hover:bg-blue-700"
            >

              Get Started

            </button>

          </div>

        </motion.div>

      </div>

    </section>
  );
}