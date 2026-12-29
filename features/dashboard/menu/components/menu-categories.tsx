import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { CheckCircle2, Plus, Search } from "lucide-react"
import {
  CardSection,
  CardSectionContent,
  CardSectionHeader,
  CardSectionTitle,
} from "../../ui/card-section"
import { MenuDataType } from "../types"

export function MenuCategories({
  categories,
}: {
  categories: MenuDataType["categories"]
}) {
  return (
    <CardSection>
      <CardSectionHeader className="hidden xl:block">
        <CardSectionTitle>Categories & Organization</CardSectionTitle>
      </CardSectionHeader>
      <CardSectionContent>
        <Card>
          <CardHeader>
            <CardTitle>Categories ({categories.length})</CardTitle>
            <CardAction>
              <Button>
                <Plus /> New Category
              </Button>
            </CardAction>
          </CardHeader>

          <CardContent className="space-y-4">
            <InputGroup>
              <InputGroupInput placeholder="Search Items, Categories..." />
              <InputGroupAddon align="inline-start">
                <Search />
              </InputGroupAddon>
            </InputGroup>

            <div className="space-y-4">
              {categories.map((category, i) => (
                <Card key={i}>
                  <CardHeader>
                    <CardTitle>{category.name}</CardTitle>
                    <CardDescription>
                      12 items . items linked {category.id}
                    </CardDescription>
                    <CardAction>
                      <Badge variant={"checked"}>
                        <CheckCircle2 /> Active
                      </Badge>
                    </CardAction>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </CardSectionContent>
    </CardSection>
  )
}
