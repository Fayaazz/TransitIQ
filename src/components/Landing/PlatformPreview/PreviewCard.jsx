"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/UI/Card";
import { Badge } from "@/components/UI/Badge";

export default function PreviewCard({ preview, index }) {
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
      <Card className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-[0_0_40px_rgba(37,99,235,0.25)]">

        {/* Image */}
        <div className="overflow-hidden">
          <img
            src={preview.image}
            alt={preview.title}
            className="w-full transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="space-y-4 p-6">

          <Badge>
            {preview.badge}
          </Badge>

          <div>
            <h3 className="text-2xl font-bold text-white">
              {preview.title}
            </h3>

            <p className="mt-1 text-blue-400">
              {preview.subtitle}
            </p>
          </div>

          <p className="leading-relaxed text-gray-400">
            {preview.description}
          </p>

        </div>
      </Card>
    </motion.div>
  );
}