import { db } from "@/drizzle/db"
import { getAuthContext } from "@/lib/auth-helpers"

export async function getTablesData() {
  const context = await getAuthContext()

  return db.query.restaurantTableAreas.findMany({
    where: { organizationId: context.activeOrganization.id },
    orderBy: { sortOrder: "asc", name: "asc" },
    with: { tables: { orderBy: { position: "asc", name: "asc" } } },
  })
}
