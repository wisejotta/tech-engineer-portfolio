import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { CaseStudyLayout } from "@/components/case-studies/case-study-layout"
import { getPortfolioContent } from "@/lib/portfolio-content-service"

export default async function AbcAcademyPage() {
  const { projects } = await getPortfolioContent()
  const project = projects.find((item) => item.link.includes("abc-academy.co.za"))

  return (
    <CaseStudyLayout
      title={project?.title ?? "ABC Academy — Learning Management Platform"}
      subtitle={project?.description ?? "A learning platform built around structured modules, progress state, and interactive learning workflows."}
      sections={[
        {
          id: "01",
          title: "Product focus",
          children: <p>ABC Academy brings authentication, learning modules, progress tracking, dashboards, and content relationships into one focused learning experience.</p>,
        },
        {
          id: "02",
          title: "Evidence",
          children: (
            <div className="flex flex-col gap-6 not-prose">
              <div className="flex flex-wrap gap-2">{(project?.tags ?? []).map((tag) => <span key={tag} className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground">{tag}</span>)}</div>
              <Link href="https://abc-academy.co.za" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 text-primary hover:underline">Visit ABC Academy <ArrowUpRight data-icon="inline-end" /></Link>
            </div>
          ),
        },
      ]}
    />
  )
}
