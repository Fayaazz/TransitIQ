"use client";

import { motion } from "framer-motion";
import StatCard from "./StatCard";
import { stats } from "./data";

export default function Statistics() {
  return (
    <section className="relative overflow-hidden py-24">

      {/* Background Glow */}
      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[180px]" />

        <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-[180px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            Why TransitIQ
          </p>

          <h2 className="text-4xl font-black text-white md:text-5xl">
            Built For Modern Transportation
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-400">
            Every feature in TransitIQ is designed to make transportation
            smarter, safer and easier for everyone involved.
          </p>

        </motion.div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((stat, index) => (
            <StatCard
              key={stat.id}
              stat={stat}
              index={index}
            />
          ))}

        </div>

      </div>

    </section>
  );
}