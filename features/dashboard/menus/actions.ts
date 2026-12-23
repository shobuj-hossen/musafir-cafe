"use server"

import { db } from "@/drizzle/db"
import { menuCategories, menuItems } from "@/drizzle/schema"
import { getUserData } from "@/lib/helpers"

export async function createMenu() {
  const data = await getUserData()

  const res = await db
    .insert(menuItems)
    .values({ organizationId: data.org.id, name: "New item 3", price: 500 })
  return {
    message: "New created successfully",
  }
}
export async function createCategory() {
  const data = await getUserData()

  const res = await db
    .insert(menuCategories)
    .values({ organizationId: data.org.id, name: "Burgers" })
  return {
    message: "New created successfully",
  }
}
