import type { restaurantTableAreas, restaurantTables } from "@/drizzle/schema"

export type Table = typeof restaurantTables.$inferSelect
export type Area = typeof restaurantTableAreas.$inferSelect & { tables: Table[] }
