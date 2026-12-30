"use client"

import { Plus, Search } from "lucide-react"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "cn"
import type { MenuDataType, MenuModal } from "../types"
import { CategoryList } from "./category-list"
import { ItemTable } from "./item-table"
import { MenuModals } from "./menu-modals"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { PageContent, PageHeader, PageTitle } from "../../ui/page"

export function MenuContents({
  menuData: { categories, items },
}: {
  menuData: MenuDataType
}) {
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

  // manage modal

  const [modalOpen, setModalOpen] = useState(false)
  const [modal, setModal] = useState<MenuModal | null>(null)

  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const openModal = (value: MenuModal) => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }

    setModal(value)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)

    closeTimer.current = setTimeout(() => {
      setModal(null)
      closeTimer.current = null
    }, 300)
  }

  return (
    <>
      <PageHeader>
        <PageTitle>Menu & Categories</PageTitle>

        <InputGroup className="relative order-last w-full md:order-0 md:w-64">
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search items, categories..." />
        </InputGroup>
        <Button onClick={() => openModal({ type: "item" })}>
          <Plus /> Add Item
        </Button>
        <Button
          variant="outline"
          onClick={() => openModal({ type: "category" })}
        >
          <Plus /> Category
        </Button>
      </PageHeader>

      <PageContent>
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
            className={cn(
              "space-y-3",
              tab !== "categories" && "hidden lg:block"
            )}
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
              onModal={openModal}
            />
          </section>

          <section
            className={cn("space-y-3", tab !== "items" && "hidden lg:block")}
          >
            <h2 className="hidden font-semibold lg:block">
              All Items ({items.length})
            </h2>
            <div className="space-y-4 rounded-2xl bg-background p-4 shadow-sm">
              <div className="flex flex-wrap gap-2">
                <NativeSelect
                  aria-label="Category"
                  value={selected}
                  onChange={(e) => setCategoryId(e.target.value)}
                >
                  <NativeSelectOption value="">
                    All categories
                  </NativeSelectOption>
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
                  <NativeSelectOption value="all">
                    All statuses
                  </NativeSelectOption>
                  <NativeSelectOption value="active">Active</NativeSelectOption>
                  <NativeSelectOption value="inactive">
                    Unavailable
                  </NativeSelectOption>
                </NativeSelect>
              </div>
              <ItemTable
                items={visibleItems}
                categories={categories}
                onModal={openModal}
              />
            </div>
          </section>
        </div>

        {modal && (
          <MenuModals
            open={modalOpen}
            modal={modal}
            categories={categories}
            onClose={() => closeModal()}
          />
        )}
      </PageContent>
    </>
  )
}
