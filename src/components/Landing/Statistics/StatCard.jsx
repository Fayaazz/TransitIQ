"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/UI/Card";

export default function StatCard({ stat, index }) {
  const Icon = stat.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.12,
      }}
      viewport={{ once: true }}
    >
      <Card className="group h-full rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-[0_0_40px_rgba(37,99,235,0.25)]">

        {/* Icon */}
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-600/30">
          <Icon className="h-8 w-8 text-blue-400" />
        </div>

        {/* Value */}
        <h3 className="text-5xl font-black text-white">
          {stat.value}
          <span className="text-blue-400">
            {stat.suffix}
          </span>
        </h3>

        {/* Label */}
        <h4 className="mt-3 text-xl font-semibold text-white">
          {stat.label}
        </h4>

        {/* Description */}
        <p className="mt-4 leading-7 text-gray-400">
          {stat.description}
        </p>

      </Card>
    </motion.div>
  );
}