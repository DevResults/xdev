import { Button } from "@ui/button"

export function SignoutConfirmation() {
  return (
    <div className="flex flex-col items-center gap-4 ">
      <span className="p-4 text-4xl">👋</span>
      <p>You've been signed out.</p>
      <p>
        <Button asChild size="md" intent="primary">
          <Link to="/">Sign in again</Link>
        </Button>
      </p>
    </div>
  )
}
