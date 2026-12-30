import { z } from "zod"

const optionalText = z
  .string()
  .trim()
  .transform((v) => (v === "" ? undefined : v))
  .optional()

export const menuCategorySchema = z.object({
  name: z.string().trim().min(1, "Category name is required").max(100),
  description: optionalText,
  isActive: z.boolean(),
})

export const categoryIdsSchema = z
  .array(z.uuid())
  .min(1, "Select at least one category")

export const menuItemSchema = z.object({
  categoryIds: categoryIdsSchema,
  name: z.string().trim().min(1, "Item name is required").max(150),
  description: optionalText,
  // stored in the smallest currency unit (cents)
  price: z
    .number({ error: "Price is required" })
    .int()
    .positive("Price must be greater than zero"),
  image: z
    .instanceof(File, {
      message: "Banner is required",
    })
    .nullable(),
  isAvailable: z.boolean(),
})

export type MenuCategorySchemaType = z.infer<typeof menuCategorySchema>
export type MenuItemSchemaType = z.infer<typeof menuItemSchema>
