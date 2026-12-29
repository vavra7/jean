import { Button } from "@/shared/components/button"

export default function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">Jean</h1>
      <p className="text-muted-foreground">
        Your personal knowledge assistant.
      </p>
      <Button type="button">Get started</Button>
    </main>
  )
}
