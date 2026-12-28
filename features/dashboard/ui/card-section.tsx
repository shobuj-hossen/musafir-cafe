type DivProps = React.ComponentProps<"div">
/* ---------- Section (works inside or outside PageGrid) ---------- */

import { cn } from "cn"

function CardSection({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="card-section"
      className={cn("flex min-w-0 flex-col", className)}
      {...props}
    />
  )
}

function CardSectionHeader({ className, ...props }: DivProps) {
  return (
    <div
      data-slot="card-section-header"
      className={cn(
        "flex min-h-14 items-center justify-between gap-4 border-b pb-4",
        className
      )}
      {...props}
    />
  )
}

function CardSectionTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2
      data-slot="card-section-title"
      className={cn("text-2xl font-semibold", className)}
      {...props}
    />
  )
}

function CardSectionContent({ className, ...props }: DivProps) {
  return (
    <div
      data-slot="card-section-content"
      className={cn("", className)}
      {...props}
    />
  )
}

export { CardSection, CardSectionHeader, CardSectionTitle, CardSectionContent }
