import { Suspense } from "react"
import { ErrorBoundary } from "react-error-boundary"
import { Skeleton } from "@/components/ui/skeleton"
import { Page, PageContent } from "../../ui/page"
import { MenuContents } from "../components/menu-contents"
import { getMenuData } from "../queries"

export default function MenuPage() {
  return (
    <Page>
      <ErrorBoundary
        fallback={
          <p role="alert">Couldn't load the menu. Refresh to try again.</p>
        }
      >
        <Suspense fallback={<Skeleton className="h-96 w-full rounded-none" />}>
          <Menu />
        </Suspense>
      </ErrorBoundary>
    </Page>
  )
}

async function Menu() {
  return <MenuContents menuData={await getMenuData()} />
}
