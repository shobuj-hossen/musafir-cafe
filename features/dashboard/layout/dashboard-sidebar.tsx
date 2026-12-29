"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import logo from "@/public/icon-logo.png"
import { NavUser } from "./nav-user"

import { AuthContextType } from "@/lib/auth-helpers"
import { Organization } from "better-auth/plugins"
import { cn } from "cn"
import {
  Armchair,
  LayoutDashboard,
  Settings,
  ShoppingBag,
  Users,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LocationsDropdown } from "../restaurant-locations/components/locations-dropdown"

export interface NavItem {
  title: string
  url: string
  icon: LucideIcon
  isActive?: boolean
  hidden?: boolean
  items?: Omit<NavItem, "icon">[]
}

export const navMain: NavItem[] = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
    isActive: true,
  },
  {
    title: "Orders",
    url: "/dashboard/orders",
    icon: ShoppingBag,
  },
  {
    title: "Menu & Categories",
    url: "/dashboard/menu",
    icon: UtensilsCrossed,
  },
  {
    title: "Table Management",
    url: "/dashboard/tables",
    icon: Armchair,
  },
  {
    title: "Staff & Roles",
    url: "/dashboard/staff",
    icon: Users,
  },
  {
    title: "Settings",
    url: "/dashboard/settings",
    icon: Settings,
  },
]

export function DashboardSidebar({
  context,
  organizations,
}: {
  context: AuthContextType
  organizations: Organization[]
}) {
  const pathname = usePathname().split("?")[0]

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="flex h-16 flex-row items-center justify-between border-b">
        <div className="size-12 shrink-0 animate-in fade-in group-data-[collapsible=icon]:hidden">
          <Image loading="eager" src={logo} alt="Logo" className="w-full" />
        </div>
        <h1 className="flex-1 -translate-x-1.5 text-xl font-semibold tracking-tighter whitespace-nowrap group-data-[collapsible=icon]:hidden">
          Musafir Cafe
        </h1>
        <SidebarTrigger />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Location</SidebarGroupLabel>
          <LocationsDropdown context={context} organizations={organizations} />
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Management</SidebarGroupLabel>
          <SidebarMenu>
            {navMain.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  className={cn(pathname === item.url ? "bg-accent" : "")}
                  key={item.title}
                  tooltip={item.title}

                  render={<Link href={item.url} />}
                >
                  {item.icon && <item.icon />}
                  <span>{item.title}</span>
                </SidebarMenuButton>
                {pathname === item.url && (
                  <span className="absolute top-0 -left-2 inline-block h-full w-1.5 rounded-r-full bg-primary"></span>
                )}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t">
        <NavUser
          user={{
            name: context.user.name,
            avatar: context.user.image || "",
            email: context.user.email,
            role: context.member.role,
          }}
        />
      </SidebarFooter>
    </Sidebar>
  )
}
