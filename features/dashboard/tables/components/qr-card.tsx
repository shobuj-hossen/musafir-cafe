"use client"

import { useRef } from "react"
import { Printer } from "lucide-react"
import { QRCodeSVG } from "qrcode.react"
import { Button } from "@/components/ui/button"
import type { Table } from "../types"

export function QrCard({ table }: { table: Table }) {
  const ref = useRef<HTMLDivElement>(null)

  function print() {
    const win = window.open("", "_blank")
    if (!win || !ref.current) return
    win.document.body.style.textAlign = "center"
    win.document.body.append(win.document.importNode(ref.current, true))
    win.print()
  }

  return (
    <div className="space-y-4">
      <div ref={ref} className="flex flex-col items-center gap-2">
        {/* change /t/ to your customer ordering route */}
        <QRCodeSVG
          value={`${window.location.origin}/t/${table.qrToken}`}
          size={220}
          marginSize={2}
        />
        <p>{table.name}</p>
      </div>
      <Button className="w-full" onClick={print}>
        <Printer /> Print
      </Button>
    </div>
  )
}
