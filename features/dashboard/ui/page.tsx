import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

type DivProps = React.ComponentProps<"div">

/* ---------- Page shell ---------- */

function Page({ className, ...props }: DivProps) {
  return (
    <div
      data-slot="page"
      className={cn("flex min-h-full flex-1 flex-col", className)}
      {...props}
    />
  )
}

/* ---------- Header: heading on the left, actions on the right ---------- */

function PageHeader({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="page-header"
      className={cn(
        "grid grid-cols-[auto_1fr] gap-4 bg-muted px-4 pt-4 pb-4 lg:bg-background lg:pt-0",
        className
      )}
      {...props}
    />
  )
}

function PageHeading({ className, ...props }: DivProps) {
  return (
    <div
      data-slot="page-heading"
      className={cn("min-w-0 space-y-1", className)}
      {...props}
    />
  )
}

function PageTitle({ className, ...props }: React.ComponentProps<"h1">) {
  return (
    <h1
      data-slot="page-title"
      className={cn(
        "text-2xl font-semibold tracking-tight sm:text-3xl",
        className
      )}
      {...props}
    />
  )
}

function PageDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="page-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

function PageActions({ className, ...props }: DivProps) {
  return (
    <div
      data-slot="page-actions"
      className={cn("flex gap-2 place-self-end", className)}
      {...props}
    />
  )
}

/* ---------- Content and grid ---------- */

function PageContent({ className, ...props }: DivProps) {
  return (
    <div
      data-slot="page-content"
      className={cn("flex flex-col gap-6 border-t bg-muted p-4", className)}
      {...props}
    />
  )
}

const pageGridVariants = cva(
  "grid grid-cols-1 divide-y overflow-hidden rounded-lg border lg:divide-x lg:divide-y-0",
  {
    variants: {
      columns: {
        equal: "lg:grid-cols-2",
        sidebar: "lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]",
      },
    },
    defaultVariants: { columns: "equal" },
  }
)

function PageGrid({
  className,
  columns,
  ...props
}: DivProps & VariantProps<typeof pageGridVariants>) {
  return (
    <div
      data-slot="page-grid"
      className={cn(pageGridVariants({ columns }), className)}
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

function PageSectionHeader({ className, ...props }: DivProps) {
  return (
    <div
      data-slot="page-section-header"
      className={cn(
        "flex min-h-14 items-center justify-between gap-4 border-b px-4 py-2",
        className
      )}
      {...props}
    />
  )
}

function PageSectionTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2
      data-slot="page-section-title"
      className={cn("text-sm font-medium", className)}
      {...props}
    />
  )
}

function PageSectionContent({ className, ...props }: DivProps) {
  return (
    <div
      data-slot="page-section-content"
      className={cn(
        "[&_td:first-child]:pl-4 [&_td:last-child]:pr-4 [&_th:first-child]:pl-4 [&_th:last-child]:pr-4",
        className
      )}
      {...props}
    />
  )
}

/* ---------- Footer: sticks to the bottom on short pages ---------- */

function PageFooter({ className, ...props }: React.ComponentProps<"footer">) {
  return (
    <footer
      data-slot="page-footer"
      className={cn(
        "mt-auto flex flex-col gap-2 border-t pt-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between",
        className
      )}
      {...props}
    />
  )
}

export {
  Page,
  PageHeader,
  PageHeading,
  PageTitle,
  PageDescription,
  PageActions,
  PageContent,
  PageGrid,
  PageSection,
  PageSectionHeader,
  PageSectionTitle,
  PageSectionContent,
  PageFooter,
}
