import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Plus, Search } from "lucide-react"
import { PageActions, PageHeader, PageHeading, PageTitle } from "../../ui/page"

export function MenuHeader() {
  return (
    <PageHeader>
      <PageHeading>
        <PageTitle>Menu & Categories</PageTitle>
      </PageHeading>

      {/* Mobile Actions */}
      <PageActions className="lg:hidden">
        <Button size="sm">
          <Plus />
          Category
        </Button>
        <Button size="sm">
          <Plus />
          Item
        </Button>
      </PageActions>
      <InputGroup className="col-span-2 lg:hidden">
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupInput placeholder="Search items, categories" />
      </InputGroup>

      {/* Desktop Actions */}
      <PageActions className="hidden lg:flex">
        <InputGroup>
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search items, categories" />
        </InputGroup>
        <Button>
          <Plus />
          Add Item
        </Button>
        <Button>
          <Plus />
          Add Category
        </Button>
      </PageActions>
    </PageHeader>
  )
}
