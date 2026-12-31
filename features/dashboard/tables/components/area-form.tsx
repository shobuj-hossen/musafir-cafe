"use client"

import { useTransition } from "react"
import { useAppForm } from "@/components/form/use-app-form"
import { FieldGroup } from "@/components/ui/field"
import { runAction, SubmitButton } from "../../ui/form-modal"
import { addArea, updateArea } from "../actions"
import { areaSchema, AreaSchemaType } from "../schemas"
import type { Area } from "../types"

export function AreaForm({
  area,
  nextOrder,
  onDone,
}: {
  area?: Area
  nextOrder: number
  onDone: () => void
}) {
  const [pending, startTransition] = useTransition()
  const defaultValues: AreaSchemaType = {
    name: area?.name ?? "",
    description: area?.description ?? "",
    sortOrder: area?.sortOrder ?? nextOrder,
    isActive: area?.isActive ?? true,
  }
  const form = useAppForm({
    defaultValues,
    validators: { onSubmit: areaSchema },
    onSubmit: ({ value }) =>
      startTransition(async () => {
        await runAction(
          () => (area ? updateArea(area.id, value) : addArea(value)),
          onDone
        )
      }),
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
            <f.TextField label="Area name" placeholder="Second Floor" />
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
          children={(f) => <f.SwitchField label="Active area" />}
        />
        <SubmitButton pending={pending}>Save area</SubmitButton>
      </FieldGroup>
    </form>
  )
}
