import type { PortfolioContent } from "@/lib/portfolio-types"

export const defaultPortfolioContent: PortfolioContent = {
  projects: [
    {
      title: "Audazes Safe Portal",
      description:
        "Multi-tenant security operations platform turning workforce, compliance, assets, incidents, documents, and reporting into one auditable operational system.",
      image: "/projects/audazes-live.png",
      tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL"],
      link: "https://audazes.vip",
      github: null,
      featured: true,
    },
    {
      title: "GoodMove — Transport Operations",
      description:
        "Transport coordination platform prototype exploring scheduling, trip workflows, route tracking, and operational status for organisations, drivers, supervisors, and passengers.",
      image: "/projects/goodmove-live.png",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "Google Maps API", "Stripe"],
      link: "https://goodmove.co.za",
      github: null,
      featured: true,
    },
    {
      title: "ABC Academy — IT Learning Platform",
      description:
        "IT learning platform prototype exploring structured modules, progress tracking, achievements, and interactive learning workflows.",
      image: "/projects/abc-live.png",
      tags: ["React", "TypeScript", "Gamification", "LMS", "PostgreSQL"],
      link: "https://abc-academy.co.za",
      github: null,
      featured: true,
    },
    {
      title: "Client Web Development — 100+ Projects",
      description:
        "More than 100 projects delivered across WordPress, CMS implementations, landing pages, and custom web experiences for clients in more than 10 countries.",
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
      company: "Audazes Safe Portal",
      location: "Remote",
      period: "Jan 2026 - Present",
      description:
        "Designed and led development of a multi-tenant operational platform for a private security company.",
      achievements: [
        "Implemented role-based access control (RLS), audit logging, and incident management workflows",
        "Integrated IT governance and ISO-aligned controls into system architecture",
        "Defined data models, workflows, and system rules for operations, HR, and compliance",
        "Built with React + TypeScript + Vite, Tailwind CSS/shadcn/ui, and Supabase/PostgreSQL",
      ],
      technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL"],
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
      role: "Freelance Web Developer",
      company: "Fiverr",
      location: "Cape Town (Part-Time)",
      period: "Apr 2021 - Present",
      description:
        "Designed and developed responsive websites for small businesses and personal brands.",
      achievements: [
        "Built sites using WordPress, HTML, CSS, JavaScript and React",
        "Delivered complete client solutions: requirements gathering, execution, and delivery",
      ],
      technologies: ["WordPress", "React", "HTML", "CSS", "JavaScript"],
      link: null,
    },
    {
      role: "Administrative Assistant",
      company: "Audazes, Lda",
      location: "Angola (Hybrid)",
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
  ],
  education: [
    {
      degree: "Advanced Diploma in ICT: Applications Development (NQF 7)",
      major: "Applications Development",
      university: "Cape Peninsula University of Technology (CPUT)",
      period: "2024 - 2025",
      highlights: [
        "Advanced software development and application architecture",
        "Focus on modern development practices and enterprise solutions",
        "Capstone project in system design and implementation",
      ],
    },
    {
      degree: "Diploma in IT",
      major: "Software Development (NQF 6)",
      university: "Damelin College, Cape Town",
      period: "2020 - 2023",
      highlights: [
        "Built full-stack projects with relational databases and REST APIs",
        "Focused on software architecture, OOP, and systems analysis",
        "Collaborated in agile team projects with version control",
      ],
    },
    {
      degree: "Higher Certificate",
      major: "Business Management Practice (NQF 5)",
      university: "Boston City Campus & Business College, Cape Town",
      period: "2016 - 2018",
      highlights: [
        "Foundation in business operations and management principles",
        "Project management and organizational skills",
        "Communication and professional development",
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
