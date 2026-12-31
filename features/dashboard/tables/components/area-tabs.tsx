import { Pencil, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Area } from "../types"

export function AreaTabs({
  areas,
  selectedId,
  onSelect,
  onAdd,
  onEdit,
}: {
  areas: Area[]
  selectedId?: string
  onSelect: (id: string) => void
  onAdd: () => void
  onEdit: () => void
}) {
  return (
    <nav aria-label="Areas" className="flex gap-2 overflow-x-auto">
      {areas.map((area) => (
        <Button
          key={area.id}
          variant={area.id === selectedId ? "default" : "outline"}
          aria-pressed={area.id === selectedId}
          className={area.isActive ? "" : "opacity-60"}
          onClick={() => onSelect(area.id)}
        >
          {area.name}
        </Button>
      ))}
      <Button variant="ghost" onClick={onAdd}>
        <Plus /> Add area
      </Button>
      {selectedId && (
        <Button
          variant="ghost"
          size="icon"
          aria-label="Edit area"
          onClick={onEdit}
        >
          <Pencil />
        </Button>
      )}
    </nav>
  )
}
