"use client"
import logo from "@/public/icon-logo.png"
import Image from "next/image"

export function DashboardLogo() {
  return (
    <div className="flex items-center justify-start gap-3">
      <Image
        loading="eager"
        style={{ width: "80px", height: "auto" }}
        src={logo}
        alt="Logo"
      />
      <div>Musafir Cafe</div>
    </div>
  )
}
