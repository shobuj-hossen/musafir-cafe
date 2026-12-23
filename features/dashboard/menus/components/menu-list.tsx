import { MenuItemType } from "../types"
import { MenuCard } from "./menu-card"
import { AddMenuForm } from "./add-menu-form"

export function MenuList({ items }: { items: MenuItemType[] }) {
  if (items.length === 0) {
    return (
      <div>
        {" "}
        No menu item yet ! <AddMenuForm />
      </div>
    )
  }
  return (
    <div className="grid grid-cols-4 gap-4">
      {items.map((item) => (
        <MenuCard key={item.id} item={item} />
      ))}
      <AddMenuForm />
    </div>
  )
}
