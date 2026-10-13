import type { PortfolioContent } from "@/lib/portfolio-types"

export const defaultPortfolioContent: PortfolioContent = {
  projects: [
    {
      title: "Audazes Safe Portal",
      description:
        "Security operations platform work focused on governance requirements, operational workflows, documentation, access controls, and platform planning. Feature availability should be confirmed against the current implementation.",
      image: "/projects/audazes-live.png",
      tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL"],
      link: "https://audazes.vip",
      github: null,
      featured: true,
    },
    {
      title: "GoodMove — Transport Operations",
      description:
        "Transport coordination prototype in development. The scope and functionality are exploratory and should not be interpreted as a production service.",
      image: "/projects/goodmove-live.png",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Google Maps API", "Stripe"],
      link: "https://goodmove.co.za",
      github: null,
      featured: true,
    },
    {
      title: "ABC Academy — IT Learning Platform",
      description:
        "IT learning platform prototype in development. Planned learning workflows are not represented as production functionality.",
      image: "/projects/abc-live.png",
      tags: ["React", "TypeScript", "Gamification", "LMS", "PostgreSQL"],
      link: "https://abc-academy.co.za",
      github: null,
      featured: true,
    },
    {
      title: "Client Web Development — 100+ Projects",
      description:
        "Approximately 100 client projects across WordPress, CMS implementations, landing pages, and custom web experiences. The count is approximate.",
      image: "/projects/fiverr-live.png",
      tags: ["WordPress", "PHP", "HTML", "CSS", "JavaScript"],
      link: "https://www.fiverr.com/wisejotta",
      github: null,
      featured: true,
    },
    {
      title: "Wisejotta — Professional Profile",
      description:
        "A central profile and resource hub connecting my professional work, technical CV, social presence, and selected online projects.",
      image: "/projects/linktree-live.png",
      tags: ["Linktree", "Portfolio", "Professional Profile"],
      link: "https://linktr.ee/wisejotta",
      github: null,
      featured: false,
    },
  ],
  capabilities: [
    {
      id: "frontend",
      title: "Frontend Systems",
      description:
        "Building responsive, performant user interfaces with modern frameworks, state management patterns, and pixel-perfect designs that scale across devices.",
      color: "var(--primary)",
      technologies: [
        { name: "React", level: 92 },
        { name: "TypeScript", level: 90 },
        { name: "HTML/CSS", level: 95 },
        { name: "Tailwind CSS", level: 88 },
      ],
    },
    {
      id: "backend",
      title: "Backend Logic",
      description:
        "Architecting scalable APIs and services with robust error handling, performance optimization, and clean separation of concerns.",
      color: "var(--accent)",
      technologies: [
        { name: "Node.js", level: 90 },
        { name: "Express", level: 88 },
        { name: "API Design", level: 92 },
        { name: "Java", level: 75 },
      ],
    },
    {
      id: "data",
      title: "Data & Databases",
      description:
        "Designing efficient database schemas, optimizing queries, and implementing data models for operational and compliance systems.",
      color: "#10b981",
      technologies: [
        { name: "PostgreSQL", level: 90 },
        { name: "MySQL", level: 85 },
        { name: "Supabase", level: 88 },
        { name: "System Design", level: 85 },
      ],
    },
    {
      id: "security",
      title: "Security & Access Control",
      description:
        "Implementing authentication systems, RBAC/RLS policies, JWT authentication, and security best practices aligned with IT governance standards.",
      color: "#ef4444",
      technologies: [
        { name: "RBAC / RLS", level: 92 },
        { name: "JWT Authentication", level: 90 },
        { name: "API Security", level: 88 },
        { name: "IT Governance", level: 85 },
      ],
    },
    {
      id: "devops",
      title: "DevOps & Platforms",
      description:
        "Deploying and managing applications on cloud platforms, CMS systems, and workflow automation tools for efficient operations.",
      color: "#f59e0b",
      technologies: [
        { name: "Git", level: 92 },
        { name: "Supabase", level: 88 },
        { name: "HubSpot CMS", level: 82 },
        { name: "WordPress", level: 85 },
      ],
    },
    {
      id: "operations",
      title: "Systems & Operations",
      description:
        "Building workflow automation, CRM integrations, and operational platforms with attention to compliance and governance requirements.",
      color: "#8b5cf6",
      technologies: [
        { name: "Workflow Automation", level: 88 },
        { name: "CRM Systems", level: 85 },
        { name: "Freshdesk / ZohoDesk", level: 82 },
        { name: "Compliance Integration", level: 80 },
      ],
    },
  ],
  experiences: [
    {
      role: "IT Governance, Compliance & Platform Lead (Contract)",
      company: "Audazes, Lda",
      location: "Luanda",
      period: "Jan 2026 - Present",
      description:
        "Establishes IT governance practices and translates operational and compliance requirements into technology processes, documentation, access controls, and platform requirements.",
      achievements: [
        "Develops documentation and control frameworks covering information security, data handling, acceptable technology use, and system access",
        "Maps business workflows into digital processes for incident management, compliance monitoring, and operational reporting",
        "Contributes to planning internal platforms for security operations, incident recording, compliance activities, and audit preparation",
      ],
      technologies: ["IT Governance", "Information Security", "Access Control", "Workflow Design", "Technical Documentation"],
      link: "https://audazes.vip",
    },
    {
      role: "Back Office Assistant",
      company: "Lead Capital Group",
      location: "Cape Town",
      period: "May 2025 - Dec 2025",
      description:
        "Managed documentation and compliance for immigration processes with multilingual support.",
      achievements: [
        "Tracked client timelines and liaised with licensed consultants",
        "Delivered multilingual support for USA and Latin America (LATAM) clients",
        "Utilized CRM systems, Freshdesk, and ZohoDesk to streamline workflows",
        "Handled Tier 1 technical support and digital file management",
      ],
      technologies: ["Freshdesk", "ZohoDesk", "CRM Systems", "Document Management"],
      link: null,
    },
    {
      role: "Sales Representative",
      company: "Lead Capital Group",
      location: "Cape Town",
      period: "Jan 2025 - Apr 2025",
      description:
        "Converted outbound leads into clients across multilingual markets.",
      achievements: [
        "Served Portuguese, English, Spanish, and French speaking markets",
        "Provided multilingual support focused on USA and LATAM clients",
        "Enhanced client engagement through persuasive communication",
      ],
      technologies: ["CRM Systems", "Sales Automation"],
      link: null,
    },
    {
      role: "Full Stack Developer (Contract)",
      company: "HeyBassh",
      location: "Remote (Contract)",
      period: "Nov 2024 - Dec 2024",
      description:
        "Customized websites and landing pages using HubSpot CMS.",
      achievements: [
        "Maintained infrastructure and fixed performance issues",
        "Migrated content from Blogspot and ensured cross-browser compatibility",
        "Tested, debugged, and documented web components",
      ],
      technologies: ["HubSpot CMS", "JavaScript", "HTML", "CSS"],
      link: null,
    },
    {
      role: "Freelance Software & Web Developer",
      company: "Freelance",
      location: "Remote, Cape Town",
      period: "Apr 2021 - Present",
      description:
        "Gathers client requirements, designs page flows and interfaces, develops responsive websites and web applications, and manages testing, revisions, and deployment.",
      achievements: [
        "Develops responsive business websites and web applications using React, JavaScript, HTML, and CSS",
        "Structures application data and database relationships according to project requirements",
        "Diagnoses frontend issues and implements changes based on client feedback",
      ],
      technologies: ["WordPress", "React", "HTML", "CSS", "JavaScript"],
      link: null,
    },
    {
      role: "Admin & IT Support Assistant",
      company: "Audazes, Lda",
      location: "Luanda",
      period: "Feb 2019 - Dec 2019",
      description:
        "Supported executive tasks and legal document preparation.",
      achievements: [
        "Scheduled executive tasks and prepared legal documents",
        "Managed internal approvals and digital document workflows",
        "Supported IT and administrative operations with attention to detail",
      ],
      technologies: ["Document Management", "IT Support"],
      link: null,
    },
    {
      role: "Team Lead – Digital Content & Web Operations",
      company: "ICAA",
      location: "Remote, Cape Town",
      period: "Jan 2020 - Dec 2021",
      description: "Coordinated website content, publishing workflows, digital assets, and online user-experience improvements.",
      achievements: [
        "Managed publishing workflows across websites, blogs, and digital communication channels",
        "Reviewed content for accuracy and consistency before publication",
        "Coordinated contributors and recurring digital operations",
      ],
      technologies: ["Web Operations", "Digital Content", "Website Management"],
      link: null,
    },
    {
      role: "Administrative Assistant",
      company: "Venues and Destinations Options",
      location: "Cape Town",
      period: "Jul 2018 - Dec 2018",
      description: "Supported administrative records, documentation, correspondence, and team coordination.",
      achievements: [
        "Maintained client and operational information",
        "Prepared and organised business documentation",
        "Supported correspondence and internal coordination",
      ],
      technologies: ["Administration", "Documentation", "Information Management"],
      link: null,
    },
    {
      role: "Administrative Assistant",
      company: "Audazes, Lda",
      location: "Luanda",
      period: "Jul 2015 - Jul 2017",
      description: "Supported administrative documentation, executive scheduling, and operational coordination.",
      achievements: [
        "Maintained structured digital records and business documentation",
        "Coordinated schedules, appointments, and follow-up activities",
        "Managed document flows between stakeholders",
      ],
      technologies: ["Administration", "Documentation", "Operations"],
      link: null,
    },
  ],
  education: [
    {
      degree: "Advanced Diploma in ICT: Applications Development (NQF 7)",
      major: "Applications Development",
      university: "Cape Peninsula University of Technology (CPUT)",
      period: "2024 - 2025",
      highlights: [],
    },
    {
      degree: "Diploma in IT",
      major: "Software Development (NQF 6)",
      university: "Damelin College, Cape Town",
      period: "2020 - 2023",
      highlights: [],
    },
    {
      degree: "Diploma in Software Development",
      major: "Software Development",
      university: "Varsity College, Cape Town",
      period: "2018 - 2019",
      highlights: [],
    },
    {
      degree: "Higher Certificate",
      major: "Business Management Practice (NQF 5)",
      university: "Boston City Campus & Business College, Cape Town",
      period: "2016 - 2018",
      highlights: [],
    },
  ],
  contactLinks: [
    {
      label: "Email",
      value: "enilson.mvc@gmail.com",
      href: "mailto:enilson.mvc@gmail.com",
      copyable: true,
    },
    {
      label: "LinkedIn",
      value: "jetro-da-costa",
      href: "https://linkedin.com/in/jetro-da-costa-70281853",
      copyable: false,
    },
    {
      label: "GitHub",
      value: "@wisejotta",
      href: "https://github.com/wisejotta",
      copyable: false,
    },
  ],
}
