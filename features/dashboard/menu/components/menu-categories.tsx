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

export function MenuCategories() {
  return (
    <CardSection>
      <CardSectionHeader>
        <CardSectionTitle>Categories & Organization</CardSectionTitle>
      </CardSectionHeader>
      <CardSectionContent>
        <Card>
          <CardHeader>
            <CardTitle>Categories (8)</CardTitle>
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
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i}>
                  <CardHeader>
                    <CardTitle>Title Here</CardTitle>
                    <CardDescription>12 items . items linked</CardDescription>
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
