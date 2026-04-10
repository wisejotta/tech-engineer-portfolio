import type { PortfolioContent } from "@/lib/portfolio-types"

export const defaultPortfolioContent: PortfolioContent = {
  projects: [
    {
      title: "Audazes Security Platform",
      description:
        "End-to-end security operations and asset management platform for enterprise clients. Built real-time monitoring dashboards, incident response workflows, and asset tracking with GPS integration. Handles 24/7 security operations across multiple client sites.",
      image: "/projects/audazes-screenshot.jpg",
      tags: ["React", "Node.js", "PostgreSQL", "WebSockets", "AWS"],
      link: "https://audazes.vip",
      github: null,
      featured: true,
    },
    {
      title: "GoodMove Transport Platform",
      description:
        "Comprehensive transport logistics solution serving companies, churches, and event organizers across South Africa. Features fleet management, real-time booking system, route optimization, and automated dispatch. Processes hundreds of bookings monthly.",
      image: "/projects/goodmove-screenshot.jpg",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Google Maps API", "Stripe"],
      link: "https://goodmove.co.za",
      github: null,
      featured: true,
    },
  ],
  capabilities: [
    {
      id: "frontend",
      title: "Frontend Systems",
      description:
        "Building responsive, performant user interfaces with modern frameworks and state management patterns.",
      color: "var(--primary)",
      technologies: [
        { name: "React", level: 95 },
        { name: "Next.js", level: 90 },
        { name: "TypeScript", level: 92 },
      ],
    },
    {
      id: "backend",
      title: "Backend Logic",
      description:
        "Architecting scalable APIs and services with robust error handling and performance optimization.",
      color: "var(--accent)",
      technologies: [
        { name: "Node.js", level: 92 },
        { name: "Express", level: 88 },
        { name: "REST APIs", level: 95 },
      ],
    },
  ],
  experiences: [
    {
      role: "Founder & Lead Developer",
      company: "Audazes Security",
      location: "South Africa / Remote",
      period: "2023 - Present",
      description:
        "Founded and built a comprehensive security operations and asset management platform.",
      achievements: [
        "Architected real-time security monitoring with WebSocket-based alerts",
        "Built GPS-integrated asset tracking serving multiple client sites",
      ],
      technologies: ["React", "Node.js", "PostgreSQL", "WebSockets", "AWS"],
      link: "https://audazes.vip",
    },
  ],
  education: [
    {
      degree: "Diploma in Information Technology",
      major: "Software Engineering",
      university: "Cape Peninsula University of Technology",
      period: "2018 - 2020",
      highlights: [
        "Built full-stack coursework projects with relational databases and REST APIs",
        "Focused on software architecture, OOP, and systems analysis",
        "Collaborated in agile team projects with version control best practices",
      ],
    },
    {
      degree: "Professional Certification Track",
      major: "Cloud & Modern Web Development",
      university: "AWS Training / Online Professional Programs",
      period: "2021 - Present",
      highlights: [
        "Advanced practical coursework in cloud deployment and scalability",
        "Continuous learning in security-first engineering practices",
        "Hands-on specialization in modern TypeScript and backend service design",
      ],
    },
  ],
  contactLinks: [
    {
      label: "Email",
      value: "jetro@dacosta.dev",
      href: "mailto:jetro@dacosta.dev",
      copyable: true,
    },
    {
      label: "GitHub",
      value: "@jetrodacosta",
      href: "https://github.com/jetrodacosta",
      copyable: false,
    },
  ],
}
