"use server"

import { db } from "@/drizzle/db"
import { restaurantTableAreas as areas, restaurantTables as tables } from "@/drizzle/schema"
import { getAuthContext } from "@/lib/auth-helpers"
import { and, eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import * as s from "./schemas"

async function orgCtx() {
  const context = await getAuthContext()
  return { organizationId: context.activeOrganization.id }
}

function done(message: string) {
  revalidatePath("/dashboard/tables")
  return { message }
}

const ownArea = (id: string, orgId: string) =>
  and(eq(areas.id, id), eq(areas.organizationId, orgId))

const ownTable = (id: string, orgId: string) =>
  and(eq(tables.id, id), eq(tables.organizationId, orgId))

// Blocks placing a table in another restaurant's area
async function assertOwnArea(id: string, orgId: string) {
  const [found] = await db.select({ id: areas.id }).from(areas).where(ownArea(id, orgId))
  if (!found) throw new Error("Invalid area")
}

export async function addArea(value: s.AreaSchemaType) {
  const { organizationId } = await orgCtx()
  const data = s.areaSchema.parse(value)
  await db.insert(areas).values({ ...data, organizationId })
  return done("Area added")
}

export async function updateArea(id: string, value: s.AreaSchemaType) {
  const { organizationId } = await orgCtx()
  const data = s.areaSchema.parse(value)
  await db.update(areas).set(data).where(ownArea(id, organizationId))
  return done("Area updated")
}

export async function addTable(value: s.TableSchemaType) {
  const { organizationId } = await orgCtx()
  const data = s.tableSchema.parse(value)
  await assertOwnArea(data.areaId, organizationId)
  await db
    .insert(tables)
    .values({ ...data, organizationId, qrToken: crypto.randomUUID() })
  return done("Table added")
}

export async function updateTable(id: string, value: s.TableSchemaType) {
  const { organizationId } = await orgCtx()
  const data = s.tableSchema.parse(value)
  await assertOwnArea(data.areaId, organizationId)
  await db.update(tables).set(data).where(ownTable(id, organizationId))
  return done("Table updated")
}

export async function setTableActive(id: string, isActive: boolean) {
  const { organizationId } = await orgCtx()
  await db.update(tables).set({ isActive }).where(ownTable(id, organizationId))
  return done(isActive ? "Table enabled" : "Table disabled")
}
