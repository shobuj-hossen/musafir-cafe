"use client"

import { useAppForm } from "@/components/form/use-app-form"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup } from "@/components/ui/field"
import { categorySchema, CategorySchemaType } from "../schemas"
import { useState } from "react"
import { Plus } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { createCategory } from "../actions"
import { useRouter } from "next/navigation"

export function AddCategoryDialog() {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button>
            <Plus className="mr-2 size-4" />
            Add Category
          </Button>
        }
      ></DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create Category</DialogTitle>
          <DialogDescription>
            Add a new category to organize your restaurant menu items.
          </DialogDescription>
        </DialogHeader>

        <CategoryForm onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  )
}

interface CategoryFormProps {
  onSuccess?: () => void
}

export function CategoryForm({ onSuccess }: CategoryFormProps) {
  const router = useRouter()
  const defaultValues: CategorySchemaType = {
    name: "",
    description: "",
  }

  const form = useAppForm({
    defaultValues,
    validators: {
      onSubmit: categorySchema,
      onChange: categorySchema,
    },
    onSubmit: async ({ value: inputs }) => {
      await createCategory()
      router.refresh()
      onSuccess?.()
    },
  })

  return (
    <form
      id="category-form"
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
              label="Category Name"
              placeholder="e.g. Main Course"
            />
          )}
        />

        <form.AppField
          name="description"
          children={(field) => (
            <field.TextareaField
              label="Description"
              placeholder="Enter category description (optional)"
            />
          )}
        />
      </FieldGroup>

      <form.AppForm>
        <form.Subscribe selector={(state) => state.isSubmitting}>
          {(isPending) => (
            <Field className="mt-6">
              <Button
                type="submit"
                form="category-form"
                className="w-full"
                disabled={isPending}
              >
                {isPending ? "Creating..." : "Create Category"}
              </Button>
            </Field>
          )}
        </form.Subscribe>
      </form.AppForm>
    </form>
  )
}
