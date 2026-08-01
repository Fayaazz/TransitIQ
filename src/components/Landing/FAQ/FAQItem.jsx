"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { Card } from "@/components/UI/Card";

export default function FAQItem({ item }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Card className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-300 hover:border-blue-500/40">

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between p-6 text-left"
      >
        <h3 className="pr-6 text-lg font-semibold text-white">
          {item.question}
        </h3>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600/20 text-blue-400 transition-all duration-300">
          {isOpen ? (
            <Minus size={20} />
          ) : (
            <Plus size={20} />
          )}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={{
              duration: 0.3,
            }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 text-gray-400 leading-8">
              {item.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </Card>
  );
}