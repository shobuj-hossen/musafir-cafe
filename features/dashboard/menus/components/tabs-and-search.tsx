import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MenuCard } from "./menu-card"

export function TabsAndSearch() {
  return (
    <div className="flex items-center justify-between">
      <Tabs defaultValue="account" className="w-full">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
          </TabsList>
          <Input className="w-50" type="search" placeholder="Search..." />
        </div>
        <TabsContent value="account" className={"grid grid-cols-3 gap-4"}>
          {Array.from({ length: 10 }).map((_, i) => (
            <MenuCard key={i} />
          ))}
        </TabsContent>
        <TabsContent value="password" className={"grid grid-cols-3 gap-4"}>
          {" "}
          {Array.from({ length: 15 }).map((_, i) => (
            <MenuCard key={i} />
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}
