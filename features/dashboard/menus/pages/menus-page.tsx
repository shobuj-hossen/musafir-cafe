import { Suspense } from "react"
import { ErrorBoundary } from "react-error-boundary"
import { getCategories, getMenuItems } from "../queries"
import { SelectableCategories } from "../components/selectable-categories"

import { MenuList } from "../components/menu-list"
export default function MenusPage() {
  return (
    <div className="space-y-2">
      <ErrorBoundary fallback={<div>Error</div>}>
        <Suspense fallback={<div>Loading...</div>}>
          <Categories />
        </Suspense>
      </ErrorBoundary>

      <ErrorBoundary fallback={<div>Error</div>}>
        <Suspense fallback={<div>Loading...</div>}>
          <Menues />
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

async function Categories() {
  const categories = await getCategories()
  return <SelectableCategories categories={categories} />
}
async function Menues() {
  const items = await getMenuItems()
  return <MenuList items={items} />
}
