"use client"

import { createColumnHelper } from "@tanstack/react-table"
import { ArrowUpDown, Plus, UtensilsCrossed } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

import { DataTable } from "@/components/table/data-table"
import { DataTableFeatures } from "@/components/table/data-table-features"
import Image from "next/image"
import type { Category, MenuItem, MenuModal } from "../types"
import { RowActions } from "./row-actions"

// --------------------------------------------------
// Table configuration
// --------------------------------------------------

const column = createColumnHelper<DataTableFeatures, MenuItem>()

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "BDT",
  maximumFractionDigits: 0,
})

// --------------------------------------------------
// Shared components
// --------------------------------------------------

function Photo({ item }: { item: MenuItem }) {
  return item.image ? (
    <Image
      height={56}
      width={56}
      src={item.image}
      alt="photo"
      className="size-14 shrink-0 rounded-lg object-cover"
    />
  ) : (
    <div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-muted">
      <UtensilsCrossed className="size-5 text-muted-foreground" />
    </div>
  )
}

// --------------------------------------------------
// Main component
// --------------------------------------------------

export function ItemTable({
  items,
  categories,
  onModal,
}: {
  items: MenuItem[]
  categories: Category[]
  onModal: (modal: MenuModal) => void
}) {
  const badges = (item: MenuItem) => (
    <div className="flex flex-wrap gap-1">
      {categories
        .filter((category) => item.categoryIds.includes(category.id))
        .map((category) => (
          <Badge key={category.id} variant="secondary">
            {category.name}
          </Badge>
        ))}
    </div>
  )

  const status = (item: MenuItem) => (
    <Badge variant={item.isAvailable ? "secondary" : "outline"}>
      {item.isAvailable ? "Active" : "Unavailable"}
    </Badge>
  )

  const actions = (item: MenuItem) => (
    <div className="flex items-center justify-end gap-1">
      <Button
        variant="outline"
        size="sm"
        onClick={() => onModal({ type: "links", item })}
      >
        <Plus />
        Link categories
      </Button>

      <RowActions
        label={item.name}
        onEdit={() => onModal({ type: "item", item })}
        onDelete={() => onModal({ type: "delete-item", item })}
      />
    </div>
  )

  // ------------------------------------------------
  // Column definitions
  // ------------------------------------------------

  const columns = column.columns([
    column.accessor("name", {
      header: ({ column: col }) => (
        <Button variant="ghost" size="sm" onClick={() => col.toggleSorting()}>
          Item
          <ArrowUpDown />
        </Button>
      ),

      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <Photo item={row.original} />
          <span className="font-medium">{row.original.name}</span>
        </div>
      ),
    }),

    column.accessor("price", {
      header: ({ column: col }) => (
        <Button variant="ghost" size="sm" onClick={() => col.toggleSorting()}>
          Price
          <ArrowUpDown />
        </Button>
      ),

      cell: ({ getValue }) => money.format(getValue() / 100),
    }),

    column.display({
      id: "status",
      header: "Status",
      cell: ({ row }) => status(row.original),
    }),

    column.display({
      id: "categories",
      header: "Categories",
      cell: ({ row }) => badges(row.original),
    }),

    column.display({
      id: "actions",
      cell: ({ row }) => actions(row.original),
    }),
  ])

  return (
    <>
      <DataTable columns={columns} data={items} />
    </>
  )
}
