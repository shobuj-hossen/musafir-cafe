import { getCategories, getMenuItems } from "./queries"

export type CategoryType = Awaited<ReturnType<typeof getCategories>>[number]
export type MenuItemType = Awaited<ReturnType<typeof getMenuItems>>[number]
