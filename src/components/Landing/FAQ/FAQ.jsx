"use client";

import { motion } from "framer-motion";
import FAQItem from "./FAQItem";
import { faqItems } from "./data";

export default function FAQ() {
  return (
    <section className="relative overflow-hidden py-24">

      {/* Background Glow */}
      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[180px]" />

        <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-[180px]" />

      </div>

      <div className="relative mx-auto max-w-5xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
            Frequently Asked Questions
          </p>

          <h2 className="text-4xl font-black text-white md:text-5xl">
            Got Questions?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-400">
            Everything you need to know about TransitIQ, its features,
            technology and future roadmap.
          </p>

        </motion.div>

        {/* FAQ List */}

        <div className="space-y-5">
          {faqItems.map((item) => (
            <FAQItem
              key={item.id}
              item={item}
            />
          ))}
        </div>

      </div>

    </section>
  );
}