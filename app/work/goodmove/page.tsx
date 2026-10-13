import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { CaseStudyLayout } from "@/components/case-studies/case-study-layout"
import { getPortfolioContent } from "@/lib/portfolio-content-service"

export default async function GoodMovePage() {
  const { projects } = await getPortfolioContent()
  const project = projects.find((item) => item.link.includes("goodmove.co.za"))

  return (
    <CaseStudyLayout
      title={project?.title ?? "GoodMove — Transport Coordination Platform"}
      subtitle={project?.description ?? "A transport coordination platform for scheduled trips, people, routes, and operational exceptions."}
      sections={[
        {
          id: "01",
          title: "System focus",
          children: <p>GoodMove models the operational journey from organisation and route planning through trips, drivers, passengers, status updates, and outcomes.</p>,
        },
        {
          id: "02",
          title: "Evidence",
          children: (
            <div className="flex flex-col gap-6 not-prose">
              <div className="flex flex-wrap gap-2">{(project?.tags ?? []).map((tag) => <span key={tag} className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground">{tag}</span>)}</div>
              <Link href="https://goodmove.co.za" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-primary hover:underline">Visit GoodMove <ArrowUpRight data-icon="inline-end" /></Link>
            </div>
          ),
        },
      ]}
    />
  )
}
