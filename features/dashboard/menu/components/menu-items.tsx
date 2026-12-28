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

export function MenuItems() {
  return (
    <CardSection>
      <CardSectionHeader>
        <CardSectionTitle>Menu Management</CardSectionTitle>
      </CardSectionHeader>
      <CardSectionContent>
        <Card>
          <CardHeader>
            <CardTitle>All Menu Items (42)</CardTitle>
            <CardAction>
              <Button>
                <Plus /> Add Menu Item
              </Button>
            </CardAction>
          </CardHeader>

          <CardContent>fsdfasdf</CardContent>
        </Card>
      </CardSectionContent>
    </CardSection>
  )
}
