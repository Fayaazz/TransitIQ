"use client";

import { motion } from "framer-motion";
import PreviewCard from "./PreviewCard";
import { previews } from "./data";

export default function PlatformPreview() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            Platform Preview
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Experience TransitIQ
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-400">
            Explore the dashboards and mobile experience that power intelligent
            transportation management.
          </p>
        </motion.div>

        {/* Preview Cards */}
        <div className="grid gap-10 lg:grid-cols-2">
          {previews.map((preview, index) => (
            <PreviewCard
              key={preview.id}
              preview={preview}
              index={index}
            />
          ))}
        </div>

      </div>
    </section>
  );
}