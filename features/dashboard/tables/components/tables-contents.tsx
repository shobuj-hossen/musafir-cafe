"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Area, Table } from "../types"
import { AreaForm } from "./area-form"
import { AreaTabs } from "./area-tabs"
import { FloorPlan } from "./floor-plan"
import { FormDialog } from "./form-dialog"
import { QrCard } from "./qr-card"
import { TableDetails } from "./table-details"
import { TableForm } from "./table-form"

type Modal =
  | { type: "area"; area?: Area }
  | { type: "table"; table?: Table }
  | { type: "qr"; table: Table }

export function TablesContents({ areas }: { areas: Area[] }) {
  const [areaId, setAreaId] = useState(areas[0]?.id)
  const [tableId, setTableId] = useState<string>()
  const [modal, setModal] = useState<Modal | null>(null)

  const area = areas.find((a) => a.id === areaId) ?? areas[0]
  const table = area?.tables.find((t) => t.id === tableId) ?? area?.tables[0]
  const close = () => setModal(null)

  return (
    <div className="space-y-4 p-4">
      <header className="flex items-center justify-between gap-2">
        <h1 className="text-2xl font-semibold">Table Management</h1>
        <Button disabled={!area} onClick={() => setModal({ type: "table" })}>
          <Plus /> Add table
        </Button>
      </header>

      <AreaTabs
        areas={areas}
        selectedId={area?.id}
        onSelect={setAreaId}
        onAdd={() => setModal({ type: "area" })}
        onEdit={() => setModal({ type: "area", area })}
      />

      {area ? (
        <div className="grid items-start gap-4 lg:grid-cols-[1fr_18rem]">
          <FloorPlan tables={area.tables} selectedId={table?.id} onSelect={setTableId} />
          {table && (
            <TableDetails
              key={table.id}
              table={table}
              areaName={area.name}
              onEdit={() => setModal({ type: "table", table })}
              onViewQr={() => setModal({ type: "qr", table })}
            />
          )}
        </div>
      ) : (
        <p className="text-muted-foreground">Add an area to start placing tables.</p>
      )}

      {modal?.type === "area" && (
        <FormDialog title={modal.area ? "Edit area" : "Add area"} onClose={close}>
          <AreaForm area={modal.area} nextOrder={areas.length} onDone={close} />
        </FormDialog>
      )}
      {modal?.type === "table" && area && (
        <FormDialog title={modal.table ? "Edit table" : "Add table"} onClose={close}>
          <TableForm table={modal.table} areas={areas} defaultAreaId={area.id} onDone={close} />
        </FormDialog>
      )}
      {modal?.type === "qr" && (
        <FormDialog title="Table QR code" onClose={close}>
          <QrCard table={modal.table} />
        </FormDialog>
      )}
    </div>
  )
}
