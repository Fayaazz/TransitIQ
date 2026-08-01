"use client";

import { motion } from "framer-motion";
import StepCard from "./StepCard";
import { steps } from "./data";

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            Process
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            How TransitIQ Works
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-400">
            TransitIQ connects students, drivers, parents, and administrators
            into one intelligent transportation platform.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
            <StepCard
              key={step.id}
              step={step}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}