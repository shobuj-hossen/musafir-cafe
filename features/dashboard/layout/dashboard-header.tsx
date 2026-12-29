import { HeaderBrand } from "./header-brand"
import { HeaderBreadcrumb } from "./header-breadcrumb"
import { HeaderMenuButton } from "./header-menu-button"
import { HeaderUser } from "./header-user"
import { NotificationButton } from "./notification-button"
import { RoleBadge } from "./role-badge"

interface DashboardHeaderProps {
  restaurantName: string
  user: { name: string; email: string; avatar: string; role: string }
}

export function DashboardHeader({
  restaurantName,
  user,
}: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b bg-background pt-[env(safe-area-inset-top)] lg:border-none">
      {/* Mobile */}
      <div className="flex h-16 items-center gap-2 px-3 md:hidden">
        <HeaderMenuButton />
        <HeaderBrand name={restaurantName} />
        <RoleBadge role={user.role} className="shrink-0" />
        <div className="ml-auto flex shrink-0 items-center gap-1">
          <NotificationButton />
          <HeaderUser user={user} />
        </div>
      </div>

      {/* Tablet and desktop */}
      <div className="hidden h-16 items-center gap-3 px-4 md:flex">
        <HeaderBreadcrumb />
        <RoleBadge role={user.role} />
      </div>
    </header>
  )
}
