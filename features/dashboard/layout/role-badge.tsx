import { Badge } from "@/components/ui/badge"

export function RoleBadge({ role, className }: { role: string; className?: string }) {
  return (
    <Badge variant="secondary" className={className}>
      <span className="capitalize">{role}</span>
    </Badge>
  )
}
