import {
  RiTailwindCssFill,
  RiNextjsFill,
  RiSupabaseFill,
} from "react-icons/ri";
import { FaLaravel } from "react-icons/fa";
import {
  SiMysql,
  SiMongodb,
  SiShadcnui,
  SiAppwrite,
  SiWasmer,
} from "react-icons/si";
export const portfolioItems = [
  {
    image: "/portfolio/eventrouz.png",
    title: "Eventrouz - Booking your event",
    desc: "Eventrouz is a modern event ticketing platform built to streamline how organizers and attendees manage and book event tickets. It supports flexible single-day and multi-day ticket packages, persistent shopping carts, seamless Midtrans payment processing, instant QR code e-ticket generation, and camera-based on-site check-in verification.",
    githubUrl: "https://github.com/mrakasondara/eventrouz",
    deployUrl: "https://eventrouz.netlify.app/",
    techStack: [
      {
        name: "nextjs",
        component: RiNextjsFill,
      },
      {
        name: "laravel",
        component: FaLaravel,
      },
      {
        name: "tailwindcss",
        component: RiTailwindCssFill,
        className: "text-blue-500",
      },
      {
        name: "shadcn",
        component: SiShadcnui,
      },
      {
        name: "mysql",
        component: SiMysql,
        className: "text-blue-600",
      },
      {
        name: "appwrite",
        component: SiAppwrite,
        className: "text-red-600",
      },
      {
        name: "wasmer",
        component: SiWasmer,
        className: "text-indigo-600",
      },
      {
        name: "midtrans",
      },
    ],
  },
  {
    image: "/portfolio/padel-point.png",
    title: "Padel Point",
    desc: "Padel Point is a web-based padel court booking application that allows users to view court availability, make reservations, and manage transactions easily..",
    githubUrl: "https://github.com/mrakasondara/padel-point",
    deployUrl: "https://padel-point.netlify.app/",
    techStack: [
      {
        name: "nextjs",
        component: RiNextjsFill,
      },
      {
        name: "tailwindcss",
        component: RiTailwindCssFill,
        className: "text-blue-500",
      },
      {
        name: "shadcn",
        component: SiShadcnui,
      },
      {
        name: "mongodb",
        component: SiMongodb,
        className: "text-green-600",
      },
      {
        name: "supabase",
        component: RiSupabaseFill,
      },
      {
        name: "midtrans",
      },
    ],
  },
  {
    image: "/portfolio/arthavo.jpeg",
    title: "Arthavo",
    desc: "Arthavo Finance App is a web-based financial management application that helps users record income, expenses, subscriptions, and monitor financial conditions in real-time with a modern and responsive display.",
    githubUrl: "https://github.com/mrakasondara/finance-app",
    deployUrl: "https://arthavo.netlify.app/",
    techStack: [
      {
        name: "nextjs",
        component: RiNextjsFill,
      },
      {
        name: "tailwindcss",
        component: RiTailwindCssFill,
        className: "text-blue-500",
      },
      {
        name: "shadcn",
        component: SiShadcnui,
      },
      {
        name: "mongodb",
        component: SiMongodb,
        className: "text-green-600",
      },
      {
        name: "supabase",
        component: RiSupabaseFill,
      },
    ],
  },
];
