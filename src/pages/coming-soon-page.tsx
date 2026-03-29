import { ArrowRight, Construction, Sparkles } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { ComingSoonModuleKey } from "@/shared/types/navigation";

interface ComingSoonConfig {
  title: string;
  description: string;
  bullets: string[];
}

const moduleConfig: Record<ComingSoonModuleKey, ComingSoonConfig> = {
  logs: {
    title: "Logs",
    description: "Gercek zamanli request, deployment ve runtime log akisi.",
    bullets: ["Servis bazli filtre", "Error trace gruplama", "Log retention politikalari"],
  },
  analytics: {
    title: "Analytics",
    description: "Projelerinizin trafik ve performans trendlerini tek panelden izleyin.",
    bullets: ["Ziyaret ve endpoint kirilimlari", "Conversion ve funnel gorunumu", "Karsilastirmali tarih analizi"],
  },
  "speed-insights": {
    title: "Speed Insights",
    description: "Sayfa acilis hizi ve kullanici deneyimi metrikleri.",
    bullets: ["Core Web Vitals", "Bolgesel gecikme analizi", "Optimizasyon onerileri"],
  },
  observability: {
    title: "Observability",
    description: "Uygulama sagligi, alarm ve olay takibi.",
    bullets: ["Health check panosu", "Anomali bazli alarm", "SLO takibi"],
  },
  firewall: {
    title: "Firewall",
    description: "IP, bot ve tehdit politikalarini yonetin.",
    bullets: ["IP allow/deny list", "Rate limit profilleri", "Kural simulasyonu"],
  },
  domains: {
    title: "Domains",
    description: "Custom domain baglanti, SSL ve DNS durum yonetimi.",
    bullets: ["DNS dogrulama akisi", "Sertifika durumu", "Subdomain yonetimi"],
  },
  integrations: {
    title: "Integrations",
    description: "Git provider, bildirim ve is akislarini baglayin.",
    bullets: ["GitHub ve GitLab baglantisi", "Webhook endpoint yonetimi", "Third-party plugin pazari"],
  },
  storage: {
    title: "Storage",
    description: "Object storage kullanim, bucket ve izin yonetimi.",
    bullets: ["Bucket bazli kota", "Access policy tanimlari", "Object lifecycle kurallari"],
  },
  flags: {
    title: "Flags",
    description: "Feature flag ile kontrollu yayin ve rollout yonetimi.",
    bullets: ["Ortam bazli flag", "Yuzdelik rollout", "Audit timeline"],
  },
  support: {
    title: "Support",
    description: "Teknik destek, ticket ve SLA takibi.",
    bullets: ["Oncelik bazli ticket", "SLA ihlal alarmlari", "Destek gecmisi"],
  },
  settings: {
    title: "Settings",
    description: "Workspace genel ayarlari ve ekip politikalarini yonetin.",
    bullets: ["Workspace tercihleri", "Rol/izin policy", "Bildirim konfigurasyonu"],
  },
};

export default function ComingSoonPage() {
  const { moduleKey } = useParams();
  const typedModuleKey = moduleKey as ComingSoonModuleKey | undefined;
  const config = typedModuleKey ? moduleConfig[typedModuleKey] : undefined;

  if (!config) {
    return (
      <section className="space-y-6">
        <header className="space-y-2">
          <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
            Overview / Modules
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">Modul bulunamadi</h1>
          <p className="text-sm text-muted-foreground">
            Bu ekran gecersiz bir modul anahtarina yonlendirildi.
          </p>
        </header>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
          Overview / {config.title}
        </p>
        <h1 className="text-2xl font-semibold tracking-tight">{config.title} yakinda</h1>
        <p className="text-sm text-muted-foreground">{config.description}</p>
      </header>

      <Card className="border-border/70 bg-card/75">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Construction className="size-4" />
            Yol Haritasi
          </CardTitle>
          <CardDescription>Bu modul bir sonraki iterasyonda acilacak.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <ul className="space-y-2 text-sm text-muted-foreground">
            {config.bullets.map((bullet) => (
              <li key={bullet} className="flex items-center gap-2 rounded-xl border border-border/60 bg-background/40 px-3 py-2">
                <Sparkles className="size-3.5 text-primary" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            <Link
              className="inline-flex items-center gap-1 rounded-xl border border-border/70 bg-background/60 px-3 py-2 text-sm font-medium transition-colors hover:bg-muted/60"
              to="/dashboard"
            >
              Overview'e don
            </Link>
            <Link
              className="inline-flex items-center gap-1 rounded-xl border border-border/70 bg-background/60 px-3 py-2 text-sm font-medium transition-colors hover:bg-muted/60"
              to="/organizations"
            >
              Projects'i ac
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
