"use client";

import { motion } from "framer-motion";
import VisionCard from "./VisionCard";
import { visionItems } from "./data";

export default function OpenSource() {
  return (
    <section className="relative overflow-hidden py-24">

      {/* Background Glow */}
      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[180px]" />

        <div className="absolute bottom-0 left-0 h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-[180px]" />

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
            Our Vision
          </p>

          <h2 className="text-4xl font-black text-white md:text-5xl">
            Building TransitIQ in Public
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-gray-400">
            TransitIQ is built with clean architecture, modern technologies, and a long-term vision to redefine transportation management for educational institutions.
          </p>

        </motion.div>

        {/* Vision Cards */}

        <div className="grid gap-8 md:grid-cols-2">

          {visionItems.map((item, index) => (
            <VisionCard
              key={item.id}
              item={item}
              index={index}
            />
          ))}

        </div>

      </div>

    </section>
  );
}