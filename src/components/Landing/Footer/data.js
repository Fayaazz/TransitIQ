import {
  LayoutGrid,
  MapPinned,
  LogIn,
  Code2,
  FileText,
  Route,
  Mail,
  MapPin,
} from "lucide-react";

export const footerSections = [
  {
    title: "Product",
    links: [
      {
        icon: LayoutGrid,
        label: "Features",
        href: "#features",
      },
      {
        icon: MapPinned,
        label: "Platform",
        href: "#platform",
      },
      {
        icon: Route,
        label: "Live Tracking",
        href: "#tracking",
      },
      {
        icon: LogIn,
        label: "Dashboard Login",
        href: "/login",
      },
    ],
  },

  {
    title: "Resources",
    links: [
      {
        icon: Code2,
        label: "GitHub",
        href: "#",
      },
      {
        icon: FileText,
        label: "Roadmap",
        href: "#",
      },
      {
        icon: FileText,
        label: "Documentation",
        href: "#",
      },
    ],
  },
];

export const contact = [
  {
    icon: Mail,
    value: "transitiq@gmail.com",
  },
  {
    icon: MapPin,
    value: "Kerala, India",
  },
];

export const technologies = [
  "Next.js",
  "React",
  "Tailwind CSS",
  "Firebase",
];