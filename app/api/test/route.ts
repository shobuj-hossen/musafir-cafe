import { db } from "@/drizzle/db"
import { menuCategoriesTomenuItems as links, menuItems } from "@/drizzle/schema"
import { getAuthContext } from "@/lib/auth-helpers"
import { eq } from "drizzle-orm"
import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest) {
  const context = await getAuthContext()
  const organizationId = context.activeOrganization.id
  const [categories, items, itemLinks] = await Promise.all([
    db.query.menuCategories.findMany({ where: { organizationId } }),
    db.query.menuItems.findMany({ where: { organizationId } }),
    db
      .select({ itemId: links.menuItemId, categoryId: links.menuCategoryId })
      .from(links),
    //   .innerJoin(menuItems, eq(links.menuItemId, menuItems.id))
    //   .where(eq(menuItems.organizationId, organizationId)),
  ])
  return NextResponse.json({ itemLinks })
}

// export async function getMenuData() {
//   const context = await getAuthContext()
//   const organizationId = context.activeOrganization.id

//   const [categories, items, itemLinks] = await Promise.all([
//     db.query.menuCategories.findMany({ where: { organizationId } }),
//     db.query.menuItems.findMany({ where: { organizationId } }),
//     db
//       .select({ itemId: links.menuItemId, categoryId: links.menuCategoryId })
//       .from(links)
//       .innerJoin(menuItems, eq(links.menuItemId, menuItems.id))
//       .where(eq(menuItems.organizationId, organizationId)),
//   ])

//   return {
//     categories,
//     items: items.map((item) => ({
//       ...item,
//       categoryIds: itemLinks.filter((l) => l.itemId === item.id).map((l) => l.categoryId),
//     })),
//   }
// }
