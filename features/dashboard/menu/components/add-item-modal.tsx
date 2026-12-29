"use client"

import { ReactElement, useState } from "react"
import { Save } from "lucide-react"
import { useRouter } from "next/navigation"

import { useAppForm } from "@/components/form/use-app-form"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"

import { menuItemSchema, type MenuItemSchemaType } from "../schemas"
import { ResponsiveModal } from "../../ui/responsive-modal"
import { addMenuItem } from "../actions"
import { toast } from "@/components/ui/toast"

const defaultValues: MenuItemSchemaType = {
  categoryId: "eaf5f7eb-0f6b-4278-b855-7eba1dedcfec",
  name: "",
  description: "",
  price: 10,
  image: "",
  isAvailable: true,
}

export function AddMenuItemModal({
  children,
  categories,
}: {
  children: ReactElement
  categories: {
    id: string
    name: string
  }[]
}) {
  const [open, setOpen] = useState(false)

  return (
    <ResponsiveModal
      open={open}
      onOpenChange={setOpen}
      trigger={children}
      title="Add menu item"
      description="Create a new item for your restaurant menu."
    >
      <AddMenuItemForm
        categories={categories}
        onSuccess={() => setOpen(false)}
      />
    </ResponsiveModal>
  )
}

function AddMenuItemForm({
  categories,
  onSuccess,
}: {
  categories: {
    id: string
    name: string
  }[]
  onSuccess: () => void
}) {
  const router = useRouter()

  const form = useAppForm({
    defaultValues,
    validators: { onChange: menuItemSchema },
    onSubmit: async ({ value }) => {
      const res = await addMenuItem(value)
      toast.add({ title: res.message })

      router.refresh()
      onSuccess()
    },
  })

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        form.handleSubmit()
      }}
    >
      <FieldGroup>
        <form.AppField
          name="name"
          children={(field) => (
            <field.TextField
              label="Item name"
              placeholder="e.g. Chicken Burger"
            />
          )}
        />

        {/* <form.AppField
          name="categoryId"
          children={(field) => (
            <field.SelectField
              label="Category"
              placeholder="Select a category"
              items={categories.map((category) => ({
                label: category.name,
                value: category.id,
              }))}
            />
          )}
        /> */}

        <form.AppField
          name="description"
          children={(field) => (
            <field.TextareaField
              label="Description"
              placeholder="Describe this menu item..."
            />
          )}
        />

        {/* <form.AppField
          name="price"
          children={(field) => (
            <field.NumberField
              label="Price"
              placeholder="e.g. 250"
            />
          )}
        /> */}

        <form.AppField
          name="image"
          children={(field) => (
            <field.TextField
              label="Image URL"
              placeholder="https://example.com/image.jpg"
            />
          )}
        />

        <form.Subscribe
          selector={(state) => state.isSubmitting}
          children={(isSubmitting) => (
            <Button type="submit" disabled={isSubmitting}>
              <Save />
              {isSubmitting ? "Saving..." : "Save menu item"}
            </Button>
          )}
        />
      </FieldGroup>
    </form>
  )
}
