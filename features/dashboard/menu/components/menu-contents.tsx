import React from "react"
import { MenuCategories } from "./menu-categories"
import { MenuItems } from "./menu-items"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
export function MenuContents() {
  return (
    <div>
      <div className="hidden grid-cols-[1fr_2fr] gap-4 lg:grid">
        <MenuCategories />
        <MenuItems />
      </div>
      <Tabs defaultValue="account" className="w-full lg:hidden">
        <TabsList className={"w-full"}>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          Make changes to your account here.
        </TabsContent>
        <TabsContent value="password">Change your password here.</TabsContent>
      </Tabs>
    </div>
  )
}
