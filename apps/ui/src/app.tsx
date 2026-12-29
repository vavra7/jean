export default function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">Jean</h1>
      <p className="text-muted-foreground">
        Your personal knowledge assistant.
      </p>
      <button
        type="button"
        className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-80"
      >
        Get started
      </button>
    </main>
  )
}
