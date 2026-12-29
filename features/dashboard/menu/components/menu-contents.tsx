import { MenuDataType } from "../types"
import { MenuCategories } from "./menu-categories"
import { MenuItems } from "./menu-items"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function MenuContents({ menuData }: { menuData: MenuDataType }) {
  return (
    <div>
      <div className="hidden grid-cols-[1fr_2fr] gap-4 xl:grid">
        <MenuCategories categories={menuData.categories} />
        <MenuItems items={menuData.items} />
      </div>

      <Tabs defaultValue="items" className="w-full xl:hidden">
        <TabsList className="w-full">
          <TabsTrigger value="items">All Items (42)</TabsTrigger>
          <TabsTrigger value="categories">
            Categories ({menuData.categories.length})
          </TabsTrigger>
        </TabsList>
        <TabsContent value="items">
          <MenuItems items={menuData.items} />
        </TabsContent>
        <TabsContent value="categories">
          <MenuCategories categories={menuData.categories} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
