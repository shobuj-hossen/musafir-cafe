import { Bell } from "lucide-react"

import { Button } from "@/components/ui/button"

export function NotificationButton({
  unreadCount = 0,
  onClick,
}: {
  unreadCount?: number
  onClick?: () => void
}) {
  return (
    <Button
      variant="ghost"
      size="icon"
      className="relative"
      onClick={onClick}
      aria-label={unreadCount ? `Notifications, ${unreadCount} unread` : "Notifications"}
    >
      <Bell className="size-5" />
      {unreadCount > 0 && (
        <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-destructive" />
      )}
    </Button>
  )
}
