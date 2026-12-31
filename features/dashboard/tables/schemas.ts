import { z } from "zod"

export const GRID_COLUMNS = 5
export const GRID_CELLS = 30
export const SHAPES = ["round", "square", "rectangle"] as const

export const areaSchema = z.object({
  name: z.string().trim().min(1, "Area name is required").max(100),
  description: z.string().trim(),
  sortOrder: z.number().int().min(0),
  isActive: z.boolean(),
})

export const tableSchema = z.object({
  areaId: z.string().min(1, "Choose an area"),
  name: z.string().trim().min(1, "Table name is required").max(50),
  capacity: z.number().int().min(1, "At least 1 seat").max(50),
  shape: z.enum(SHAPES),
  position: z
    .number()
    .int()
    .min(0)
    .max(GRID_CELLS - 1)

    .refine((v) => v !== null, "Pick a position")
    .nullable(),
  isActive: z.boolean(),
})

export type AreaSchemaType = z.infer<typeof areaSchema>
export type TableSchemaType = z.infer<typeof tableSchema>
