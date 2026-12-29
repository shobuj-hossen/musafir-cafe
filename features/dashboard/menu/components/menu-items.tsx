import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Plus } from "lucide-react"
import {
  CardSection,
  CardSectionContent,
  CardSectionHeader,
  CardSectionTitle,
} from "../../ui/card-section"
import { MenuDataType } from "../types"

export function MenuItems({ items }: { items: MenuDataType["items"] }) {
  return (
    <CardSection>
      <CardSectionHeader className="hidden xl:block">
        <CardSectionTitle>Menu Management</CardSectionTitle>
      </CardSectionHeader>
      <CardSectionContent>
        <Card>
          <CardHeader>
            <CardTitle>All Menu Items ({items.length})</CardTitle>
            <CardAction>
              <Button>
                <Plus /> Add Menu Item
              </Button>
            </CardAction>
          </CardHeader>

          <CardContent>
            {items.map((item) => (
              <div key={item.id}>{item.name}</div>
            ))}
          </CardContent>
        </Card>
      </CardSectionContent>
    </CardSection>
  )
}
