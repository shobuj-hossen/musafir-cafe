import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { auth } from "./auth"
import { cache } from "react"

export async function getHeaders() {
  const parsedHeaders = await headers()
  return { parsedHeaders }
}

export async function requiredUser() {
  const { parsedHeaders } = await getHeaders()
  const session = await auth.api.getSession({ headers: parsedHeaders })
  if (!session) {
    redirect("/")
  }
  return { ...session, parsedHeaders }
}

export const getUserData = cache(async () => {
  const session = await requiredUser()
  const org = await auth.api.getOrganization({
    headers: session.parsedHeaders,
  })

  if (!org) {
    redirect("/")
  }

  return { ...session, org }
})
