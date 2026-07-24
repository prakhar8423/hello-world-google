export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
          Welcome
        </p>
        <h1 className="font-heading text-5xl font-bold tracking-tight text-foreground text-balance sm:text-6xl">
          Hello, world
        </h1>
        <p className="max-w-md text-base text-muted-foreground text-pretty">
          A tiny starting point, styled in the Google theme.
        </p>
      </div>
    </main>
  )
}
