"use client"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useTransition } from "react"
import { createMenu } from "../actions"
import { toast } from "@/components/ui/toast"
import { useRouter } from "next/navigation"

export function AddMenuForm() {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  return (
    <div>
      <Button
        disabled={isPending}
        onClick={() => {
          startTransition(async () => {
            const res = await createMenu()
            toast.add({ title: res.message })
            router.refresh()
          })
        }}
      >
        <Plus /> Add New Dish
      </Button>
    </div>
  )
}
