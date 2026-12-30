"use server"

import { and, eq, inArray } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import { db, txDB } from "@/drizzle/db"
import {
  menuCategories,
  menuCategoriesTomenuItems as links,
  menuItems,
} from "@/drizzle/schema"
import { getAuthContext } from "@/lib/auth-helpers"
import * as s from "./schemas"
import { uploadToCloudinary } from "@/lib/cloudinary/upload"

async function orgId() {
  const context = await getAuthContext()
  return context.activeOrganization.id
}

function done(message: string) {
  revalidatePath("/dashboard/menu")
  return { message }
}

const ownCategory = (id: string, org: string) =>
  and(
    eq(menuCategories.id, z.uuid().parse(id)),
    eq(menuCategories.organizationId, org)
  )

const ownItem = (id: string, org: string) =>
  and(eq(menuItems.id, z.uuid().parse(id)), eq(menuItems.organizationId, org))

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
  const organizationId = await orgId()
  const data = s.menuCategorySchema.parse(value)
  await db.insert(menuCategories).values({ ...data, organizationId })
  return done("Category added")
}

export async function updateCategory(
  id: string,
  value: s.MenuCategorySchemaType
) {
  const org = await orgId()
  const data = s.menuCategorySchema.parse(value)
  await db
    .update(menuCategories)
    .set({ ...data, description: data.description ?? null })
    .where(ownCategory(id, org))
  return done("Category updated")
}

export async function deleteCategory(id: string) {
  const org = await orgId()
  await db.delete(menuCategories).where(ownCategory(id, org))
  return done("Category deleted")
}

export async function addMenuItem(value: s.MenuItemSchemaType) {
  const organizationId = await orgId()
  const { categoryIds, ...data } = s.menuItemSchema.parse(value)
  await assertOwnCategories(categoryIds, organizationId)

  const image = data.image
    ? await uploadToCloudinary(data.image, { folder: "course_banner" })
    : null

  await txDB.transaction(async (tx) => {
    const [item] = await tx
      .insert(menuItems)
      .values({ ...data, image, organizationId })
      .returning({ id: menuItems.id })
    await tx.insert(links).values(toLinks(item.id, categoryIds))
  })
  return done("Item added")
}

export async function updateMenuItem(id: string, value: s.MenuItemSchemaType) {
  const org = await orgId()
  const { categoryIds, ...data } = s.menuItemSchema.parse(value)
  await assertOwnCategories(categoryIds, org)

  await txDB.transaction(async (tx) => {
    const [item] = await tx
      .update(menuItems)
      .set({ ...data, image: null, description: data.description ?? null })
      .where(ownItem(id, org))
      .returning({ id: menuItems.id })
    if (!item) throw new Error("Item not found")
    await tx.delete(links).where(eq(links.menuItemId, item.id))
    await tx.insert(links).values(toLinks(item.id, categoryIds))
  })

  return done("Item updated")
}

export async function deleteMenuItem(id: string) {
  const org = await orgId()
  await db.delete(menuItems).where(ownItem(id, org))
  return done("Item deleted")
}
