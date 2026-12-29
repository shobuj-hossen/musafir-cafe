import Image from "next/image"
import Link from "next/link"

import logo from "@/public/icon-logo.png"

export function HeaderBrand({ name }: { name: string }) {
  return (
    <Link href="/dashboard" className="flex min-w-0 items-center gap-2">
      <Image src={logo} alt="" className="size-8 shrink-0 rounded-lg" />
      <span className="truncate text-lg font-semibold tracking-tight">{name}</span>
    </Link>
  )
}
