import { Button } from "@/components/ui/button"
import { CategoryType } from "../types"
import { AddCategoryDialog } from "./add-category-dialog"

export async function SelectableCategories({
  categories,
}: {
  categories: CategoryType[]
}) {
  return (
    <div className="space-x-3">
      {categories.map((category) => (
        <Button key={category.id}>{category.name}</Button>
      ))}
      <AddCategoryDialog />
    </div>
  )
}
