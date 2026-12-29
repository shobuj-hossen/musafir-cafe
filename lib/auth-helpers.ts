import "server-only"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { auth } from "./auth"
import { cache } from "react"

export const getHeaders = cache(async () => {
  const parsedHeaders = await headers()
  return { parsedHeaders }
})

export const requireUser = cache(async () => {
  const { parsedHeaders } = await getHeaders()
  const session = await auth.api.getSession({ headers: parsedHeaders })

  if (!session) {
    redirect("/")
  }

  return { ...session, parsedHeaders }
})

export const getAuthContext = cache(async () => {
  const session = await requireUser()

  const [activeOrganization, member] = await Promise.all([
    auth.api.getOrganization({ headers: session.parsedHeaders }),
    auth.api
      .getActiveMemberRole({ headers: session.parsedHeaders })
      .catch(() => null),
  ])

  if (!activeOrganization || !member) {
    redirect("/")
  }

  return { ...session, activeOrganization, member }
})

export type AuthContextType = Awaited<ReturnType<typeof getAuthContext>>
