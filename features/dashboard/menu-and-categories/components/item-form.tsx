"use client"

import { useAppForm } from "@/components/form/use-app-form"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { addMenuItem, updateMenuItem } from "../actions"
import { menuItemSchema, type MenuItemSchemaType } from "../schemas"
import type { Category, MenuItem } from "../types"
import { CategoryChecklist } from "./category-checklist"
import { runAction, SubmitButton } from "./form-modal"
import { ImageDropzone } from "./image-dropzone"

export function ItemForm({
  item,
  categories,
  onDone,
}: {
  item?: MenuItem
  categories: Category[]
  onDone: () => void
}) {
  const defaultValues: MenuItemSchemaType = {
    name: item?.name ?? "",
    description: item?.description ?? "",
    price: item?.price ?? 0,
    image: item?.image ?? "",
    isAvailable: item?.isAvailable ?? true,
    categoryIds: item?.categoryIds ?? [],
  }
  const form = useAppForm({
    defaultValues,
    validators: { onSubmit: menuItemSchema },
    onSubmit: ({ value }) =>
      runAction(
        () => (item ? updateMenuItem(item.id, value) : addMenuItem(value)),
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
        <ImageDropzone />
        <form.AppField
          name="name"
          children={(f) => (
            <f.TextField label="Name" placeholder="Truffle Mushroom Risotto" />
          )}
        />
        <form.AppField
          name="description"
          children={(f) => (
            <f.TextField label="Description" placeholder="Optional" />
          )}
        />
        <form.AppField
          name="price"
          children={(f) => (
            <Field>
              <FieldLabel htmlFor="price">Price ($)</FieldLabel>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                inputMode="decimal"
                placeholder="0.00"
                defaultValue={item ? item.price / 100 : ""}
                onChange={(e) =>
                  f.handleChange(Math.round(e.target.valueAsNumber * 100))
                }
              />
              <FieldError errors={f.state.meta.errors} />
            </Field>
          )}
        />
        <form.AppField
          name="categoryIds"
          children={(f) => (
            <Field>
              <FieldLabel>Categories</FieldLabel>
              <CategoryChecklist
                categories={categories}
                value={f.state.value}
                onChange={f.handleChange}
              />
              <FieldError errors={f.state.meta.errors} />
            </Field>
          )}
        />
        <form.AppField
          name="isAvailable"
          children={(f) => (
            <Field orientation="horizontal">
              <Switch
                id="isAvailable"
                checked={f.state.value}
                onCheckedChange={f.handleChange}
              />
              <FieldLabel htmlFor="isAvailable">Available</FieldLabel>
            </Field>
          )}
        />
        <form.Subscribe selector={(s) => s.isSubmitting}>
          {(pending) => (
            <SubmitButton pending={pending}>Save item</SubmitButton>
          )}
        </form.Subscribe>
      </FieldGroup>
    </form>
  )
}
