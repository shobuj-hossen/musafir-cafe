"use client"

import Link from "next/link"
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
import { ForgotPasswordSchemaType, forgotPasswordSchema } from "../schemas"

export function ForgotPasswordForm() {
  const defaultValues: ForgotPasswordSchemaType = {
    email: "",
  }

  const form = useAppForm({
    defaultValues,
    validators: {
      onSubmit: forgotPasswordSchema,
      onChange: forgotPasswordSchema,
    },
    onSubmit: async ({ value }) => {
      const res = await authClient.requestPasswordReset({
        email: value.email,
        redirectTo: "/reset-password",
      })

      if (res.error) {
        toast.add({
          type: "error",
          title: "Request failed",
          description:
            res.error.message || "Something went wrong. Please try again.",
        })
        return
      }

      toast.add({
        type: "success",
        title: "Check your email",
        description:
          "If an account exists for that email, we've sent a reset link.",
      })
      form.reset()
    },
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Forgot Password</CardTitle>
      </CardHeader>

      <CardContent>
        <form
          id="forgot-password-form"
          onSubmit={(e) => {
            e.preventDefault()
            form.handleSubmit()
          }}
        >
          <FieldGroup>
            <form.AppField
              name="email"
              children={(field) => (
                <field.TextField
                  label="Email Address"
                  placeholder="Enter your email address"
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
                  form="forgot-password-form"
                  type="submit"
                >
                  {isPending ? "Sending..." : "Send Reset Link"}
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
