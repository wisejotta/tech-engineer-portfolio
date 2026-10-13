import { CaseStudyLayout } from "@/components/case-studies/case-study-layout"
import { DomainModel } from "@/components/case-studies/domain-model"
import { ArchitectureDiagram } from "@/components/case-studies/architecture-diagram"
import { WorkflowDiagram } from "@/components/case-studies/workflow-diagram"
import { DecisionCards } from "@/components/case-studies/decision-card"
import { ContributionCard } from "@/components/case-studies/contribution-card"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Audazes Safe Portal — Platform & Systems Case Study",
  description:
    "Multi-tenant security operations platform. Learn how I architected a system coordinating security personnel, clients, assets, compliance, incidents, and workflows.",
}

export default function AudazesCaseStudy() {
  const domainModel = {
    name: "Organisation",
    children: [
      { name: "Users" },
      { name: "Clients" },
      {
        name: "Personnel",
        children: [
          { name: "Documents" },
          { name: "Qualifications" },
          { name: "Assignments" },
        ],
      },
      { name: "Assets" },
      { name: "Incidents" },
      { name: "Operations" },
      { name: "Audit Events" },
    ],
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation back */}
      <div className="sticky top-0 z-30 glass py-4 px-6 border-b border-border/50">
        <div className="max-w-5xl mx-auto">
          <Link href="/#work">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Work
            </Button>
          </Link>
        </div>
      </div>

      <CaseStudyLayout
        title="Audazes Safe Portal"
        subtitle="Multi-tenant security operations and compliance platform designed to coordinate security personnel, clients, assets, compliance, incidents, documents and operational workflows within a controlled multi-tenant environment."
        sections={[
          {
            id: "01",
            title: "Context",
            children: (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3 text-foreground">The Operational Problem</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Security operations involve coordinating multiple entities: security personnel, clients, assets,
                    shifts, incidents, compliance documents, and access permissions. When these processes become
                    fragmented across spreadsheets, email, messaging applications and disconnected systems, they become
                    difficult to manage and audit.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-3 text-foreground">The Software Response</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Audazes is a platform designed to bring these operational entities and workflows into one auditable
                    system. It coordinates a multi-tenant environment where each organisation manages its own security
                    operations, compliance requirements, and personnel assignments—all within explicit permission
                    boundaries.
                  </p>
                </div>
              </div>
            ),
          },
          {
            id: "02",
            title: "System Overview",
            children: (
              <div className="space-y-8">
                <p className="text-muted-foreground leading-relaxed">
                  The system consists of three layers: the application interface, the API backbone, and the persistent data
                  layer with access control enforced at every level.
                </p>

                <ArchitectureDiagram
                  layers={[
                    {
                      title: "Users",
                      items: ["Security Personnel", "Supervisors", "Administrators", "Clients"],
                      color: "border-primary/30 bg-primary/5",
                    },
                    {
                      title: "Authentication",
                      items: ["Identity Verification", "Session Management", "JWT Tokens"],
                      color: "border-accent/30 bg-accent/5",
                    },
                    {
                      title: "Application",
                      items: ["React / TypeScript", "Operational Dashboards", "Workflow Interfaces"],
                      color: "border-primary/30 bg-primary/5",
                    },
                    {
                      title: "API & Logic",
                      items: ["Supabase Edge Functions", "Row-Level Security Policies", "Business Rules"],
                      color: "border-accent/30 bg-accent/5",
                    },
                    {
                      title: "Data Layer",
                      items: ["PostgreSQL", "RLS Policies", "Audit Trails"],
                      color: "border-primary/30 bg-primary/5",
                    },
                  ]}
                />
              </div>
            ),
          },
          {
            id: "03",
            title: "Domain Model",
            children: (
              <div className="space-y-8">
                <p className="text-muted-foreground leading-relaxed">
                  The system models operational entities independently while connecting them through explicit relationships
                  and permission boundaries. This structure allows the platform to scale to multiple organisations without
                  data leakage or permission confusion.
                </p>

                <DomainModel
                  root={domainModel}
                  description="The domain model separates concerns so each entity can evolve independently while maintaining clear data relationships."
                />
              </div>
            ),
          },
          {
            id: "04",
            title: "Security Architecture",
            children: (
              <div className="space-y-8">
                <p className="text-muted-foreground leading-relaxed">
                  Security operates at multiple layers: identity, authorisation, tenant isolation, and auditability.
                </p>

                <DecisionCards
                  decisions={[
                    {
                      question: "Authentication",
                      answer:
                        "Who is the user? Verified through session tokens and JWT claims. The system knows the user's identity.",
                    },
                    {
                      question: "Authorisation",
                      answer:
                        "What can the user do? Determined by role and organisation membership. The system checks permissions before any operation.",
                    },
                    {
                      question: "Tenant Isolation",
                      answer:
                        "Which organisation's data can the user access? Enforced at the database layer through RLS policies that filter all queries by organisation_id.",
                    },
                    {
                      question: "Auditability",
                      answer:
                        "What happened, when, and by whom? Every meaningful operation is logged with user, action, timestamp, and affected resource.",
                    },
                  ]}
                />

                <div className="bg-secondary/20 border border-border/30 rounded-lg p-6 my-8">
                  <h4 className="font-semibold text-foreground mb-4">RLS as the Security Boundary</h4>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    Row-Level Security policies operate at the PostgreSQL level, ensuring that even if application logic is
                    bypassed, the database enforces access control. Every query is scoped to the authenticated user's
                    organisation.
                  </p>
                  <code className="text-xs bg-background border border-border/50 rounded px-3 py-2 block font-mono text-muted-foreground">
                    {"WHERE org_id = auth.jwt()->'org_id'"}
                  </code>
                </div>
              </div>
            ),
          },
          {
            id: "05",
            title: "Operational Workflows",
            children: (
              <div className="space-y-8">
                <p className="text-muted-foreground leading-relaxed">
                  Security operations follow explicit workflows. Here&apos;s how personnel onboarding and assignment operates:
                </p>

                <WorkflowDiagram
                  steps={[
                    {
                      title: "Personnel Created",
                      description: "New security staff member enters the system.",
                    },
                    {
                      title: "Documents Uploaded",
                      description: "Qualifications, certifications, and compliance documents are attached.",
                    },
                    {
                      title: "Qualifications Verified",
                      description: "Documents are reviewed and compliance status is determined.",
                    },
                    {
                      title: "Compliance Status Calculated",
                      description: "System determines readiness for operational assignment based on qualifications.",
                    },
                    {
                      title: "Supervisor Assigns Staff",
                      description: "Once verified, supervisor can assign personnel to shifts and locations.",
                    },
                    {
                      title: "Operational Activity Recorded",
                      description: "All assignments and activities are tracked in real time.",
                    },
                    {
                      title: "Event Logged",
                      description: "Every action is recorded with user, timestamp, and outcome.",
                    },
                    {
                      title: "Report Available",
                      description: "Compliance and operational reports are generated from audit data.",
                    },
                  ]}
                />
              </div>
            ),
          },
          {
            id: "06",
            title: "Engineering Decisions",
            children: (
              <div className="space-y-8">
                <DecisionCards
                  decisions={[
                    {
                      question: "Why PostgreSQL?",
                      answer:
                        "Relational data with clear relationships (organisations, users, personnel, assets), constraints, and transactional requirements. SQL is explicit about data structure.",
                    },
                    {
                      question: "Why Supabase?",
                      answer:
                        "Authentication, PostgreSQL, Storage, and API capabilities provided a coherent platform foundation. No separate service sprawl.",
                    },
                    {
                      question: "Why RLS?",
                      answer:
                        "Access control needed to operate at the data layer rather than relying solely on frontend visibility. Every database query is scoped by the user's organisation.",
                    },
                    {
                      question: "Why modular architecture?",
                      answer:
                        "The platform contains distinct operational domains (Personnel, Assets, Incidents, Compliance) that can evolve independently.",
                    },
                  ]}
                />
              </div>
            ),
          },
          {
            id: "07",
            title: "My Contribution",
            children: (
              <ContributionCard
                contributions={[
                  {
                    label: "Requirements Analysis",
                    detail: "Translated operational needs into system requirements and data models.",
                  },
                  {
                    label: "System Architecture",
                    detail: "Designed multi-tenant structure, API boundaries, and permission model.",
                  },
                  {
                    label: "Database Design",
                    detail: "Modeled entities, relationships, constraints, and RLS policies.",
                  },
                  {
                    label: "UI Development",
                    detail: "Built React components for operational workflows, dashboards, and administration.",
                  },
                  {
                    label: "Authentication & Authorization",
                    detail: "Implemented Supabase Auth integration and role-based access control.",
                  },
                  {
                    label: "RLS Policies",
                    detail: "Wrote PostgreSQL Row-Level Security policies for tenant isolation and data access.",
                  },
                  {
                    label: "Workflow Implementation",
                    detail: "Built state machines and business logic for personnel onboarding and compliance.",
                  },
                  {
                    label: "Integration",
                    detail: "Wired application, API, and database layers into a coherent system.",
                  },
                ]}
              />
            ),
          },
          {
            id: "08",
            title: "Technical Stack",
            children: (
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Frontend</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>React 19</li>
                    <li>TypeScript</li>
                    <li>Vite</li>
                    <li>Tailwind CSS / shadcn/ui</li>
                    <li>Framer Motion</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Backend & Data</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>Supabase Auth</li>
                    <li>PostgreSQL</li>
                    <li>Row-Level Security</li>
                    <li>Supabase Edge Functions</li>
                    <li>JWT Authentication</li>
                  </ul>
                </div>
              </div>
            ),
          },
        ]}
      />
    </main>
  )
}
