"use client"

import {
  createColumnHelper,
  createSortedRowModel,
  flexRender,
  rowSortingFeature,
  tableFeatures,
  useTable,
} from "@tanstack/react-table"
import { ArrowUpDown, Plus, UtensilsCrossed } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import type { Category, MenuItem, MenuModal } from "../types"
import { RowActions } from "./row-actions"

// --------------------------------------------------
// Table configuration
// --------------------------------------------------

const features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
})

const column = createColumnHelper<typeof features, MenuItem>()

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})

// --------------------------------------------------
// Shared components
// --------------------------------------------------

function Photo({ item }: { item: MenuItem }) {
  return item.image ? (
    <img
      src={item.image}
      alt=""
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

  // ------------------------------------------------
  // Table instance
  // ------------------------------------------------

  const table = useTable({
    features,
    data: items,
    columns,
  })

  // ------------------------------------------------
  // Empty state
  // ------------------------------------------------

  if (!items.length) {
    return (
      <p className="p-8 text-center text-sm text-muted-foreground">
        No items found.
      </p>
    )
  }

  // ------------------------------------------------
  // Render
  // ------------------------------------------------

  return (
    <>
      {/* Desktop table */}
      <Card className="hidden p-0 md:block">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id}>
                {group.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getAllCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Mobile cards */}
      <ul className="space-y-3 md:hidden">
        {table.getRowModel().rows.map(({ id, original: item }) => (
          <li key={id}>
            <Card className="flex-row gap-3 p-3">
              <Photo item={item} />

              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-auto font-medium">{item.name}</span>

                  <span className="font-semibold">
                    {money.format(item.price / 100)}
                  </span>

                  {status(item)}
                </div>

                {badges(item)}
                {actions(item)}
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </>
  )
}
