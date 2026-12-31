import { Suspense } from "react"
import { ErrorBoundary } from "react-error-boundary"
import { Skeleton } from "@/components/ui/skeleton"
import { Page } from "../../ui/page"
import { TablesContents } from "../components/tables-contents"
import { getTablesData } from "../queries"

export default function TablesPage() {
  return (
    <Page>
      <ErrorBoundary
        fallback={
          <p role="alert">Couldn&apos;t load tables. Refresh to try again.</p>
        }
      >
        <Suspense fallback={<Skeleton className="h-96 w-full rounded-none" />}>
          <Tables />
        </Suspense>
      </ErrorBoundary>
    </Page>
  )
}

async function Tables() {
  return <TablesContents areas={await getTablesData()} />
}
