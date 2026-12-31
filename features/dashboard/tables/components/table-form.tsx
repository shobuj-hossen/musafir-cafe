"use client"

import { useTransition } from "react"
import { useAppForm } from "@/components/form/use-app-form"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { runAction, SubmitButton } from "../../ui/form-modal"
import { addTable, updateTable } from "../actions"
import { SHAPES, tableSchema, TableSchemaType } from "../schemas"
import type { Area, Table } from "../types"
import { PositionPicker } from "./position-picker"

export function TableForm({
  table,
  areas,
  defaultAreaId,
  onDone,
}: {
  table?: Table
  areas: Area[]
  defaultAreaId: string
  onDone: () => void
}) {
  const [pending, startTransition] = useTransition()
  const defaultValues: TableSchemaType = {
    areaId: table?.areaId ?? defaultAreaId,
    name: table?.name ?? "",
    capacity: table?.capacity ?? 4,
    shape: table?.shape ?? "square",
    position: table?.position ?? null,
    isActive: table?.isActive ?? true,
  }
  const form = useAppForm({
    defaultValues,
    validators: { onSubmit: tableSchema },
    onSubmit: ({ value }) =>
      startTransition(async () => {
        await runAction(
          () => (table ? updateTable(table.id, value) : addTable(value)),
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
            <f.TextField label="Table name" placeholder="Table 12" />
          )}
        />
        <form.AppField
          name="areaId"
          children={(f) => (
            <Field>
              <FieldLabel htmlFor="areaId">Area</FieldLabel>
              <select
                id="areaId"
                className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                value={f.state.value}
                onChange={(e) => {
                  f.handleChange(e.target.value)
                  form.setFieldValue("position", null)
                }}
              >
                {areas.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </select>
              <FieldError errors={f.state.meta.errors} />
            </Field>
          )}
        />
        <form.AppField
          name="capacity"
          children={(f) => (
            <Field>
              <FieldLabel htmlFor="capacity">Seating capacity</FieldLabel>
              <Input
                id="capacity"
                type="number"
                min={1}
                max={50}
                value={f.state.value || ""}
                onChange={(e) => f.handleChange(Number(e.target.value))}
              />
              <FieldError errors={f.state.meta.errors} />
            </Field>
          )}
        />
        <form.AppField
          name="shape"
          children={(f) => (
            <Field>
              <FieldLabel>Table shape</FieldLabel>
              <div className="grid grid-cols-3 gap-2">
                {SHAPES.map((shape) => (
                  <Button
                    key={shape}
                    type="button"
                    className="capitalize"
                    variant={f.state.value === shape ? "default" : "outline"}
                    aria-pressed={f.state.value === shape}
                    onClick={() => f.handleChange(shape)}
                  >
                    {shape}
                  </Button>
                ))}
              </div>
            </Field>
          )}
        />
        <form.Subscribe selector={(s) => s.values.areaId}>
          {(areaId) => (
            <form.AppField
              name="position"
              children={(f) => (
                <Field>
                  <FieldLabel>Position</FieldLabel>
                  <PositionPicker
                    value={f.state.value}
                    taken={
                      areas
                        .find((a) => a.id === areaId)
                        ?.tables.filter((t) => t.id !== table?.id)
                        .map((t) => t.position) ?? []
                    }
                    onChange={f.handleChange}
                  />
                  <FieldError errors={f.state.meta.errors} />
                </Field>
              )}
            />
          )}
        </form.Subscribe>
        <form.AppField
          name="isActive"
          children={(f) => <f.SwitchField label="Active" />}
        />
        <SubmitButton pending={pending}>Save table</SubmitButton>
      </FieldGroup>
    </form>
  )
}
