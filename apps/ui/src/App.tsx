import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const features = [
  {
    title: "Simple by default",
    description: "A small, focused foundation with no unnecessary moving parts.",
  },
  {
    title: "Built to move",
    description: "TypeScript and Vite keep the feedback loop fast from day one.",
  },
  {
    title: "Yours to shape",
    description: "Composable shadcn components you can edit instead of wrapping.",
  },
];

function App() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
        <a href="#" className="text-base font-semibold tracking-tight">
          jean
        </a>
        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
          <a href="#features" className="hover:text-foreground">
            Features
          </a>
          <Button size="sm" asChild>
            <a href="#get-started">
              Get started <ArrowRight />
            </a>
          </Button>
        </nav>
      </header>

      <main>
        <section
          id="get-started"
          className="mx-auto max-w-5xl px-6 pb-24 pt-20 text-center sm:pt-28"
        >
          <Badge variant="secondary" className="mb-6">
            Just getting started
          </Badge>
          <h1 className="mx-auto max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            A quiet place to build something good.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            Clean defaults, thoughtful details, and just enough structure to get
            moving. The rest is up to you.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" asChild>
              <a href="#features">
                Explore the basics <ArrowRight />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#features">Learn more</a>
            </Button>
          </div>
        </section>

        <section id="features" className="border-t border-border">
          <div className="mx-auto grid max-w-5xl gap-px overflow-hidden border-x border-border bg-border sm:grid-cols-3 sm:rounded-lg sm:border">
            {features.map((feature) => (
              <div key={feature.title} className="bg-background p-8">
                <h2 className="text-sm font-semibold">{feature.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-5xl px-6 py-12 text-sm text-muted-foreground">
        © {new Date().getFullYear()} jean
      </footer>
    </div>
  );
}

export default App;
