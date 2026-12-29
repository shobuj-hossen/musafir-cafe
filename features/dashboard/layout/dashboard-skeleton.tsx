import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"

// Fixed widths: random values would differ between server and client
const navWidths = ["w-20", "w-14", "w-32", "w-32", "w-24", "w-16"]

export function DashboardSkeleton() {
  return (
    <SidebarProvider aria-busy="true" aria-label="Loading dashboard">
      <SidebarSkeleton />
      <SidebarInset className="min-w-0">
        <HeaderSkeleton />
        <ContentSkeleton />
        <BottomNavSkeleton />
      </SidebarInset>
    </SidebarProvider>
  )
}

function SidebarSkeleton() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="flex h-16 flex-row items-center gap-2 border-b">
        <Skeleton className="size-10 shrink-0 rounded-lg" />
        <Skeleton className="h-5 w-32" />
        <Skeleton className="ml-auto size-7" />
      </SidebarHeader>

      <SidebarContent>
        {/* Location switcher */}
        <SidebarGroup className="gap-2">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-10 w-full" />
        </SidebarGroup>

        {/* Management links */}
        <SidebarGroup className="gap-2">
          <Skeleton className="h-3 w-24" />
          <SidebarMenu>
            {navWidths.map((width, index) => (
              <SidebarMenuItem
                key={index}
                className="flex h-8 items-center gap-2 px-2"
              >
                <Skeleton className="size-4 shrink-0" />
                <Skeleton className={`h-4 ${width}`} />
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t">
        <div className="flex h-12 items-center gap-2 p-2">
          <Skeleton className="size-8 shrink-0 rounded-lg" />
          <div className="space-y-1.5">
            <Skeleton className="h-3.5 w-28" />
            <Skeleton className="h-3 w-16" />
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

function HeaderSkeleton() {
  return (
    <header className="sticky top-0 z-30 border-b bg-background pt-[env(safe-area-inset-top)]">
      {/* Mobile */}
      <div className="flex h-16 items-center gap-2 px-3 md:hidden">
        <Skeleton className="size-9" />
        <Skeleton className="size-8 rounded-lg" />
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-5 w-14 rounded-full" />
        <div className="ml-auto flex items-center gap-2">
          <Skeleton className="size-8 rounded-full" />
          <Skeleton className="size-8 rounded-full" />
          <Skeleton className="hidden h-4 w-12 min-[400px]:block" />
        </div>
      </div>

      {/* Tablet and desktop */}
      <div className="hidden h-16 items-center gap-3 px-4 md:flex">
        <Skeleton className="h-4 w-56" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
    </header>
  )
}

function ContentSkeleton() {
  return (
    <div className="flex-1 space-y-4 p-4 pb-24 md:pb-4">
      {/* Title and actions */}
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-8 w-48" />
        <div className="flex gap-2">
          <Skeleton className="h-9 w-24" />
          <Skeleton className="h-9 w-24" />
        </div>
      </div>

      {/* Search and tabs */}
      <Skeleton className="h-10 w-full md:max-w-sm" />
      <Skeleton className="h-10 w-full md:max-w-md" />

      {/* Item rows */}
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} className="flex gap-3 rounded-xl border p-3">
          <Skeleton className="size-16 shrink-0 rounded-lg" />
          <div className="flex-1 space-y-3">
            <div className="flex justify-between gap-3">
              <Skeleton className="h-5 w-2/5" />
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>
            <div className="flex gap-2">
              <Skeleton className="h-5 w-20 rounded-full" />
              <Skeleton className="h-5 w-24 rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function BottomNavSkeleton() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t bg-background pb-[env(safe-area-inset-bottom)] md:hidden">
      {Array.from({ length: 5 }, (_, index) => (
        <div
          key={index}
          className="flex h-16 flex-col items-center justify-center gap-1.5"
        >
          <Skeleton className="size-5" />
          <Skeleton className="h-3 w-10" />
        </div>
      ))}
    </div>
  )
}
