"use client"

import { Plus, Search } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "cn"
import type { MenuDataType, MenuModal } from "../types"
import { CategoryList } from "./category-list"
import { ItemTable } from "./item-table"
import { MenuModals } from "./menu-modals"

export function MenuContents({
  menuData: { categories, items },
}: {
  menuData: MenuDataType
}) {
  const [modal, setModal] = useState<MenuModal | null>(null)
  const [tab, setTab] = useState("items")
  const [search, setSearch] = useState("")
  const [categoryId, setCategoryId] = useState("")
  const [status, setStatus] = useState("all")

  const query = search.trim().toLowerCase()
  const matches = (name: string) => name.toLowerCase().includes(query)
  // ignore a filter that points at a deleted category
  const selected = categories.some((c) => c.id === categoryId) ? categoryId : ""
  const visibleItems = items.filter(
    (i) =>
      matches(i.name) &&
      (!selected || i.categoryIds.includes(selected)) &&
      (status === "all" || i.isAvailable === (status === "active"))
  )

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="mr-auto text-2xl font-bold tracking-tight">
          Menu & Categories
        </h1>
        <div className="relative order-last w-full md:order-0 md:w-64">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search items, categories..."
            aria-label="Search"
            className="pl-9"
          />
        </div>
        <Button onClick={() => setModal({ type: "item" })}>
          <Plus /> Add Item
        </Button>
        <Button
          variant="outline"
          onClick={() => setModal({ type: "category" })}
        >
          <Plus /> Category
        </Button>
      </div>

      <Tabs value={tab} onValueChange={setTab} className="lg:hidden">
        <TabsList className="w-full">
          <TabsTrigger value="items">All Items ({items.length})</TabsTrigger>
          <TabsTrigger value="categories">
            Categories ({categories.length})
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <section
          className={cn("space-y-3", tab !== "categories" && "hidden lg:block")}
        >
          <h2 className="hidden font-semibold lg:block">
            Categories ({categories.length})
          </h2>
          <CategoryList
            categories={categories.filter((c) => matches(c.name))}
            items={items}
            selected={selected}
            onSelect={(id) => {
              setCategoryId(id)
              setTab("items")
            }}
            onModal={setModal}
          />
        </section>

        <section
          className={cn("space-y-3", tab !== "items" && "hidden lg:block")}
        >
          <div className="flex flex-wrap gap-2">
            <NativeSelect
              aria-label="Category"
              value={selected}
              onChange={(e) => setCategoryId(e.target.value)}
            >
              <NativeSelectOption value="">All categories</NativeSelectOption>
              {categories.map((c) => (
                <NativeSelectOption key={c.id} value={c.id}>
                  {c.name}
                </NativeSelectOption>
              ))}
            </NativeSelect>
            <NativeSelect
              aria-label="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <NativeSelectOption value="all">All statuses</NativeSelectOption>
              <NativeSelectOption value="active">Active</NativeSelectOption>
              <NativeSelectOption value="inactive">
                Unavailable
              </NativeSelectOption>
            </NativeSelect>
          </div>
          <ItemTable
            items={visibleItems}
            categories={categories}
            onModal={setModal}
          />
        </section>
      </div>

      {modal && (
        <MenuModals
          modal={modal}
          categories={categories}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  )
}
