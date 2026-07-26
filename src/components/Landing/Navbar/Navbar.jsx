"use client";

import Link from "next/link";

export default function Navbar() {

  const scrollToSection = (id) => {

    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: "smooth",
      });

  };

  return (

    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#030712]/70 backdrop-blur-xl">

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}

        <Link
          href="/"
          className="flex flex-col"
        >

          <span className="text-2xl font-bold text-white">

            Transit

            <span className="text-blue-500">

              IQ

            </span>

          </span>

          <span className="text-xs text-gray-400">

            Smart College Bus Tracking

          </span>

        </Link>

        {/* Navigation */}

        <nav className="hidden items-center gap-8 text-gray-300 md:flex">

          <button
            onClick={() => scrollToSection("home")}
            className="transition hover:text-white"
          >

            Home

          </button>

          <button
            onClick={() => scrollToSection("features")}
            className="transition hover:text-white"
          >

            Features

          </button>

          <Link
            href="/tracking"
            className="transition hover:text-white"
          >

            Live Tracking

          </Link>

          <button
            onClick={() => scrollToSection("footer")}
            className="transition hover:text-white"
          >

            About

          </button>

        </nav>

        {/* Buttons */}

        <div className="flex items-center gap-3">

          <Link
            href="/login"
            className="text-gray-300 transition hover:text-white"
          >

            Login

          </Link>

          <Link
            href="/login"
            className="rounded-full bg-blue-600 px-5 py-2 font-medium text-white transition hover:bg-blue-700"
          >

            Live Demo

          </Link>

        </div>

      </div>

    </header>

  );

}