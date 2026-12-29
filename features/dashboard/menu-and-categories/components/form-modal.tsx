"use client"

// Swap the body of FormModal for your own dialog/drawer wrapper if you prefer
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { toast } from "@/components/ui/toast"
import { useIsMobile } from "@/hooks/use-mobile"

export function FormModal({ title, description, onClose, children }: {
  title: string
  description?: string
  onClose: () => void
  children: React.ReactNode
}) {
  const isMobile = useIsMobile()
  const onOpenChange = (open: boolean) => !open && onClose()

  if (isMobile) {
    return (
      <Drawer open onOpenChange={onOpenChange}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>{title}</DrawerTitle>
            <DrawerDescription>{description}</DrawerDescription>
          </DrawerHeader>
          <div className="max-h-[70dvh] overflow-y-auto p-4">{children}</div>
        </DrawerContent>
      </Drawer>
    )
  }

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  )
}

export function SubmitButton({ pending, children }: { pending: boolean; children: React.ReactNode }) {
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? "Saving..." : children}
    </Button>
  )
}

export async function runAction(action: () => Promise<{ message: string }>, onSuccess: () => void) {
  try {
    const { message } = await action()
    toast.add({ type: "success", title: message })
    onSuccess()
  } catch {
    toast.add({ type: "error", title: "Something went wrong. Please try again." })
  }
}
