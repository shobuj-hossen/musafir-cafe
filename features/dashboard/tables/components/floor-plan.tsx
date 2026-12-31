import { Users } from "lucide-react"
import { cn } from "@/lib/utils"
import { GRID_COLUMNS } from "../schemas"
import type { Table } from "../types"

const shapes = {
  round: "rounded-full aspect-square",
  square: "rounded-lg aspect-square",
  rectangle: "rounded-lg aspect-[3/2]",
}

export function FloorPlan({
  tables,
  selectedId,
  onSelect,
}: {
  tables: Table[]
  selectedId?: string
  onSelect: (id: string) => void
}) {
  if (!tables.length)
    return <p className="text-muted-foreground">No tables in this area yet.</p>

  return (
    <div className="grid min-h-96 grid-cols-5 content-start items-center gap-3 rounded-xl border bg-muted/40 p-4 sm:grid-cols-5">
      {tables.map((t) => (
        <button
          key={t.id}
          type="button"
          aria-pressed={t.id === selectedId}
          onClick={() => onSelect(t.id)}
          style={
            t.position === null
              ? undefined
              : ({
                  "--col": (t.position % GRID_COLUMNS) + 1,
                  "--row": Math.floor(t.position / GRID_COLUMNS) + 1,
                } as React.CSSProperties)
          }
          className={cn(
            "flex w-full flex-col items-center justify-center border-2 bg-card p-1 text-sm",
            t.position !== null && "sm:col-start-(--col) sm:row-start-(--row)",
            shapes[t.shape],
            t.id === selectedId && "border-primary",
            !t.isActive && "border-dashed opacity-50"
          )}
        >
          <span className="max-w-full truncate font-medium">{t.name}</span>
          <span className="flex items-center gap-1 text-muted-foreground">
            <Users className="size-3" /> {t.capacity}
          </span>
        </button>
      ))}
    </div>
  )
}
