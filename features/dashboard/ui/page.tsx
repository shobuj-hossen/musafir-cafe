import { cn } from "@/lib/utils"
import * as React from "react"

type DivProps = React.ComponentProps<"div">

/* ---------- Page shell ---------- */

function Page({ className, ...props }: DivProps) {
  return (
    <div
      data-slot="page"
      className={cn("flex min-h-full flex-1 flex-col bg-muted", className)}
      {...props}
    />
  )
}

function PageHeader({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="page-title"
      className={cn(
        "flex flex-wrap items-center gap-2 bg-muted px-4 py-4 lg:bg-background lg:pt-0",
        className
      )}
      {...props}
    />
  )
}
function PageTitle({ className, ...props }: React.ComponentProps<"h1">) {
  return (
    <h1
      data-slot="page-title"
      className={cn(
        "mr-auto text-xl font-semibold tracking-tight sm:text-2xl",
        className
      )}
      {...props}
    />
  )
}

/* ---------- Content and grid ---------- */

function PageContent({ className, ...props }: DivProps) {
  return (
    <div
      data-slot="page-content"
      className={cn("flex h-full flex-col gap-6 border-t p-4", className)}
      {...props}
    />
  )
}

/* ---------- Section (works inside or outside PageGrid) ---------- */

function PageSection({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="page-section"
      className={cn("flex min-w-0 flex-col", className)}
      {...props}
    />
  )
}

export { Page, PageContent, PageSection, PageHeader, PageTitle }
