"use client";

export default function Footer() {

  const scrollToSection = (id) => {

    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: "smooth",
      });

  };

  return (

    <footer
      id="footer"
      className="border-t border-white/10 bg-[#020617]"
    >

      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-10 md:grid-cols-3">

          {/* Logo */}

          <div>

            <h2 className="text-3xl font-bold text-white">

              Transit

              <span className="text-blue-500">

                IQ

              </span>

            </h2>

            <p className="mt-4 text-gray-400">

              Smart College Bus Tracking System powered by
              AI and GPS technology.

            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="mb-4 font-semibold text-white">

              Quick Links

            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>

                <button
                  onClick={() => scrollToSection("home")}
                  className="transition hover:text-white"
                >

                  Home

                </button>

              </li>

              <li>

                <button
                  onClick={() => scrollToSection("features")}
                  className="transition hover:text-white"
                >

                  Features

                </button>

              </li>

              <li>

                <button
                  onClick={() => scrollToSection("tracking")}
                  className="transition hover:text-white"
                >

                  Live Tracking

                </button>

              </li>

              <li>

                <button
                  onClick={() => window.location.href="/login"}
                  className="transition hover:text-white"
                >

                  Dashboard Login

                </button>

              </li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="mb-4 font-semibold text-white">

              Contact

            </h3>

            <p className="text-gray-400">

              📧 transitiq@gmail.com

            </p>

            <p className="mt-2 text-gray-400">

              📍 Kerala, India

            </p>

          </div>

        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-gray-500">

          © 2026 TransitIQ. All Rights Reserved.

        </div>

      </div>

    </footer>

  );

}