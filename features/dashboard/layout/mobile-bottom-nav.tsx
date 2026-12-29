"use client"

import { Ellipsis, type LucideIcon } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { useSidebar } from "@/components/ui/sidebar"
import { cn } from "cn"
import { isNavActive, navMain } from "./nav-items"

const itemClass =
  "flex h-16 w-full flex-col items-center justify-center gap-1 text-xs font-medium outline-none focus-visible:bg-accent"

function ItemContent({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <>
      <Icon className="size-5" />
      <span>{label}</span>
    </>
  )
}

export function MobileBottomNav() {
  const pathname = usePathname()
  const { setOpenMobile } = useSidebar()
  const items = navMain.filter((item) => item.mobileLabel)

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-30 border-t bg-background pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid grid-cols-5">
        {items.map((item) => {
          const active = isNavActive(pathname, item.url)

          return (
            <li key={item.url}>
              <Link
                href={item.url}
                aria-current={active ? "page" : undefined}
                className={cn(itemClass, active ? "text-primary" : "text-muted-foreground")}
              >
                <ItemContent icon={item.icon} label={item.mobileLabel!} />
              </Link>
            </li>
          )
        })}
        <li>
          <button
            type="button"
            onClick={() => setOpenMobile(true)}
            className={cn(itemClass, "text-muted-foreground")}
          >
            <ItemContent icon={Ellipsis} label="More" />
          </button>
        </li>
      </ul>
    </nav>
  )
}
