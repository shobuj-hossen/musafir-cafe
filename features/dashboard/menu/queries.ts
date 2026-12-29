import { db } from "@/drizzle/db"
import { getAuthContext } from "@/lib/auth-helpers"

export async function getMenuData() {
  const context = await getAuthContext()

  const categories = await db.query.menuCategories.findMany({
    where: { organizationId: context.activeOrganization.id },
  })
  const items = await db.query.menuItems.findMany({
    where: { organizationId: context.activeOrganization.id },
  })
  return { categories, items }
}
