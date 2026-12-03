import { Icons } from "@/components/icons";
import { HomeIcon, FileTextIcon, Webhook, BadgeCheck } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Javascript } from "@/components/ui/svgs/javascript";
import { Supabase } from "@/components/ui/svgs/supabase";
import { Tailwindcss } from "@/components/ui/svgs/tailwindcss";
import { Cplusplus } from "@/components/ui/svgs/cplusplus";
import { Git } from "@/components/ui/svgs/git";
import { Vercel } from "@/components/ui/svgs/vercel";
import { N8n } from "@/components/ui/svgs/n8n";

export const DATA = {
  name: "Mohamed Yehya",
  initials: "MY",
  url: "https://mohamedyehya.vercel.app",
  description:
    "Full-stack developer. I build web apps, dashboards and automations with Next.js, TypeScript and Supabase. Open to freelance and contract work.",
  summary:
    "I build web apps end to end: CRMs, booking systems, admin dashboards, storefronts, and the automations that connect them. My stack is TypeScript and Next.js on Postgres/Supabase, with n8n for workflows.\n\nI care about the parts that stop an app from breaking in production: who can see what, validation on the server, and no double bookings. Computer Science student, available now for remote work.",
  skills: [
    { name: "TypeScript", icon: Typescript },
    { name: "JavaScript", icon: Javascript },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "React", icon: ReactLight },
    { name: "Node.js", icon: Nodejs },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Supabase", icon: Supabase },
    { name: "Tailwind CSS", icon: Tailwindcss },
    { name: "Python", icon: Python },
    { name: "C++", icon: Cplusplus },
    { name: "REST APIs", icon: Webhook },
    { name: "Git", icon: Git },
    { name: "Vercel", icon: Vercel },
    { name: "n8n", icon: N8n },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home", ariaLabel: undefined },
    {
      href: "/cv.pdf",
      icon: FileTextIcon,
      label: "CV",
      ariaLabel: "View CV (PDF, opens in a new tab)",
    },
  ],
  contact: {
    email: "muhamedyehya4@gmail.com",
    tel: "+201005015490",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/muhamedyehya4",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/mohamed-yehya-59514531b/",
        icon: Icons.linkedin,

        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Fiverr (Freelance)",
      href: "",
      badges: [],
      location: "Remote",
      title: "Freelance Full-Stack Developer",
      logoUrl: "/Fiverrlogo.png",
      start: "Feb 2026",
      end: "Present",
      description:
        "• Built and shipped a lead-management CRM for a real estate brokerage: ad leads routed to managers, team leaders and agents, each seeing only their own data. • Built a gym management platform with QR check-in, subscription tracking and automatic WhatsApp renewal reminders. • Built an e-commerce storefront and admin dashboard for a home-decor brand.",
    },
  ],
  education: [
    {
      school: "Egyptian Chinese University",
      href: "",
      degree: "B.Sc. in Computer Science",
      logoUrl: "/NewECULogo.png",
      start: "2024",
      end: "2028",
    },
  ],
  projects: [
    {
      title: "Top Notch Athletics: Gym Management Platform",
      href: "https://top-notch-athletics.vercel.app/demo",
      dates: "2026",
      active: true,
      description:
        "Members check in with a QR code, the gym sees who's active, and expiring members get a WhatsApp reminder automatically. Public website plus a staff system with separate views for admins, staff, coaches and athletes.\n\n• QR check-in that blocks expired subscriptions and double check-ins.\n• Each role only sees its own data, enforced in the database, not just the UI.\n• Bilingual (English/Arabic, right-to-left).\n\nBuilt for [Top Notch Athletics](https://www.instagram.com/top.notch.egypt)",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "PostgreSQL",
        "Row Level Security",
        "Vercel",
        "Evolution API",
        "i18n / RTL",
      ],
      links: [
        {
          type: "Live Demo",
          href: "https://top-notch-athletics.vercel.app/demo",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/topnotch-cover.png",
      video: "",
    },
    {
      title: "Real Estate CRM for Brokerage Firms",
      href: "https://demo-portfolio.webcrm.app/demo",
      dates: "2026",
      active: true,
      description:
        "Leads from Meta and TikTok ads land in one pool and get routed to managers, team leaders and agents, so no lead gets lost or hoarded. Multi-tenant: one app, many brokerages, fully separated data.\n\n• Agents only see their own leads; managers see their team.\n• Built-in discipline: daily lead caps, required notes on every status change, and stale leads go back to the pool.\n• Live demo has ~3,900 sample leads and resets nightly.\n\nClient: [Shahba Investments](https://www.instagram.com/shahba.investments/)",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "PostgreSQL",
        "Row Level Security",
        "Vercel",
      ],
      links: [
        {
          type: "Live Demo",
          href: "https://demo-portfolio.webcrm.app/demo",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/azurecoast-cover.png",
      video: "",
    },
    {
      title: "Relay: AI SaaS Landing Page",
      href: "https://yehya-demos.vercel.app/launch",
      dates: "Live demo",
      active: true,
      description:
        "Marketing site for an AI support product, built to convert.\n\n• Interactive product preview: click a ticket and watch the agent resolve it.\n• Animated pricing toggle, bento feature grid, count-up stats and FAQ.\n• Fully responsive, respects reduced-motion settings.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
      links: [
        {
          type: "Live Demo",
          href: "https://yehya-demos.vercel.app/launch",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/demo-relay.jpg",
      video: "",
    },
    {
      title: "Northwind: Analytics Dashboard",
      href: "https://yehya-demos.vercel.app/dashboard",
      dates: "Live demo",
      active: true,
      description:
        "Store admin dashboard with the numbers an owner checks every morning.\n\n• KPI cards with trends, revenue chart with previous-period comparison.\n• Traffic sources, top products with low-stock alerts.\n• Orders table with search, status filters and sorting.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts", "Motion"],
      links: [
        {
          type: "Live Demo",
          href: "https://yehya-demos.vercel.app/dashboard",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/demo-northwind.jpg",
      video: "",
    },
    {
      title: "Atlas: AI Chat App",
      href: "https://yehya-demos.vercel.app/assistant",
      dates: "Live demo",
      active: true,
      description:
        "ChatGPT-style assistant interface, ready to plug into any AI model.\n\n• Streaming answers with markdown, lists and copyable code blocks.\n• Stop, regenerate, copy and model picker.\n• Chat history sidebar, auto-growing input, mobile layout.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
      links: [
        {
          type: "Live Demo",
          href: "https://yehya-demos.vercel.app/assistant",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/demo-atlas.jpg",
      video: "",
    },
    {
      title: "Haven Studio: Booking App",
      href: "https://yehya-demos.vercel.app/booking",
      dates: "Live demo",
      active: true,
      description:
        "Online booking flow for a spa, salon or clinic.\n\n• Treatment and specialist selection, calendar with open and taken slots.\n• Form validation and an animated confirmation screen.\n• Live booking summary that updates as you go.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
      links: [
        {
          type: "Live Demo",
          href: "https://yehya-demos.vercel.app/booking",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/demo-haven.jpg",
      video: "",
    },
    {
      title: "Avoure — Luxury Home Decor Storefront",
      href: "https://avoure-storefront-nu.vercel.app/eg",
      dates: "2026",
      active: true,
      description:
        "Headless storefront for a home-decor brand, built on Medusa v2 and Next.js 15.\n\n• One-page checkout and order tracking without an account.\n• The demo runs on sample products and orders, so you can click through the full buying flow.",
      technologies: ["Next.js", "Medusa v2", "TypeScript", "Tailwind"],
      links: [
        {
          type: "Live Demo",
          href: "https://avoure-storefront-nu.vercel.app/eg",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/avoure-storefront-cover.jpeg",
      video: "",
    },
    {
      title: "Avoure — Commerce Admin Dashboard",
      href: "https://avoure-admin-demo-site.vercel.app/app/orders",
      dates: "2026",
      active: true,
      description:
        "The admin side of the Avoure store: orders, products, customers and inventory, plus a custom widget to lock the store during maintenance.\n\n• Try it freely: the demo runs on sample data and resets when you reload.",
      technologies: ["React", "Medusa Admin SDK", "MSW", "TypeScript"],
      links: [
        {
          type: "Live Demo",
          href: "https://avoure-admin-demo-site.vercel.app/app/orders",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/avoure-admin-cover.jpg",
      video: "",
    },
    {
      title: "Clinic Automation System",
      href: "https://github.com/muhamedyehya4/clinic-automation-system",
      dates: "2026",
      active: true,
      description:
        "Patients book, reschedule and get reminders over WhatsApp, with an AI assistant handling the conversation. 4 n8n pipelines, 148 nodes, Postgres underneath.\n\n• AI reads each message and routes it: booking, urgent triage, escalation to staff, or a review request.\n• Two patients can't grab the same slot, and nobody gets the same reminder twice.\n\nTeam of four; I designed the architecture and the workflows.",
      technologies: ["n8n", "PostgreSQL", "LLM", "WhatsApp API"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/muhamedyehya4/clinic-automation-system",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/clinic-cover.jpeg",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "ICPC ECPC National Finals: Honorable Mention",
      dates: "August 2025",
      location: "",
      description:
        "Honorable Mention at the 2025 ECPC, the national finals of the International Collegiate Programming Contest.",
      image: "/icpc.png",
      issuer: "ICPC",
      links: [
        {
          title: "Verify",
          href: "/icpc-egyptian-2025.pdf",
          icon: <BadgeCheck className="size-3" aria-hidden />,
          ariaLabel: "Verify certificate (PDF, opens in new tab)",
        },
      ],
    },
    {
      title: "ICPC ECPC Qualifications: 28th Place",
      dates: "July 2025",
      location: "",
      description:
        "Placed 28th in the 2025 ICPC ECPC qualification round, competing on algorithmic problem solving under contest time limits.",
      image: "/icpc.png",
      issuer: "ICPC",
      links: [
        {
          title: "Verify",
          href: "/icpc-ecpc-2025.pdf",
          icon: <BadgeCheck className="size-3" aria-hidden />,
          ariaLabel: "Verify certificate (PDF, opens in new tab)",
        },
      ],
    },
    {
      title: "Google Digital Marketing & E-commerce",
      dates: "July 2025",
      location: "Coursera",
      description:
        "Eight-course Google professional certificate covering digital marketing foundations, campaign measurement, email marketing and running e-commerce stores.",
      image: "/google.webp",
      issuer: "Google",
      links: [
        {
          title: "Verify",
          href: "https://coursera.org/verify/professional-cert/Y5R98AR9VQ51",
          icon: <BadgeCheck className="size-3" aria-hidden />,
          ariaLabel: "Verify certificate on Coursera (opens in new tab)",
        },
      ],
    },
    {
      title: "Google AI Essentials",
      dates: "March 2025",
      location: "Coursera",
      description:
        "Google course on using generative AI tools effectively: prompting, evaluating output, and responsible AI use at work.",
      image: "/google.webp",
      issuer: "Google",
      links: [
        {
          title: "Verify",
          href: "https://www.coursera.org/account/accomplishments/verify/EA16YI5ESLTE",
          icon: <BadgeCheck className="size-3" aria-hidden />,
          ariaLabel: "Verify certificate on Coursera (opens in new tab)",
        },
      ],
    },
    {
      title: "ALX AI Career Essentials",
      dates: "December 2024",
      location: "ALX",
      description:
        "Eight-week programme in AI-augmented professional development skills for the digital age.",
      image: "/alx.png",
      issuer: "ALX",
      links: [
        {
          title: "Verify",
          href: "https://intranet.alxswe.com/certificates/5xnTBePJ98",
          icon: <BadgeCheck className="size-3" aria-hidden />,
          ariaLabel: "Verify certificate on ALX (opens in new tab)",
        },
      ],
    },
  ],
} as const;
