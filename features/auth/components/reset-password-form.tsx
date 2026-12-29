"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAppForm } from "@/components/form/use-app-form"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldGroup } from "@/components/ui/field"
import { toast } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"
import { ResetPasswordSchemaType, resetPasswordSchema } from "../schemas"

export function ResetPasswordForm({ token }: { token: string }) {
  const router = useRouter()

  const defaultValues: ResetPasswordSchemaType = {
    newPassword: "",
    confirmPassword: "",
  }

  const form = useAppForm({
    defaultValues,
    validators: {
      onSubmit: resetPasswordSchema,
      onChange: resetPasswordSchema,
    },
    onSubmit: async ({ value }) => {
      const res = await authClient.resetPassword({
        newPassword: value.newPassword,
        token,
      })

      if (res.error) {
        toast.add({
          type: "error",
          title: "Reset failed",
          description:
            res.error.message || "Something went wrong. Please try again.",
        })
        return
      }

      toast.add({
        type: "success",
        title: "Password updated",
        description: "Sign in with your new password.",
      })
      router.replace("/signin")
    },
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reset Password</CardTitle>
      </CardHeader>

      <CardContent>
        <form
          id="reset-password-form"
          onSubmit={(e) => {
            e.preventDefault()
            form.handleSubmit()
          }}
        >
          <FieldGroup>
            <form.AppField
              name="newPassword"
              children={(field) => (
                <field.PasswordField
                  label="New Password"
                  placeholder="********"
                />
              )}
            />

            <form.AppField
              name="confirmPassword"
              children={(field) => (
                <field.PasswordField
                  label="Confirm Password"
                  placeholder="********"
                />
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="flex flex-col gap-4">
        <form.AppForm>
          <form.Subscribe selector={(state) => state.isSubmitting}>
            {(isPending) => (
              <Field>
                <Button
                  className="w-full"
                  disabled={isPending}
                  form="reset-password-form"
                  type="submit"
                >
                  {isPending ? "Resetting..." : "Reset Password"}
                </Button>
              </Field>
            )}
          </form.Subscribe>
        </form.AppForm>

        <Link
          href="/signin"
          className="text-sm font-medium text-primary hover:underline"
        >
          Back to sign in
        </Link>
      </CardFooter>
    </Card>
  )
}
