import type { getMenuData } from "./queries"

export type MenuDataType = Awaited<ReturnType<typeof getMenuData>>
export type Category = MenuDataType["categories"][number]
export type MenuItem = MenuDataType["items"][number]

export type MenuModal =
  | { type: "category"; category?: Category }
  | { type: "item"; item?: MenuItem }
  | { type: "links"; item: MenuItem }
  | { type: "delete-category"; category: Category }
  | { type: "delete-item"; item: MenuItem }
