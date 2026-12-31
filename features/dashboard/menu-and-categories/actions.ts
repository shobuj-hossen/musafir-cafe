"use server"

import { db, txDB } from "@/drizzle/db"
import {
  menuCategoriesTomenuItems as links,
  menuCategories,
  menuItems,
} from "@/drizzle/schema"
import { getAuthContext } from "@/lib/auth-helpers"
import { and, eq, inArray } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import * as s from "./schemas"

async function orgCtx() {
  const context = await getAuthContext()
  return { organizationId: context.activeOrganization.id }
}

function done(message: string) {
  revalidatePath("/dashboard/menu")
  return { message }
}

const ownCategory = (id: string, orgId: string) =>
  and(eq(menuCategories.id, id), eq(menuCategories.organizationId, orgId))

const ownItem = (id: string, orgId: string) =>
  and(eq(menuItems.id, id), eq(menuItems.organizationId, orgId))

// Blocks linking to another restaurant's categories
async function assertOwnCategories(ids: string[], org: string) {
  const found = await db
    .select({ id: menuCategories.id })
    .from(menuCategories)
    .where(
      and(
        inArray(menuCategories.id, ids),
        eq(menuCategories.organizationId, org)
      )
    )
  if (found.length !== new Set(ids).size) throw new Error("Invalid category")
}

const toLinks = (menuItemId: string, ids: string[]) =>
  [...new Set(ids)].map((menuCategoryId) => ({ menuItemId, menuCategoryId }))

export async function addCategory(value: s.MenuCategorySchemaType) {
  const { organizationId } = await orgCtx()
  const data = s.menuCategorySchema.parse(value)
  await db.insert(menuCategories).values({ ...data, organizationId })
  return done("Category added")
}

export async function updateCategory(
  id: string,
  value: s.MenuCategorySchemaType
) {
  const { organizationId } = await orgCtx()
  const data = s.menuCategorySchema.parse(value)
  await db
    .update(menuCategories)
    .set({ ...data, description: data.description ?? null })
    .where(ownCategory(id, organizationId))
  return done("Category updated")
}

export async function deleteCategory(id: string) {
  const { organizationId } = await orgCtx()
  await db.delete(menuCategories).where(ownCategory(id, organizationId))
  return done("Category deleted")
}

export async function addMenuItem(value: s.MenuItemSchemaType) {
  const { organizationId } = await orgCtx()
  const { categoryIds, ...data } = s.menuItemSchema.parse(value)
  await assertOwnCategories(categoryIds, organizationId)

  await txDB.transaction(async (tx) => {
    const [item] = await tx
      .insert(menuItems)
      .values({ ...data, image: null, organizationId })
      .returning({ id: menuItems.id })
    await tx.insert(links).values(toLinks(item.id, categoryIds))
  })
  return done("Item added")
}

export async function updateMenuItem(id: string, value: s.MenuItemSchemaType) {
  const { organizationId } = await orgCtx()
  const { categoryIds, ...data } = s.menuItemSchema.parse(value)
  await assertOwnCategories(categoryIds, organizationId)

  await txDB.transaction(async (tx) => {
    const [item] = await tx
      .update(menuItems)
      .set({ ...data, image: null, description: data.description ?? null })
      .where(ownItem(id, organizationId))
      .returning({ id: menuItems.id })
    if (!item) throw new Error("Item not found")
    await tx.delete(links).where(eq(links.menuItemId, item.id))
    await tx.insert(links).values(toLinks(item.id, categoryIds))
  })

  return done("Item updated")
}

export async function deleteMenuItem(id: string) {
  const { organizationId } = await orgCtx()
  await db.delete(menuItems).where(ownItem(id, organizationId))
  return done("Item deleted")
}
