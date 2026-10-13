import { CaseStudyLayout } from "@/components/case-studies/case-study-layout"
import { ArchitectureDiagram } from "@/components/case-studies/architecture-diagram"
import { DecisionCards } from "@/components/case-studies/decision-card"
import { ContributionCard } from "@/components/case-studies/contribution-card"
import { WorkflowDiagram } from "@/components/case-studies/workflow-diagram"

export default function InfiniteCareCaseStudy() {
  return (
    <CaseStudyLayout
      title="Infinite Care Trade Space"
      subtitle="A commerce, inventory and logistics platform designed around the operational reality behind every order."
      sections={[
        {
          id: "01",
          title: "Context — commerce is an operational system",
          children: (
            <div className="flex flex-col gap-6">
              <p>
                Commerce becomes difficult when products, stock, warehouses, orders, point-of-sale activity and delivery operations live in separate tools. Infinite Care was approached as a business platform rather than a storefront: each transaction needed to remain connected to the people, inventory and fulfilment work behind it.
              </p>
              <p>
                The system brings catalogue management, inventory, warehouse operations, manufacturing, POS and logistics into a modular foundation that can grow with the organisation.
              </p>
            </div>
          ),
        },
        {
          id: "02",
          title: "System overview",
          children: (
            <ArchitectureDiagram
              layers={[
                { title: "Customer experience", items: ["Storefront", "POS", "Order status"], color: "border-primary/30" },
                { title: "Commerce domain", items: ["Products", "Orders", "Customers", "Pricing"], color: "border-accent/30" },
                { title: "Operations domain", items: ["Inventory", "Warehouse", "Manufacturing", "Logistics"], color: "border-primary/30" },
                { title: "Platform foundation", items: ["Authentication", "PostgreSQL", "Audit events", "Integrations"], color: "border-accent/30" },
              ]}
            />
          ),
        },
        {
          id: "03",
          title: "The operational flow",
          children: (
            <WorkflowDiagram
              steps={[
                { title: "Product defined" },
                { title: "Inventory allocated" },
                { title: "Order created" },
                { title: "Warehouse fulfils" },
                { title: "Delivery dispatched" },
                { title: "Customer receives" },
              ]}
            />
          ),
        },
        {
          id: "04",
          title: "Engineering decisions",
          children: (
            <DecisionCards
              decisions={[
                { question: "Modular domains", answer: "Separate commerce, inventory and logistics capabilities so each can evolve independently." },
                { question: "Inventory as a source of truth", answer: "Model stock movements explicitly rather than treating inventory as a number attached to a product." },
                { question: "Operational visibility", answer: "Keep order state, fulfilment state and delivery state distinct so exceptions remain visible." },
                { question: "Offline-aware operations", answer: "Design warehouse and POS workflows around unreliable connectivity and delayed synchronisation." },
              ]}
            />
          ),
        },
        {
          id: "05",
          title: "My contribution",
          children: (
            <ContributionCard
              contributions={[
                { label: "Requirements analysis and domain modelling" },
                { label: "Platform architecture and modular system design" },
                { label: "Commerce, inventory and workflow implementation" },
                { label: "Data relationships, state transitions and integration planning" },
                { label: "Interface design for customer and operational users" },
              ]}
            />
          ),
        },
      ]}
    />
  )
}
