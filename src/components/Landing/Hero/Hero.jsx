"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

import {
  ArrowRight,
  Play,
  Sparkles,
  ShieldCheck,
  MapPinned,
  Bell,
  Bus,
  Activity,
  Clock3,
} from "lucide-react";

export default function Hero() {
  const router = useRouter();

  const scrollToFeatures = () => {
    document
      .getElementById("features")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#030712] text-white"
    >
      {/* ================= Background ================= */}

      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-0 h-[950px] w-[950px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[200px]" />

        <div className="absolute right-0 top-24 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[180px]" />

        <div className="absolute left-0 bottom-0 h-[450px] w-[450px] rounded-full bg-indigo-600/10 blur-[180px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right,#ffffff 1px,transparent 1px),linear-gradient(to bottom,#ffffff 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 py-28 lg:px-10">

        <div className="grid w-full items-center gap-24 lg:grid-cols-2">

          {/* ================= LEFT ================= */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
          >

            {/* Badge */}

            <motion.div
              initial={{ opacity:0,y:20 }}
              animate={{ opacity:1,y:0 }}
              transition={{ delay:.2 }}
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-3 text-blue-400 backdrop-blur-xl"
            >

              <Sparkles size={18} />

              <span>
                Smart College Transportation Platform
              </span>

            </motion.div>

            {/* Heading */}

            <motion.h1
              initial={{ opacity:0,y:30 }}
              animate={{ opacity:1,y:0 }}
              transition={{ delay:.35 }}
              className="text-6xl font-black leading-[0.95] lg:text-[88px]"
            >

              Never Miss

              <br />

              Your College

              <br />

              Bus Again.

            </motion.h1>

            {/* Description */}

            <motion.p
              initial={{ opacity:0,y:25 }}
              animate={{ opacity:1,y:0 }}
              transition={{ delay:.5 }}
              className="mt-8 max-w-xl text-lg leading-9 text-gray-400"
            >

              Track your assigned college bus in real time with
              live GPS, intelligent ETA prediction, route
              management and instant notifications — all from
              one modern platform.

            </motion.p>

            {/* Buttons */}

            <motion.div
              initial={{ opacity:0,y:20 }}
              animate={{ opacity:1,y:0 }}
              transition={{ delay:.7 }}
              className="mt-12 flex flex-wrap gap-5"
            >

              <button
                onClick={() => router.push("/tracking")}
                className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 px-8 py-4 font-semibold shadow-[0_25px_70px_rgba(37,99,235,.45)] transition hover:scale-105"
              >

                <Play size={18} />

                Live Tracking

              </button>

              <button
                onClick={scrollToFeatures}
                className="group flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-8 py-4 backdrop-blur-xl transition hover:bg-white hover:text-black"
              >

                Explore Features

                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />

              </button>

            </motion.div>

            {/* Feature Chips */}

            <motion.div
              initial={{ opacity:0,y:20 }}
              animate={{ opacity:1,y:0 }}
              transition={{ delay:.9 }}
              className="mt-12 flex flex-wrap gap-4"
            >

              {[
                {
                  icon:<Bus size={18}/>,
                  title:"Driver Dashboard"
                },
                {
                  icon:<MapPinned size={18}/>,
                  title:"Live GPS"
                },
                {
                  icon:<Bell size={18}/>,
                  title:"Smart Alerts"
                },
                {
                  icon:<ShieldCheck size={18}/>,
                  title:"Secure"
                }
              ].map((item,index)=>(

                <div
                  key={index}
                  className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-xl"
                >

                  <div className="text-blue-500">

                    {item.icon}

                  </div>

                  <span className="text-sm text-gray-300">

                    {item.title}

                  </span>

                </div>

              ))}

            </motion.div>

            {/* Statistics */}

            <motion.div
              initial={{ opacity:0,y:20 }}
              animate={{ opacity:1,y:0 }}
              transition={{ delay:1.1 }}
              className="mt-20 grid grid-cols-3 gap-10"
            >

              <div>

                <Activity className="mb-3 text-blue-500"/>

                <h2 className="text-3xl font-bold">

                  Live

                </h2>

                <p className="text-gray-400">

                  Tracking

                </p>

              </div>

              <div>

                <Clock3 className="mb-3 text-blue-500"/>

                <h2 className="text-3xl font-bold">

                  99%

                </h2>

                <p className="text-gray-400">

                  Accuracy

                </p>

              </div>

              <div>

                <Bus className="mb-3 text-blue-500"/>

                <h2 className="text-3xl font-bold">

                  24/7

                </h2>

                <p className="text-gray-400">

                  Monitoring

                </p>

              </div>

            </motion.div>

          </motion.div>

          {/* ================= RIGHT SIDE (PART 2) STARTS HERE ================= */}<motion.div
  initial={{
    opacity: 0,
    scale: 0.9,
  }}
  animate={{
    opacity: 1,
    scale: 1,
  }}
  transition={{
    duration: 1,
  }}
  className="relative flex items-center justify-center"
>

  {/* Main Glow */}

  <div className="absolute h-[720px] w-[720px] rounded-full bg-blue-500/20 blur-[180px]" />

  <div className="absolute right-0 top-10 h-[300px] w-[300px] rounded-full bg-cyan-500/20 blur-[150px]" />

  {/* Laptop */}

  <motion.div

    animate={{
      y: [0, -15, 0],
      rotate: [0, -0.5, 0],
    }}

    transition={{
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut",
    }}

    className="relative z-20"

  >

    <div className="rounded-[34px] border border-blue-500/20 bg-[#0B1220] p-4 shadow-[0_70px_170px_rgba(37,99,235,.35)]">

      <div className="overflow-hidden rounded-[24px]">

        <Image
          src="/dashboard.png"
          alt="TransitIQ Dashboard"
          width={1300}
          height={820}
          priority
          className="rounded-[24px] scale-105"
        />

      </div>

    </div>

    <div className="mx-auto h-5 w-[92%] rounded-b-[34px] bg-gradient-to-b from-gray-300 via-gray-500 to-gray-700" />

  </motion.div>

  {/* Phone */}

  <motion.div

    animate={{
      y: [0, -12, 0],
      rotate: [0, 1, 0],
    }}

    transition={{
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
    }}

    className="absolute -bottom-12 -right-16 z-40"

  >

    <div className="rounded-[42px] bg-black p-2 shadow-[0_40px_90px_rgba(0,0,0,.65)]">

      <div className="relative overflow-hidden rounded-[34px]">

        <Image
          src="/student-phone.png"
          alt="Student Dashboard"
          width={235}
          height={490}
          className="rounded-[34px]"
        />

        <div className="absolute left-1/2 top-3 h-5 w-28 -translate-x-1/2 rounded-full bg-black" />

      </div>

    </div>

  </motion.div>

  {/* Live Bus Card */}

  <motion.div

    animate={{
      y: [0, -10, 0],
    }}

    transition={{
      duration: 4,
      repeat: Infinity,
    }}

    className="absolute left-0 top-5 z-40 hidden xl:block"

  >

    <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-2xl shadow-2xl">

      <div className="flex items-center gap-3">

        <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse" />

        <span className="font-semibold">

          LIVE TRACKING

        </span>

      </div>

      <div className="mt-5 space-y-2">

        <p className="text-sm text-gray-300">

          Bus

        </p>

        <h2 className="font-bold">

          KL-07 AB 1234

        </h2>

        <p className="text-sm text-gray-300">

          Route

        </p>

        <h2 className="font-semibold">

          Thodupuzha → ICET

        </h2>

        <p className="text-green-400">

          ETA • 6 Minutes

        </p>

      </div>

    </div>

  </motion.div>

  {/* Journey Card */}

  <motion.div

    animate={{
      y: [0, 10, 0],
    }}

    transition={{
      duration: 5,
      repeat: Infinity,
    }}

    className="absolute left-5 bottom-24 hidden lg:block"

  >

    <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur-xl shadow-2xl">

      <p className="text-gray-300">

        Journey Progress

      </p>

      <h2 className="mt-3 text-5xl font-black">

        72%

      </h2>

      <div className="mt-5 h-2 w-52 rounded-full bg-white/10">

        <div className="h-2 w-[72%] rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />

      </div>

      <div className="mt-5 flex justify-between text-sm text-gray-300">

        <span>

          Current

        </span>

        <span>

          Vazhakulam

        </span>

      </div>

      <div className="mt-2 flex justify-between text-sm text-gray-300">

        <span>

          Next

        </span>

        <span>

          ICET

        </span>

      </div>

    </div>

  </motion.div>      {/* Decorative Orbit Rings */}

      <div className="absolute left-1/2 top-1/2 h-[760px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-500/10" />

      <div className="absolute left-1/2 top-1/2 h-[920px] w-[920px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5" />

      <div className="absolute left-1/2 top-1/2 h-[1080px] w-[1080px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-500/5" />

      {/* Floating Particles */}

      <motion.div
        animate={{
          y: [0, -20, 0],
          opacity: [0.3, 1, 0.3],
          scale: [1, 1.4, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute left-[8%] top-[18%] h-3 w-3 rounded-full bg-blue-500 shadow-[0_0_30px_#3B82F6]"
      />

      <motion.div
        animate={{
          y: [0, 18, 0],
          opacity: [0.2, 1, 0.2],
          scale: [1, 1.5, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
        }}
        className="absolute right-[10%] top-[28%] h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_25px_#22D3EE]"
      />

      <motion.div
        animate={{
          y: [0, -16, 0],
          opacity: [0.4, 1, 0.4],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
        }}
        className="absolute left-[18%] bottom-[18%] h-2.5 w-2.5 rounded-full bg-indigo-400 shadow-[0_0_25px_#818CF8]"
      />

      <motion.div
        animate={{
          y: [0, 15, 0],
          opacity: [0.3, 1, 0.3],
          scale: [1, 1.4, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute right-[12%] bottom-[20%] h-4 w-4 rounded-full bg-blue-500 shadow-[0_0_35px_#2563EB]"
      />

      {/* Glass Reflection */}

      <div className="pointer-events-none absolute inset-0 rounded-[40px] bg-gradient-to-br from-white/5 via-transparent to-transparent" />

    </motion.div>

        </div>

      </div>

      {/* Bottom Fade */}

      <div className="pointer-events-none absolute bottom-0 left-0 h-48 w-full bg-gradient-to-t from-[#030712] via-[#030712]/80 to-transparent" />

    </section>

  );

}