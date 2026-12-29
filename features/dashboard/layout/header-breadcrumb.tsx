"use client"

import { usePathname } from "next/navigation"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { isNavActive, navMain } from "./nav-items"

export function HeaderBreadcrumb() {
  const pathname = usePathname()
  const current = navMain.find((item) => isNavActive(pathname, item.url))

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>Management</BreadcrumbItem>
        {current && (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{current.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </>
        )}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
