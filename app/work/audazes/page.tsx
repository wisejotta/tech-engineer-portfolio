import { Navigation } from "@/components/sections/navigation"
import { CaseStudyLayout } from "@/components/case-studies/case-study-layout"
import { ArchitectureDiagram } from "@/components/case-studies/architecture-diagram"
import { DomainModel } from "@/components/case-studies/domain-model"
import { WorkflowDiagram } from "@/components/case-studies/workflow-diagram"
import { DecisionCards } from "@/components/case-studies/decision-card"
import { ContributionCard } from "@/components/case-studies/contribution-card"

export const metadata = {
  title: "AUDazes Safe Portal | Engineering Case Study",
  description: "A case study in multi-tenant security operations, compliance workflows, and data-layer authorisation.",
}

const architectureLayers = [
  { title: "Users", items: ["Staff, supervisors, clients, administrators"], color: "border-primary/30 bg-primary/5" },
  { title: "Application", items: ["React interface", "TypeScript domain modules", "Operational workflows"], color: "border-accent/30 bg-accent/5" },
  { title: "Supabase platform", items: ["Authentication", "PostgreSQL API", "Document storage"], color: "border-primary/30 bg-primary/5" },
  { title: "Data layer", items: ["Relational entities", "Row-level security", "Audit events"], color: "border-accent/30 bg-accent/5" },
]

const domainModel = {
  name: "Organisation",
  children: [
    { name: "Users" },
    { name: "Clients" },
    { name: "Staff", children: [{ name: "Documents" }, { name: "Qualifications" }, { name: "Assignments" }] },
    { name: "Assets" },
    { name: "Incidents" },
    { name: "Operations" },
    { name: "Audit Events" },
  ],
}

export default function AudazesCaseStudy() {
  return (
    <main className="relative min-h-screen overflow-hidden noise">
      <div className="fixed inset-0 bg-gradient-to-br from-background via-background to-primary/5 pointer-events-none" />
      <div className="fixed inset-0 bg-grid opacity-20 pointer-events-none" />
      <Navigation />
      <CaseStudyLayout
        title="AUDazes Safe Portal"
        subtitle="A multi-tenant security operations and compliance platform for coordinating people, assets, incidents, documents, and controlled access."
        sections={[
          {
            id: "01",
            title: "Context — the operational problem",
            children: (
              <div className="flex flex-col gap-5">
                <p>Security operations involve people, clients, assets, shifts, incidents, documents, compliance requirements, and access permissions. These processes become difficult to manage when information is fragmented across spreadsheets, messaging applications, and disconnected systems.</p>
                <p>The platform response was to model those operational entities explicitly, connect them through workflows, and enforce access boundaries at the data layer.</p>
              </div>
            ),
          },
          {
            id: "02",
            title: "System overview",
            children: (
              <div className="flex flex-col gap-5">
                <p>The system separates the user-facing operational experience from the platform services and the underlying security model. Each layer has a clear responsibility and can evolve without hiding important behaviour inside the interface.</p>
                <ArchitectureDiagram layers={architectureLayers} />
              </div>
            ),
          },
          {
            id: "03",
            title: "Domain model",
            children: (
              <div className="flex flex-col gap-5">
                <p>The system models operational entities independently while connecting them through explicit relationships and permission boundaries.</p>
                <DomainModel root={domainModel} description="The organisation is the tenant boundary. Operational records remain connected to that boundary as they move through the system." />
              </div>
            ),
          },
          {
            id: "04",
            title: "Security architecture",
            children: (
              <div className="flex flex-col gap-5">
                <p>Authentication answers who the user is. Authorisation answers what they can do. Tenant isolation determines which organisation&apos;s data they can access, while auditability records what happened, when, and by whom.</p>
                <WorkflowDiagram steps={[{ title: "Authentication", description: "Establish the user identity." }, { title: "Identity and role", description: "Resolve the user's operational role." }, { title: "Organisation / tenant", description: "Scope access to the correct organisation." }, { title: "Resource and RLS policy", description: "Permit only the intended operation at the data layer." }]} />
              </div>
            ),
          },
          {
            id: "05",
            title: "Operational workflow",
            children: (
              <div className="flex flex-col gap-5">
                <p>A compliance workflow turns a sequence of administrative actions into an observable operational state.</p>
                <WorkflowDiagram steps={[{ title: "Staff member created" }, { title: "Documents uploaded" }, { title: "Qualifications verified" }, { title: "Compliance status calculated" }, { title: "Supervisor assigns staff" }, { title: "Operational activity recorded" }, { title: "Event logged and report available" }]} />
              </div>
            ),
          },
          {
            id: "06",
            title: "Engineering decisions",
            children: <DecisionCards decisions={[{ question: "Why PostgreSQL?", answer: "Operational data has clear relationships, constraints, and transactional requirements, making a relational model a strong fit." }, { question: "Why Supabase?", answer: "Authentication, PostgreSQL, storage, and API capabilities provide a coherent platform foundation for a controlled operational system." }, { question: "Why RLS?", answer: "Access control needs to operate at the data layer rather than relying solely on frontend visibility or route-level checks." }, { question: "Why modular architecture?", answer: "Distinct operational domains can evolve independently while preserving a shared security and data model." }]} />,
          },
          {
            id: "07",
            title: "My contribution",
            children: <ContributionCard contributions={[{ label: "Requirements analysis", detail: "Translated operational requirements into entities, states, roles, and workflows." }, { label: "System architecture", detail: "Defined the application, data, storage, and permission boundaries." }, { label: "Database design", detail: "Designed relationships and tenant-aware access patterns." }, { label: "Authentication and authorisation", detail: "Implemented identity, role, organisation, and resource-level access concerns." }, { label: "Workflow implementation", detail: "Connected compliance and operational actions into traceable states." }, { label: "Technical documentation", detail: "Made system behaviour and engineering decisions understandable." }]} />,
          },
        ]}
      />
    </main>
  )
}

