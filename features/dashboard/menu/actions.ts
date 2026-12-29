"use server"

import { db } from "@/drizzle/db"
import {
  menuCategorySchema,
  MenuCategorySchemaType,
  menuItemSchema,
  MenuItemSchemaType,
} from "./schemas"
import { menuCategories } from "@/drizzle/schema"
import { getAuthContext } from "@/lib/auth-helpers"
import { menuItems } from "@/drizzle/schemas/menus"

export async function addCategory(value: MenuCategorySchemaType) {
  const context = await getAuthContext()

  const { success, data } = menuCategorySchema.safeParse(value)
  if (!success) {
    throw new Error("Invalid Data")
  }

  await db
    .insert(menuCategories)
    .values({ ...data, organizationId: context.activeOrganization.id })

  return { message: "New Category Added" }
}
export async function addMenuItem(value: MenuItemSchemaType) {
  const context = await getAuthContext()

  const { success, data } = menuItemSchema.safeParse(value)
  if (!success) {
    throw new Error("Invalid Data")
  }

  await db
    .insert(menuItems)
    .values({ ...data, organizationId: context.activeOrganization.id })

  return { message: "New Item Added" }
}
