import { db } from "@/drizzle/db"
import { LoaderCircle } from "lucide-react"
import { redirect } from "next/navigation"
import { Suspense } from "react"
import { SignupForm } from "../components/signup-form"

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-40 items-center justify-center">
          <LoaderCircle className="animate-spin" />
        </div>
      }
    >
      <Signup />
    </Suspense>
  )
}

async function Signup() {
  const orgs = await db.query.organizations.findMany()
  if (orgs.length > 1) {
    redirect("/")
  }
  return <SignupForm />
}
