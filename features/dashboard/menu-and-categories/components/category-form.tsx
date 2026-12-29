"use client"

import { useAppForm } from "@/components/form/use-app-form"
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"
import { addCategory, updateCategory } from "../actions"

import { runAction, SubmitButton } from "./form-modal"
import { Category } from "../types"
import { menuCategorySchema, MenuCategorySchemaType } from "../schemas"

export function CategoryForm({
  category,
  onDone,
}: {
  category?: Category
  onDone: () => void
}) {
  const defaultValues: MenuCategorySchemaType = {
    name: category?.name ?? "",
    description: category?.description ?? "",
    isActive: category?.isActive ?? true,
  }
  const form = useAppForm({
    defaultValues,
    validators: { onSubmit: menuCategorySchema },
    onSubmit: ({ value }) =>
      runAction(
        () =>
          category ? updateCategory(category.id, value) : addCategory(value),
        onDone
      ),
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
          children={(f) => (
            <f.TextField label="Name" placeholder="Main Courses" />
          )}
        />
        <form.AppField
          name="description"
          children={(f) => (
            <f.TextField label="Description" placeholder="Optional" />
          )}
        />
        <form.AppField
          name="isActive"
          children={(f) => (
            <Field orientation="horizontal">
              <Switch
                id="isActive"
                checked={f.state.value}
                onCheckedChange={f.handleChange}
              />
              <FieldLabel htmlFor="isActive">Active</FieldLabel>
            </Field>
          )}
        />
        <form.Subscribe selector={(s) => s.isSubmitting}>
          {(pending) => (
            <SubmitButton pending={pending}>Save category</SubmitButton>
          )}
        </form.Subscribe>
      </FieldGroup>
    </form>
  )
}
