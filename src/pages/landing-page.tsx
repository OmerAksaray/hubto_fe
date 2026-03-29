import {
  ArrowRight,
  Bot,
  Cloud,
  Cpu,
  Gauge,
  Globe,
  Layers,
  Lock,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  TerminalSquare,
  Workflow,
} from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { setTheme } from "@/app/store/slices/preferences-slice";
import { env } from "@/shared/config/env";

interface SectionLink {
  label: string;
  href: string;
}

interface CapabilityItem {
  title: string;
  description: string;
  icon: typeof Bot;
}

interface ProviderMetric {
  name: string;
  latency: string;
  uptime: string;
}

interface IntegrationItem {
  name: string;
  tone: string;
}

interface FooterColumn {
  title: string;
  items: string[];
}

const navLinks: SectionLink[] = [
  { label: "Products", href: "#products" },
  { label: "Solutions", href: "#solutions" },
  { label: "Resources", href: "#resources" },
  { label: "Enterprise", href: "#enterprise" },
];

const trustedBy = ["runway", "LEONARDO.AI", "Perplexity", "HashiCorp", "Ramp", "Parachute"] as const;

const capabilityItems: CapabilityItem[] = [
  {
    title: "Agents",
    description: "Run multi-step workflows with policy-aware automation and reliable retries.",
    icon: Bot,
  },
  {
    title: "AI Apps",
    description: "Ship personalized experiences with model routing and token-level visibility.",
    icon: Sparkles,
  },
  {
    title: "Web Apps",
    description: "Deliver fast interfaces with instant preview URLs and edge-native runtime.",
    icon: Gauge,
  },
  {
    title: "Composable Commerce",
    description: "Coordinate storefront, checkout, and inventory pipelines in one platform.",
    icon: Layers,
  },
  {
    title: "Multi-tenant Platform",
    description: "Scale org-level isolation and usage controls without re-architecting apps.",
    icon: Workflow,
  },
  {
    title: "Security",
    description: "Protect every request with built-in WAF, bot controls, and audit trails.",
    icon: ShieldCheck,
  },
];

const providerMetrics: ProviderMetric[] = [
  { name: "Claude Sonnet", latency: "1.9s", uptime: "99.98%" },
  { name: "Gemini Flash", latency: "2.2s", uptime: "99.95%" },
  { name: "GPT-4.1", latency: "2.0s", uptime: "99.97%" },
  { name: "DeepSeek V3", latency: "2.4s", uptime: "99.92%" },
  { name: "Llama 4", latency: "2.7s", uptime: "99.90%" },
];

const integrations: IntegrationItem[] = [
  { name: "Next.js", tone: "from-cyan-500/30 to-cyan-400/5" },
  { name: "SvelteKit", tone: "from-orange-500/25 to-orange-400/5" },
  { name: "Nuxt", tone: "from-emerald-500/25 to-emerald-400/5" },
  { name: "Astro", tone: "from-violet-500/25 to-violet-400/5" },
  { name: "Python", tone: "from-amber-500/25 to-amber-400/5" },
  { name: "Go", tone: "from-sky-500/25 to-sky-400/5" },
];

const footerColumns: FooterColumn[] = [
  { title: "Products", items: ["AI Gateway", "Observability", "Edge Runtime", "Storage"] },
  { title: "Resources", items: ["Docs", "Guides", "Templates", "Changelog"] },
  { title: "Company", items: ["About", "Careers", "Blog", "Contact"] },
  { title: "Legal", items: ["Privacy", "Terms", "Security", "DPA"] },
  { title: "Social", items: ["GitHub", "X", "LinkedIn", "YouTube"] },
];

export default function LandingPage() {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.preferences.theme);

  const toggleTheme = () => {
    dispatch(setTheme(theme === "dark" ? "light" : "dark"));
  };

  return (
    <div className="landing-root min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 w-full max-w-[1200px] items-center justify-between px-4 sm:px-6">
          <Link className="inline-flex items-center gap-2 text-sm font-semibold" to="/">
            <span className="inline-flex size-5 items-center justify-center rounded-sm bg-foreground text-[10px] font-bold text-background">
              H
            </span>
            <span>{env.appName}</span>
          </Link>

          <nav className="hidden items-center gap-5 text-xs text-muted-foreground md:flex">
            {navLinks.map((item) => (
              <a key={item.label} href={item.href} className="transition-colors hover:text-foreground">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="rounded-full border border-border/70"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </Button>
            <Button asChild variant="ghost" size="sm" className="rounded-full border border-border/70">
              <Link to="/login">Login</Link>
            </Button>
            <Button asChild size="sm" className="rounded-full">
              <Link to="/register">Start Deploying</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section id="top" className="landing-section-border">
          <div className="mx-auto w-full max-w-[1200px] px-4 pb-12 pt-10 sm:px-6 sm:pt-14">
            <div className="landing-reveal landing-delay-0 mx-auto max-w-3xl text-center">
              <p className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/70 px-3 py-1 text-[11px] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                New: AI Gateway Insights + Enterprise Runtime
              </p>
              <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
                Build and deploy on the AI Cloud.
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
                Unified workflows for developers building high-performance web products and agentic
                systems.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Button asChild size="lg" className="rounded-full px-5">
                  <Link to="/register">
                    Start Deploying
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full px-5">
                  <Link to="/login">Get a Demo</Link>
                </Button>
              </div>
            </div>

            <div className="landing-reveal landing-delay-1 mt-10 rounded-3xl border border-border/70 bg-card/60 p-3">
              <div className="landing-hero-canvas rounded-[22px] border border-border/70 p-4 sm:p-8">
                <div className="mx-auto max-w-xl text-center">
                  <p className="text-xs text-muted-foreground">From commit to global edge delivery.</p>
                  <p className="mt-1 text-sm font-medium">Infrastructure and AI inference in one control plane.</p>
                </div>
                <div className="landing-prism-wrap mt-7">
                  <div className="landing-prism" />
                </div>
                <div className="mt-7 grid gap-2 text-xs text-muted-foreground sm:grid-cols-3">
                  <div className="rounded-xl border border-border/70 bg-background/40 px-3 py-2">Build time: 40s</div>
                  <div className="rounded-xl border border-border/70 bg-background/40 px-3 py-2">Regions: 18</div>
                  <div className="rounded-xl border border-border/70 bg-background/40 px-3 py-2">Availability: 99.99%</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="enterprise" className="landing-section-border">
          <div className="mx-auto grid w-full max-w-[1200px] gap-5 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="landing-reveal landing-delay-0 rounded-3xl border border-border/70 bg-card/55 p-6">
              <p className="text-xl font-semibold leading-tight text-balance">
                runway build times went from 7m to 40s. LEONARDO.AI saw a 95% reduction in page load times.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {trustedBy.map((company) => (
                  <span
                    key={company}
                    className="rounded-full border border-border/70 bg-background/50 px-2.5 py-1 text-[11px] text-muted-foreground"
                  >
                    {company}
                  </span>
                ))}
              </div>
            </div>

            <div className="landing-reveal landing-delay-1 rounded-3xl border border-border/70 bg-card/55 p-6">
              <p className="text-xs text-muted-foreground">Customer quote</p>
              <p className="mt-3 text-sm text-muted-foreground">
                "HubTo gave us one pane of glass for deploys, model routing, and observability.
                Our infra team now ships weekly changes with confidence."
              </p>
              <p className="mt-5 text-sm font-medium">Platform Engineering Lead</p>
              <Button asChild size="sm" variant="outline" className="mt-6 rounded-full">
                <Link to="/register">Read case study</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="products" className="landing-section-border">
          <div className="mx-auto w-full max-w-[1200px] px-4 py-12 sm:px-6">
            <div className="landing-reveal landing-delay-0 mb-7 max-w-2xl">
              <p className="text-xs text-muted-foreground">Your product, delivered.</p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Build faster with platform-native capabilities.
              </h2>
            </div>

            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {capabilityItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Card key={item.title} className={`landing-reveal landing-delay-${Math.min(index + 1, 3)} border-border/70 bg-card/55`}>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-base">
                        <Icon className="size-4 text-primary" />
                        {item.title}
                      </CardTitle>
                      <CardDescription>{item.description}</CardDescription>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="solutions" className="landing-section-border">
          <div className="mx-auto grid w-full max-w-[1200px] gap-4 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1fr]">
            <Card className="landing-reveal landing-delay-0 border-border/70 bg-card/55">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cloud className="size-4 text-primary" />
                  A compute model for all workloads.
                </CardTitle>
                <CardDescription>With active CPU pricing and policy controls.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>
                  From edge functions to heavyweight inference jobs, HubTo adapts provisioning to
                  app topology and traffic profile.
                </p>
                <div className="rounded-2xl border border-border/70 bg-background/45 p-3">
                  <p>Inference autoscale, global cache, workload-aware orchestration.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="landing-reveal landing-delay-1 border-border/70 bg-card/55">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="size-4 text-primary" />
                  Security by default.
                </CardTitle>
                <CardDescription>WAF, bot mitigation, and compliance-ready audit logs.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>
                  Ship with least-privilege keys, per-tenant controls, and observable policy events.
                </p>
                <div className="rounded-2xl border border-border/70 bg-background/45 p-3">
                  <p>SOC2-friendly workflows with deployment gates and rollback safety.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="landing-section-border">
          <div className="mx-auto w-full max-w-[1200px] px-4 py-12 sm:px-6">
            <div className="landing-reveal landing-delay-0 mx-auto max-w-3xl text-center">
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl">
                Deploy once, deliver everywhere.
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Global rollouts with consistent latency and real-time network visibility.
              </p>
            </div>

            <div className="landing-reveal landing-delay-1 mt-8 rounded-3xl border border-border/70 bg-card/45 p-4 sm:p-8">
              <div className="landing-dome">
                <svg viewBox="0 0 900 420" className="h-full w-full" role="img" aria-label="Global edge distribution map">
                  <defs>
                    <linearGradient id="domeStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>
                  <path d="M40 340 Q450 40 860 340" fill="none" stroke="url(#domeStroke)" strokeWidth="2" />
                  <path d="M120 340 Q450 80 780 340" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="4 5" />
                  <path d="M210 340 Q450 120 690 340" fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="4 5" />
                  <line x1="40" y1="340" x2="860" y2="340" stroke="#334155" strokeWidth="1" />
                  {[120, 290, 450, 610, 780].map((x) => (
                    <g key={x}>
                      <circle cx={x} cy={340} r={8} fill="#020617" stroke="#1e293b" />
                      <circle cx={x} cy={340} r={3} fill="#38bdf8" />
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </section>

        <section id="resources" className="landing-section-border">
          <div className="mx-auto grid w-full max-w-[1200px] gap-4 px-4 py-12 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
            <Card className="landing-reveal landing-delay-0 border-border/70 bg-card/55">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TerminalSquare className="size-4 text-primary" />
                  The AI Gateway for developers.
                </CardTitle>
                <CardDescription>Access multiple models with one integration layer.</CardDescription>
              </CardHeader>
              <CardContent>
                <pre className="overflow-x-auto rounded-2xl border border-border/70 bg-[#06090f] p-4 text-xs text-slate-200">
                  <code>{`import { streamText } from "ai"

const result = streamText({
  model: "hubto/gateway-auto",
  prompt: "Summarize this release note in 5 bullets."
})`}</code>
                </pre>
              </CardContent>
            </Card>

            <Card className="landing-reveal landing-delay-1 border-border/70 bg-card/55">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Cpu className="size-4 text-primary" />
                  Provider performance
                </CardTitle>
                <CardDescription>Live latency and uptime snapshots</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {providerMetrics.map((provider) => (
                  <div
                    key={provider.name}
                    className="flex items-center justify-between rounded-xl border border-border/70 bg-background/45 px-3 py-2 text-xs"
                  >
                    <span className="font-medium">{provider.name}</span>
                    <span className="text-muted-foreground">{provider.latency}</span>
                    <span className="text-emerald-400">{provider.uptime}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="landing-section-border">
          <div className="mx-auto grid w-full max-w-[1200px] gap-6 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="landing-reveal landing-delay-0">
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                Deploy your first app in seconds.
              </h2>
              <p className="mt-3 max-w-sm text-sm text-muted-foreground">
                Connect your repo or push from CLI. Every commit gets an isolated preview and global
                HTTPS by default.
              </p>
              <Button asChild size="lg" className="mt-8 rounded-full px-6">
                <Link to="/register">
                  Start Deploying
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {integrations.map((integration, index) => (
                <div
                  key={integration.name}
                  className={`landing-reveal landing-delay-${Math.min(index + 1, 3)} rounded-2xl border border-border/70 bg-gradient-to-br ${integration.tone} p-[1px]`}
                >
                  <div className="rounded-[15px] bg-card/85 px-4 py-5">
                    <p className="text-sm font-medium">{integration.name}</p>
                    <p className="mt-2 text-xs text-muted-foreground">Framework-native deployment profile</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="landing-section-border border-b-0">
        <div className="mx-auto w-full max-w-[1200px] px-4 pb-10 pt-12 sm:px-6">
          <div className="mb-8 flex flex-col items-start justify-between gap-3 border-b border-border/70 pb-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold">{env.appName}</p>
              <p className="text-xs text-muted-foreground">Build and deploy the best web products, globally.</p>
            </div>
            <Button asChild variant="outline" size="sm" className="rounded-full">
              <Link to="/login">
                <Globe className="size-4" />
                Open dashboard
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-6 text-sm sm:grid-cols-3 lg:grid-cols-6">
            {footerColumns.map((column) => (
              <div key={column.title} className="space-y-2">
                <p className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                  {column.title}
                </p>
                <ul className="space-y-1.5 text-muted-foreground">
                  {column.items.map((item) => (
                    <li key={item}>
                      <a href="#top" className="transition-colors hover:text-foreground">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
