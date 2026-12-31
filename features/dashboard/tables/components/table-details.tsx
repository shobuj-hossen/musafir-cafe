"use client"

import { useTransition } from "react"
import { Ban, Check, Pencil, QrCode } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { runAction } from "../../ui/form-modal"
import { setTableActive } from "../actions"
import type { Table } from "../types"

export function TableDetails({
  table,
  areaName,
  onEdit,
  onViewQr,
}: {
  table: Table
  areaName: string
  onEdit: () => void
  onViewQr: () => void
}) {
  const [pending, startTransition] = useTransition()

  const toggle = () =>
    startTransition(async () => {
      await runAction(
        () => setTableActive(table.id, !table.isActive),
        () => {}
      )
    })

  return (
    <aside className="space-y-3 rounded-xl border bg-card p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">{table.name}</h2>
        <Badge variant="secondary">
          {table.isActive ? "Active" : "Disabled"}
        </Badge>
      </div>
      <p className="text-sm text-muted-foreground">
        {areaName}, seats {table.capacity}
      </p>
      <Button className="w-full" onClick={onEdit}>
        <Pencil /> Edit table
      </Button>
      <Button className="w-full" variant="outline" onClick={onViewQr}>
        <QrCode /> View QR
      </Button>
      <Button
        className="w-full"
        variant={table.isActive ? "destructive" : "secondary"}
        disabled={pending}
        onClick={toggle}
      >
        {table.isActive ? <Ban /> : <Check />}
        {table.isActive ? "Disable" : "Enable"}
      </Button>
    </aside>
  )
}
