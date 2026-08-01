"use client";

import { Badge } from "@/components/UI/Badge";
import {
  footerSections,
  contact,
  technologies,
} from "./data";

export default function Footer() {
  const handleNavigation = (href) => {
    if (href.startsWith("#")) {
      const id = href.replace("#", "");

      document
        .getElementById(id)
        ?.scrollIntoView({
          behavior: "smooth",
        });

      return;
    }

    window.location.href = href;
  };

  return (
    <footer className="border-t border-white/10 bg-[#020617]">

      <div className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-12 lg:grid-cols-4">

          {/* Brand */}

          <div>

            <h2 className="text-3xl font-bold text-white">
              Transit
              <span className="text-blue-500">IQ</span>
            </h2>

            <p className="mt-5 text-lg font-medium text-white">
              Know your ride.
              <br />
              Plan your time.
            </p>

            <p className="mt-5 leading-8 text-gray-400">
              Intelligent transportation platform for educational
              institutions. Built with clean architecture,
              modern technologies and a long-term vision.
            </p>

          </div>

          {/* Dynamic Footer Sections */}

          {footerSections.map((section) => (

            <div key={section.title}>

              <h3 className="mb-5 text-lg font-semibold text-white">
                {section.title}
              </h3>

              <ul className="space-y-4">

                {section.links.map((link) => {

                  const Icon = link.icon;

                  return (

                    <li key={link.label}>

                      <button
                        onClick={() => handleNavigation(link.href)}
                        className="flex items-center gap-3 text-gray-400 transition hover:text-white"
                      >
                        <Icon size={18} />

                        {link.label}

                      </button>

                    </li>

                  );

                })}

              </ul>

            </div>

          ))}

          {/* Contact */}

          <div>

            <h3 className="mb-5 text-lg font-semibold text-white">
              Contact
            </h3>

            <div className="space-y-4">

              {contact.map((item) => {

                const Icon = item.icon;

                return (

                  <div
                    key={item.value}
                    className="flex items-center gap-3 text-gray-400"
                  >

                    <Icon size={18} />

                    {item.value}

                  </div>

                );

              })}

            </div>

            <div className="mt-8">

              <p className="mb-4 text-white font-medium">
                Built With
              </p>

              <div className="flex flex-wrap gap-2">

                {technologies.map((tech) => (

                  <Badge key={tech}>
                    {tech}
                  </Badge>

                ))}

              </div>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-16 border-t border-white/10 pt-8 text-center">

          <p className="text-gray-400">
            © 2026 TransitIQ. All rights reserved.
          </p>

          <p className="mt-2 text-sm text-gray-500">
            Built with ❤️ in India using Next.js, React, Tailwind CSS and Firebase.
          </p>

        </div>

      </div>

    </footer>
  );
}