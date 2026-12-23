import { Skeleton } from "@/components/ui/skeleton"
import { Suspense } from "react"
import AddMenuForm from "../components/add-menu-form"
import { getCategories } from "../queries"

export default function AddMenuPage() {
  return (
    <Suspense fallback={<AddMenuSkeleton />}>
      <div className="mx-auto w-full max-w-3xl space-y-8">
        <AddMenu />
      </div>
    </Suspense>
  )
}
async function AddMenu() {
  const categories = await getCategories()
  return <AddMenuForm categories={categories} />
}

function AddMenuSkeleton() {
  return (
    <div>
      <Skeleton className="mx-auto w-full max-w-3xl space-y-8" />
    </div>
  )
}
