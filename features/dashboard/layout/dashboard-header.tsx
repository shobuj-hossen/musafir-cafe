import HeaderPageTitle from "./header-page-title"
import { NavUser } from "./nav-user"
import { DashboardInitialData } from "./types"

export function DashboardHeader({ data }: { data: DashboardInitialData }) {
  return (
    <header className="flex h-16 items-center justify-between border-b px-2">
      <HeaderPageTitle />
      <div>
        <NavUser data={data} />
      </div>
    </header>
  )
}
