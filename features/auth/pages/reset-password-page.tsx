import Link from "next/link"
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form"

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string; error?: string }>
}) {
  const { token, error } = await searchParams

  if (!token || error) {
    return (
      <p className="text-center text-sm">
        This reset link is invalid or has expired.{" "}
        <Link
          href="/forgot-password"
          className="font-medium text-primary underline"
        >
          Request a new one
        </Link>
      </p>
    )
  }

  return <ResetPasswordForm token={token} />
}
