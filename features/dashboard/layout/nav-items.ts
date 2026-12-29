import {
  Armchair,
  Home,
  Settings,
  ShoppingBag,
  Users,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react"

export interface NavItem {
  title: string
  url: string
  icon: LucideIcon
  /** Set this to show the item in the mobile bottom bar */
  mobileLabel?: string
}

export const navMain: NavItem[] = [
  { title: "Dashboard", url: "/dashboard", icon: Home },
  {
    title: "Orders",
    url: "/dashboard/orders",
    icon: ShoppingBag,
    mobileLabel: "Orders",
  },
  {
    title: "Menu & Categories",
    url: "/dashboard/menu",
    icon: UtensilsCrossed,
    mobileLabel: "Menu",
  },
  {
    title: "Table Management",
    url: "/dashboard/tables",
    icon: Armchair,
    mobileLabel: "Tables",
  },
  {
    title: "Staff & Roles",
    url: "/dashboard/staff",
    icon: Users,
    mobileLabel: "Staff",
  },
  { title: "Settings", url: "/dashboard/settings", icon: Settings },
]

export function isNavActive(pathname: string, url: string) {
  // "/dashboard" is the parent of every page, so it must match exactly
  if (url === "/dashboard") return pathname === url
  return pathname === url || pathname.startsWith(`${url}/`)
}
