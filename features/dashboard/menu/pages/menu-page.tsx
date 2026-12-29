import { Suspense } from "react"
import { Page, PageContent } from "../../ui/page"
import { MenuContents } from "../components/menu-contents"
import { MenuHeader } from "../components/menu-header"

import { ErrorBoundary } from "react-error-boundary"
import { getMenuData } from "../queries"

export default function MenuPage() {
  return (
    <Page>
      <MenuHeader />
      <PageContent>
        <ErrorBoundary fallback={<div>Error</div>}>
          <Suspense fallback={<div>Loading...</div>}>
            <Menu />
          </Suspense>
        </ErrorBoundary>
      </PageContent>
    </Page>
  )
}

async function Menu() {
  const menuData = await getMenuData()
  return <MenuContents menuData={menuData} />
}
