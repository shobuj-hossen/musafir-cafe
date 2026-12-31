import { cn } from "@/lib/utils"
import { GRID_CELLS } from "../schemas"

export function PositionPicker({
  value,
  taken,
  onChange,
}: {
  value: number | null
  taken: (number | null)[]
  onChange: (position: number) => void
}) {
  return (
    <div className="grid w-fit grid-cols-5 gap-1">
      {Array.from({ length: GRID_CELLS }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Position ${i + 1}`}
          aria-pressed={value === i}
          disabled={taken.includes(i)}
          onClick={() => onChange(i)}
          className={cn(
            "size-7 rounded-sm bg-muted disabled:opacity-30",
            value === i && "bg-primary"
          )}
        />
      ))}
    </div>
  )
}
