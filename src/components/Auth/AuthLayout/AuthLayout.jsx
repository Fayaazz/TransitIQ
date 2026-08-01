"use client";

import { motion } from "framer-motion";
import { AUTH_CONTENT } from "../data";

export default function AuthLayout({ children }) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#030712] px-6">

      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">

        <motion.div
          animate={{
            x: [0, 40, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute left-20 top-20 h-72 w-72 rounded-full bg-blue-600/10 blur-[170px]"
        />

        <motion.div
          animate={{
            x: [0, -50, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute right-20 top-40 h-80 w-80 rounded-full bg-cyan-500/10 blur-[180px]"
        />

        <motion.div
          animate={{
            x: [0, 30, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="absolute bottom-10 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[170px]"
        />

      </div>

      {/* Content */}
      <motion.div
        initial={{
          opacity: 0,
          y: 25,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        whileHover={{
          scale: 1.01,
          y: -2,
        }}
        className="relative z-10 w-full max-w-md"
      >

        {/* Branding */}

        <motion.div
          initial={{
            opacity: 0,
            y: -20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.2,
            duration: 0.6,
          }}
          className="mb-8 text-center"
        >

          <h1 className="text-5xl font-black tracking-tight text-white">

            {AUTH_CONTENT.brand.first}

                <span className="text-blue-500">
                {AUTH_CONTENT.brand.last}
                </span>


          </h1>

          <p className="mt-3 text-gray-400">

            {AUTH_CONTENT.tagline}

          </p>

        </motion.div>

        {/* Glass Card */}

        <motion.div
          whileHover={{
            borderColor: "rgba(59,130,246,.35)",
          }}
          className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl backdrop-blur-2xl"
        >

          {children}

        </motion.div>

        {/* Footer */}

        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 0.6,
          }}
          className="mt-6 text-center text-xs tracking-wide text-gray-500"
        >

          Secure Authentication • TransitIQ

        </motion.p>

      </motion.div>

    </section>
  );
}