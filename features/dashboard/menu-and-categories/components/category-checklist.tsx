import { Checkbox } from "@/components/ui/checkbox"
import { Category } from "../types"

export function CategoryChecklist({
  categories,
  value,
  onChange,
}: {
  categories: Category[]
  value: string[]
  onChange: (ids: string[]) => void
}) {
  if (!categories.length)
    return (
      <p className="text-sm text-muted-foreground">Create a category first.</p>
    )

  return (
    <div className="max-h-48 space-y-1 overflow-y-auto">
      {categories.map((c) => (
        <label key={c.id} className="flex items-center gap-2 py-1 text-sm">
          <Checkbox
            checked={value.includes(c.id)}
            onCheckedChange={(on) =>
              onChange(
                on ? [...value, c.id] : value.filter((id) => id !== c.id)
              )
            }
          />
          {c.name}
        </label>
      ))}
    </div>
  )
}
