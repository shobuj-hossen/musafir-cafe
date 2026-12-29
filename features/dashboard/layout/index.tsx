import { redirect } from "next/navigation"
import { Suspense } from "react"

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { auth } from "@/lib/auth"
import { getAuthContext, getHeaders } from "@/lib/auth-helpers"
import { DashboardHeader } from "./dashboard-header"
import { DashboardSidebar } from "./dashboard-sidebar"
import { MobileBottomNav } from "./mobile-bottom-nav"
import { DashboardSkeleton } from "./dashboard-skeleton"

export default function DashboardLayout(props: LayoutProps<"/">) {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <Dashboard {...props} />
    </Suspense>
  )
}

async function Dashboard({ children }: LayoutProps<"/">) {
  const { parsedHeaders } = await getHeaders()

  const [context, organizations] = await Promise.all([
    getAuthContext(),
    auth.api.listOrganizations({ headers: parsedHeaders }),
  ])

  if (organizations.length === 0) {
    redirect("/onboarding")
  }

  return (
    <SidebarProvider>
      <DashboardSidebar context={context} organizations={organizations} />

      <SidebarInset className="min-w-0">
        <DashboardHeader
          restaurantName="Musafir Cafe"
          user={{
            name: context.user.name,
            email: context.user.email,
            avatar: context.user.image || "",
            role: context.member.role,
          }}
        />
        <div className="flex-1 pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-4">
          {children}
        </div>
        <MobileBottomNav />
      </SidebarInset>
    </SidebarProvider>
  )
}
