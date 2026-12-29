import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { cn } from "cn"

import { RowActions } from "./row-actions"
import type { Category, MenuItem, MenuModal } from "../types"

export function CategoryList({
  categories,
  items,
  selected,
  onSelect,
  onModal,
}: {
  categories: Category[]
  items: MenuItem[]
  selected: string
  onSelect: (id: string) => void
  onModal: (modal: MenuModal) => void
}) {
  if (!categories.length)
    return (
      <p className="p-4 text-sm text-muted-foreground">No categories found.</p>
    )

  return (
    <ul className="space-y-2">
      {categories.map((c) => (
        <li key={c.id}>
          <Card
            className={cn(
              "flex-row items-center gap-2 p-3",
              selected === c.id && "border-primary bg-primary/5"
            )}
          >
            <button
              type="button"
              className="flex-1 text-left"
              onClick={() => onSelect(selected === c.id ? "" : c.id)}
            >
              <span className="block font-medium">{c.name}</span>
              <span className="text-xs text-muted-foreground">
                {items.filter((i) => i.categoryIds.includes(c.id)).length} items
                linked
              </span>
            </button>
            <Badge variant="secondary">
              {c.isActive ? "Active" : "Hidden"}
            </Badge>
            <RowActions
              label={c.name}
              onEdit={() => onModal({ type: "category", category: c })}
              onDelete={() => onModal({ type: "delete-category", category: c })}
            />
          </Card>
        </li>
      ))}
    </ul>
  )
}
