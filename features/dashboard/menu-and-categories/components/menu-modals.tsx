"use client"

import { useState, useTransition } from "react"
import { Button } from "@/components/ui/button"
import { deleteCategory, deleteMenuItem, updateMenuItem } from "../actions"
import type { MenuDataType, MenuItem, MenuModal } from "../types"
import { CategoryChecklist } from "./category-checklist"
import { CategoryForm } from "./category-form"
import { FormModal, runAction, SubmitButton } from "../../ui/form-modal"
import { ItemForm } from "./item-form"

export function MenuModals({
  modal,
  open,
  categories,
  onClose,
}: {
  modal: MenuModal
  open: boolean
  categories: MenuDataType["categories"]
  onClose: () => void
}) {
  switch (modal.type) {
    case "category":
      return (
        <FormModal
          open={open}
          title={modal.category ? "Edit category" : "New category"}
          onClose={onClose}
        >
          <CategoryForm category={modal.category} onDone={onClose} />
        </FormModal>
      )

    case "item":
      return (
        <FormModal
          open={open}
          title={modal.item ? "Edit item" : "Add item"}
          onClose={onClose}
        >
          <ItemForm
            item={modal.item}
            categories={categories}
            onDone={onClose}
          />
        </FormModal>
      )

    case "links":
      return (
        <FormModal
          open={open}
          title="Manage categories"
          description={modal.item.name}
          onClose={onClose}
        >
          <LinksForm
            item={modal.item}
            categories={categories}
            onDone={onClose}
          />
        </FormModal>
      )

    case "delete-category":
      return (
        <DeleteModal
          open={open}
          name={modal.category.name}
          action={() => deleteCategory(modal.category.id)}
          onClose={onClose}
        />
      )

    case "delete-item":
      return (
        <DeleteModal
          open={open}
          name={modal.item.name}
          action={() => deleteMenuItem(modal.item.id)}
          onClose={onClose}
        />
      )
  }
}

function LinksForm({
  item,
  categories,
  onDone,
}: {
  item: MenuItem
  categories: MenuDataType["categories"]
  onDone: () => void
}) {
  const [ids, setIds] = useState(item.categoryIds)
  const [pending, start] = useTransition()

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault()

        const value = {
          name: item.name,
          description: item.description ?? "",
          price: item.price,
          image: item.image ?? "",
          isAvailable: item.isAvailable,
          categoryIds: ids,
        }

        start(() => runAction(() => updateMenuItem(item.id, value), onDone))
      }}
    >
      <CategoryChecklist
        categories={categories}
        value={ids}
        onChange={setIds}
      />

      <SubmitButton pending={pending}>Update links ({ids.length})</SubmitButton>
    </form>
  )
}

function DeleteModal({
  open,
  name,
  action,
  onClose,
}: {
  open: boolean
  name: string
  action: () => Promise<{ message: string }>
  onClose: () => void
}) {
  const [pending, start] = useTransition()

  return (
    <FormModal
      open={open}
      title={`Delete ${name}?`}
      description="This cannot be undone."
      onClose={onClose}
    >
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>

        <Button
          variant="destructive"
          disabled={pending}
          onClick={() => start(() => runAction(action, onClose))}
        >
          {pending ? "Deleting..." : "Delete"}
        </Button>
      </div>
    </FormModal>
  )
}
