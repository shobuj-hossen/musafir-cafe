import { Page, PageContent } from "../../ui/page"
import { MenuContents } from "../components/menu-contents"
import { MenuHeader } from "../components/menu-header"

export default function MenuPage() {
  return (
    <Page>
      <MenuHeader />
      <PageContent>
        <MenuContents />
      </PageContent>
    </Page>
  )
}
