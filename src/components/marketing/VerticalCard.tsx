import * as React from "react"
import { Vertical } from "@/lib/config/verticals"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface VerticalCardProps extends React.HTMLAttributes<HTMLDivElement> {
  vertical: Vertical
  /** Heading level for the name: h2 when the card list sits directly under the page h1. */
  headingLevel?: "h2" | "h3"
}

export function VerticalCard({ vertical, headingLevel = "h3", className, ...props }: VerticalCardProps) {
  const Heading = headingLevel
  return (
    <Link href={`/solutions/${vertical.slug}`} className="group block h-full rounded-2xl">
      <div className={cn("glass-card h-full p-6 flex flex-col gap-4 glass-card-hover", className)} {...props}>
        <div className="flex-1 space-y-2">
          <Heading className="text-xl font-semibold tracking-tight group-hover:text-[var(--accent)] transition-colors text-[var(--ink)]">{vertical.name}</Heading>
          <p className="text-sm text-[var(--ink-secondary)] line-clamp-2">{vertical.heroDescription}</p>
        </div>
        <div className="flex items-center text-[var(--accent)] text-sm font-medium mt-4">
          View solution <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  )
}
