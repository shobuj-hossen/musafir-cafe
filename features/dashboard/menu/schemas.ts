import { z } from "zod"

export const menuCategorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Category name is required")
    .max(100, "Category name must be 100 characters or fewer"),
  description: z
    .string()
    .trim()
    .transform((val) => (val === "" ? undefined : val))
    .optional(),
  isActive: z.boolean(),
})

export type MenuCategorySchemaType = z.infer<typeof menuCategorySchema>

export const menuItemSchema = z.object({
  categoryId: z.uuid("Please select a valid category"),

  name: z
    .string()
    .trim()
    .min(1, "Item name is required")
    .max(150, "Item name must be 150 characters or fewer"),

  description: z
    .string()
    .trim()
    .transform((val) => (val === "" ? undefined : val))
    .optional(),

  price: z
    .number({
      error: "Price is required",
    })
    .int("Price must be a whole number")
    .positive("Price must be greater than zero"),

  image: z
    .string()
    .trim()
    .transform((val) => (val === "" ? undefined : val))
    .optional(),

  isAvailable: z.boolean(),
})

export type MenuItemSchemaType = z.infer<typeof menuItemSchema>
