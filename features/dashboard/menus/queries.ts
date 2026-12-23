import { db } from "@/drizzle/db"
import { getUserData } from "@/lib/helpers"

export async function getCategories() {
  const data = await getUserData()

  const categories = await db.query.menuCategories.findMany({
    where: { organizationId: data.org.id },
  })
  return categories
}
export async function getMenuItems() {
  const data = await getUserData()

  const menuItems = await db.query.menuItems.findMany({
    where: { organizationId: data.org.id },
  })
  return menuItems
}
