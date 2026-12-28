import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { DashboardSidebar } from "./dashboard-sidebar"
import { Suspense } from "react"
import { getAuthContext, getHeaders } from "@/lib/auth-helpers"
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { DashboardHeader } from "./dashboard-header"

export default function DashboardLayout(props: LayoutProps<"/">) {
  return (
    <Suspense fallback={<div>loading...</div>}>
      <Dashboard {...props} />
    </Suspense>
  )
}

async function Dashboard(props: LayoutProps<"/">) {
  const { parsedHeaders } = await getHeaders()

  const [context, organizations] = await Promise.all([
    getAuthContext(),
    auth.api.listOrganizations({
      headers: parsedHeaders,
    }),
  ])

  if (organizations.length === 0) {
    redirect("/onboarding")
  }

  return (
    // <div className="flex bg-blue-500">
    //   <div>Lorem ipsum dolor sit amet, consectetur adipisi</div>
    //   <div className="flex-1 bg-red-300">this is</div>
    // </div>
    <SidebarProvider>
      <DashboardSidebar context={context} organizations={organizations} />
      <main className="flex-1">
        <DashboardHeader />
        <div>{props.children}</div>
      </main>
    </SidebarProvider>
  )
}
