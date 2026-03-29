import {
  ArrowRight,
  Bot,
  Cloud,
  Gauge,
  Lock,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  TerminalSquare,
} from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { setTheme } from "@/app/store/slices/preferences-slice";
import { env } from "@/shared/config/env";

const navLinks = ["Products", "Resources", "Solutions", "Enterprise", "Pricing"] as const;
const logos = ["Runway", "Leonardo AI", "Zapier", "HashiCorp", "Perplexity", "Ramp"] as const;
const useCases = ["AI Apps", "Web Apps", "Ecommerce", "Marketing", "Platforms"] as const;
const frameworks = ["Next.js", "React", "Svelte", "Nuxt", "Vite", "Turbopack"] as const;

const capabilityCards = [
  {
    title: "Agents",
    description: "Complex workflows that execute reliably from one platform.",
    icon: Bot,
  },
  {
    title: "AI Apps",
    description: "Model-aware deployment for fast, personalized product features.",
    icon: Sparkles,
  },
  {
    title: "Web Apps",
    description: "Beautiful interfaces without compromising speed or reliability.",
    icon: Gauge,
  },
  {
    title: "Security",
    description: "WAF, bot protection and enterprise controls built in.",
    icon: ShieldCheck,
  },
] as const;

const footerColumns = [
  {
    title: "Build",
    items: ["Templates", "Supported frameworks", "Marketplace", "Domains"],
  },
  {
    title: "Scale",
    items: ["Content Delivery", "Fluid Compute", "CI/CD", "Observability"],
  },
  {
    title: "Secure",
    items: ["Platform Security", "Web Application Firewall", "Bot Management", "Audit Logs"],
  },
  {
    title: "Learn",
    items: ["Docs", "Blog", "Changelog", "Community"],
  },
] as const;

export default function LandingPage() {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.preferences.theme);

  const toggleTheme = () => {
    dispatch(setTheme(theme === "dark" ? "light" : "dark"));
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 lg:px-6">
          <Link className="flex items-center gap-2 text-sm font-semibold tracking-tight" to="/">
            <span className="inline-flex size-7 items-center justify-center rounded-md bg-foreground text-background">
              H
            </span>
            {env.appName}
          </Link>

          <nav className="hidden items-center gap-5 text-sm text-muted-foreground md:flex">
            {navLinks.map((item) => (
              <a key={item} className="transition-colors hover:text-foreground" href="#top">
                {item}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="cursor-pointer rounded-full border border-border/70"
              onClick={toggleTheme}
              aria-label="Tema degistir"
            >
              {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </Button>

            <Button asChild variant="ghost" size="sm" className="cursor-pointer">
              <Link to="/login">Log In</Link>
            </Button>
            <Button asChild size="sm" className="cursor-pointer bg-foreground text-background hover:bg-foreground/90">
              <Link to="/register">Start Deploying</Link>
            </Button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto w-full max-w-6xl px-4 pb-12 pt-14 text-center lg:pt-20">
          <p className="mb-4 inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            The Frontend Cloud for teams shipping fast
          </p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            Build and deploy on the AI Cloud.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-sm leading-6 text-muted-foreground sm:text-base">
            {env.appName} provides developer tools and cloud infrastructure to build, scale, and
            secure faster, more personalized web products.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="cursor-pointer bg-foreground text-background hover:bg-foreground/90">
              <Link to="/register">
                Start Deploying
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="cursor-pointer border-border bg-card hover:bg-muted/60">
              <Link to="/login">Get a Demo</Link>
            </Button>
          </div>

          <div className="mt-10 rounded-2xl border border-border bg-card/85 p-3 shadow-[0_18px_42px_-30px_rgba(0,0,0,0.5)] sm:p-4">
            <div className="rounded-xl border border-border bg-background/75 p-4 text-left">
              <div className="mb-4 flex items-center gap-2 text-xs text-muted-foreground">
                <span className="size-2 rounded-full bg-muted-foreground/40" />
                <span className="size-2 rounded-full bg-muted-foreground/40" />
                <span className="size-2 rounded-full bg-muted-foreground/40" />
                <span className="ml-1">deployment-preview.hubto.app</span>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-border bg-card p-3">
                  <p className="text-[11px] text-muted-foreground">Build Time</p>
                  <p className="mt-1 text-sm font-semibold">40s</p>
                </div>
                <div className="rounded-lg border border-border bg-card p-3">
                  <p className="text-[11px] text-muted-foreground">Global Regions</p>
                  <p className="mt-1 text-sm font-semibold">18</p>
                </div>
                <div className="rounded-lg border border-border bg-card p-3">
                  <p className="text-[11px] text-muted-foreground">Availability</p>
                  <p className="mt-1 text-sm font-semibold">99.99%</p>
                </div>
              </div>

              <pre className="mt-4 overflow-x-auto rounded-lg border border-border bg-black p-3 text-xs text-white dark:bg-black/90">
                <code>{`import { streamText } from "ai"

const result = streamText({
  model: "openai/gpt-5.4",
  prompt: "Why is the sky blue?"
})`}</code>
              </pre>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 pb-14 lg:px-6">
          <div className="rounded-2xl border border-border bg-card px-4 py-4 sm:px-6">
            <p className="mb-3 text-center text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Trusted by product teams
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {logos.map((logo) => (
                <span
                  key={logo}
                  className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 pb-16 lg:px-6">
          <div className="mb-5 flex flex-wrap gap-2">
            {useCases.map((item) => (
              <span key={item} className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
                {item}
              </span>
            ))}
          </div>

          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Your product, delivered.</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Security, speed and AI included so your team can focus on users instead of infra.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {capabilityCards.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="border-border bg-card shadow-none">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Icon className="size-4 text-muted-foreground" />
                      {item.title}
                    </CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 pb-16 lg:px-6">
          <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle>Framework-Defined Infrastructure</CardTitle>
                <CardDescription>From code to infrastructure in one git push.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  HubTo deeply understands your app to provision the right resources and optimize for
                  high-performance workloads.
                </p>
                <div className="flex flex-wrap gap-2">
                  {frameworks.map((framework) => (
                    <span key={framework} className="rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground">
                      {framework}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-4">
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Cloud className="size-4 text-muted-foreground" />
                    Fluid Compute
                  </CardTitle>
                  <CardDescription>A single compute model for every workload.</CardDescription>
                </CardHeader>
              </Card>
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Lock className="size-4 text-muted-foreground" />
                    Platform Security
                  </CardTitle>
                  <CardDescription>DDoS protection, WAF and policy controls by default.</CardDescription>
                </CardHeader>
              </Card>
              <Card className="border-border bg-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <TerminalSquare className="size-4 text-muted-foreground" />
                    AI Gateway
                  </CardTitle>
                  <CardDescription>One endpoint for model routing and observability.</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 pb-20 lg:px-6">
          <Card className="border-border bg-card text-card-foreground">
            <CardHeader>
              <CardTitle>Deploy your first app in seconds.</CardTitle>
              <CardDescription>
                Automatic deploys, previews for every push and global HTTPS by default.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 text-sm sm:grid-cols-2">
                <p className="rounded-lg border border-border bg-background p-3">Deploy from git or CLI</p>
                <p className="rounded-lg border border-border bg-background p-3">Previews for every commit</p>
                <p className="rounded-lg border border-border bg-background p-3">Automatic HTTPS for all domains</p>
                <p className="rounded-lg border border-border bg-background p-3">Framework-aware optimization</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button asChild size="sm" className="cursor-pointer bg-foreground text-background hover:bg-foreground/90">
                  <Link to="/register">Start Deploying</Link>
                </Button>
                <Button asChild variant="outline" size="sm" className="cursor-pointer border-border bg-transparent hover:bg-muted/60">
                  <Link to="/login">Talk to an Expert</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-5 lg:px-6">
          <div className="space-y-2">
            <p className="text-sm font-semibold">{env.appName}</p>
            <p className="text-sm text-muted-foreground">Build and deploy the best web experiences.</p>
          </div>
          {footerColumns.map((column) => (
            <div key={column.title}>
              <p className="mb-2 text-sm font-medium">{column.title}</p>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                {column.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}
