import ResetPasswordPage from "@/features/auth/pages/reset-password-page"

export default function Page(props: PageProps<"/reset-password">) {
  return <ResetPasswordPage searchParams={props.searchParams} />
}
