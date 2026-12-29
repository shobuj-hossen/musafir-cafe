"use client"

import { ReactElement, useState } from "react"
import { Plus, Save } from "lucide-react"
import { useAppForm } from "@/components/form/use-app-form"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { toast } from "@/components/ui/toast"
import { addCategory } from "../actions"
import { menuCategorySchema, type MenuCategorySchemaType } from "../schemas"
import { ResponsiveModal } from "../../ui/responsive-modal"
import { useRouter } from "next/navigation"

const defaultValues: MenuCategorySchemaType = {
  name: "",
  isActive: true,
  description: "",
}

export function AddCategoryModal({ children }: { children: ReactElement }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <ResponsiveModal
        open={open}
        onOpenChange={setOpen}
        trigger={children}
        title="Add category"
        description="Create a new menu category."
      >
        <AddCategoryForm onSuccess={() => setOpen(false)} />
      </ResponsiveModal>
    </>
  )
}

function AddCategoryForm({ onSuccess }: { onSuccess: () => void }) {
  const router = useRouter()
  const form = useAppForm({
    defaultValues,
    validators: { onChange: menuCategorySchema },
    onSubmit: async ({ value }) => {
      const res = await addCategory(value)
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
              label="Category name"
              placeholder="e.g. Desserts"
            />
          )}
        />

        <form.AppField
          name="description"
          children={(field) => (
            <field.TextareaField
              label="Description"
              placeholder="What belongs in this category?"
            />
          )}
        />

        <form.Subscribe
          selector={(state) => state.isSubmitting}
          children={(isSubmitting) => (
            <Button type="submit" disabled={isSubmitting}>
              <Save /> {isSubmitting ? "Saving..." : "Save category"}
            </Button>
          )}
        />
      </FieldGroup>
    </form>
  )
}
