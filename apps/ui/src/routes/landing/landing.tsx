import { Link } from "react-router"

import { Button } from "@/shared/components/button"

export function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">Jean</h1>
      <p className="text-muted-foreground">
        Your personal knowledge assistant.
      </p>
      <Button asChild>
        <Link to="/secrets">Get started</Link>
      </Button>
    </div>
  )
}
