"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/UI/Card";

export default function StepCard({ step, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.15,
      }}
      viewport={{ once: true }}
    >
      <Card className="group h-full rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-[0_0_40px_rgba(37,99,235,0.25)]">
        
        {/* Icon */}
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600/20 text-4xl transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-600/30">
          {step.icon}
        </div>

        {/* Title */}
        <h3 className="mb-3 text-2xl font-bold text-white">
          {step.title}
        </h3>

        {/* Description */}
        <p className="mb-6 text-gray-400 leading-relaxed">
          {step.description}
        </p>

        {/* Features */}
        <div className="space-y-3">
          {step.features.map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-3 text-sm text-gray-300"
            >
              <div className="h-2 w-2 rounded-full bg-blue-500" />

              {feature}
            </div>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}