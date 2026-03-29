import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Activity,
  AlertTriangle,
  Boxes,
  Grid2X2,
  LayoutList,
  MoreHorizontal,
  Plus,
  Search,
} from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAppSelector } from "@/app/store/hooks";
import { organizationsApi } from "@/features/organizations/api/organizations-api";
import { cn } from "@/lib/utils";
import { formatDateTime } from "@/shared/lib/date";
import type { OverviewProjectViewMode } from "@/shared/types/navigation";

export default function DashboardPage() {
  const locale = useAppSelector((state) => state.preferences.locale);
  const [projectSearch, setProjectSearch] = useState("");
  const [viewMode, setViewMode] = useState<OverviewProjectViewMode>("grid");

  const organizationsQuery = useQuery({
    queryKey: ["organizations", "mine"],
    queryFn: organizationsApi.getMine,
  });

  const filteredProjects = useMemo(() => {
    const source = organizationsQuery.data ?? [];
    const query = projectSearch.trim().toLowerCase();
    if (!query) {
      return source;
    }

    return source.filter(
      (item) =>
        item.name.toLowerCase().includes(query) || item.slug.toLowerCase().includes(query),
    );
  }, [organizationsQuery.data, projectSearch]);

  const totalCount = organizationsQuery.data?.length ?? 0;
  const activeCount = organizationsQuery.data?.filter((item) => item.isActive).length ?? 0;
  const inactiveCount = Math.max(totalCount - activeCount, 0);

  return (
    <section className="space-y-5">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">All Projects</p>
            <h2 className="text-2xl font-semibold tracking-tight">Overview</h2>
          </div>

          <Button asChild size="sm" className="rounded-xl">
            <Link to="/organizations">
              <Plus className="size-4" />
              Add New...
            </Link>
          </Button>
        </div>

        <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={projectSearch}
              onChange={(event) => setProjectSearch(event.target.value)}
              className="h-10 rounded-xl border-border/70 bg-card/70 pl-9"
              placeholder="Search projects..."
              aria-label="Project ara"
            />
          </div>

          <div className="flex gap-2">
            <Button
              type="button"
              variant={viewMode === "grid" ? "secondary" : "outline"}
              size="icon-sm"
              className="rounded-xl"
              onClick={() => setViewMode("grid")}
              aria-label="Grid gorunumu"
            >
              <Grid2X2 className="size-4" />
            </Button>
            <Button
              type="button"
              variant={viewMode === "list" ? "secondary" : "outline"}
              size="icon-sm"
              className="rounded-xl"
              onClick={() => setViewMode("list")}
              aria-label="Liste gorunumu"
            >
              <LayoutList className="size-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="grid gap-4 xl:grid-cols-[minmax(300px,420px)_1fr]">
        <div className="space-y-4">
          <Card className="border-border/70 bg-card/70">
            <CardHeader className="pb-4">
              <CardTitle className="text-base">Usage</CardTitle>
              <CardDescription>Last 30 days</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center justify-between rounded-xl border border-border/70 bg-background/45 px-3 py-2">
                <span className="text-muted-foreground">Toplam Projects</span>
                <span className="font-semibold">{totalCount}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border/70 bg-background/45 px-3 py-2">
                <span className="text-muted-foreground">Aktif Projects</span>
                <span className="font-semibold">{activeCount}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border/70 bg-background/45 px-3 py-2">
                <span className="text-muted-foreground">Pasif Projects</span>
                <span className="font-semibold">{inactiveCount}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border/70 bg-background/45 px-3 py-2">
                <span className="text-muted-foreground">Son Kontrol</span>
                <span className="font-semibold">{formatDateTime(new Date(), locale)}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/70 bg-card/70">
            <CardHeader className="pb-4">
              <CardTitle className="text-base">Alerts</CardTitle>
              <CardDescription>Get alerted for anomalies</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">
                Projelerinizde performans ve aktiflik anomalilerini takip etmek icin alert workflow acin.
              </p>
              <Button asChild variant="outline" size="sm" className="rounded-xl">
                <Link to="/coming-soon/observability">
                  <AlertTriangle className="size-4" />
                  Observability Plus
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border/70 bg-card/70">
            <CardHeader className="pb-4">
              <CardTitle className="text-base">Recent Previews</CardTitle>
              <CardDescription>Recently visited previews</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2 rounded-xl border border-dashed border-border/70 bg-background/30 px-3 py-2">
                <Activity className="size-4 text-primary" />
                <span>Preview loglari yakinda burada gorunecek.</span>
              </div>
              <Button asChild variant="ghost" size="sm" className="rounded-xl border border-border/70">
                <Link to="/coming-soon/logs">Preview ekranina git</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold">Projects</h3>
            <p className="text-xs text-muted-foreground">{filteredProjects.length} sonuc</p>
          </div>

          {organizationsQuery.isLoading ? (
            <Card className="border-border/70 bg-card/70">
              <CardContent className="pt-6 text-sm text-muted-foreground">Projects yukleniyor...</CardContent>
            </Card>
          ) : null}

          {organizationsQuery.isError ? (
            <Card className="border-destructive/50 bg-card/70">
              <CardContent className="pt-6 text-sm text-destructive">
                Projects listesi yuklenirken hata olustu.
              </CardContent>
            </Card>
          ) : null}

          {!organizationsQuery.isLoading && !organizationsQuery.isError && !filteredProjects.length ? (
            <Card className="border-border/70 bg-card/70">
              <CardContent className="space-y-2 pt-6 text-sm text-muted-foreground">
                <p>Aramaniza uygun project bulunamadi.</p>
                <Button asChild variant="outline" size="sm" className="rounded-xl">
                  <Link to="/organizations">Tum projects'i gor</Link>
                </Button>
              </CardContent>
            </Card>
          ) : null}

          {!organizationsQuery.isLoading && !organizationsQuery.isError ? (
            <div className={viewMode === "grid" ? "grid gap-3 md:grid-cols-2" : "space-y-3"}>
              {filteredProjects.map((project) => (
                <article key={project.id} className="rounded-2xl border border-border/70 bg-card/75 p-4">
                  <div className="mb-3 flex items-start justify-between gap-2">
                    <div className="min-w-0 space-y-1">
                      <p className="truncate text-sm font-semibold">{project.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{project.slug}.hubto.app</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "rounded-md border px-1.5 py-0.5 text-[10px] font-medium",
                          project.isActive
                            ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"
                            : "border-border/70 bg-background/50 text-muted-foreground",
                        )}
                      >
                        {project.isActive ? "Aktif" : "Pasif"}
                      </span>
                      <button
                        type="button"
                        className="rounded-lg border border-border/70 bg-background/45 p-1 text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
                        aria-label={`${project.name} secenekleri`}
                      >
                        <MoreHorizontal className="size-4" />
                      </button>
                    </div>
                  </div>

                  <p className="min-h-10 text-sm text-muted-foreground">
                    {project.description ?? "Bu proje icin aciklama eklenmemis."}
                  </p>

                  <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      {project.createdAt ? formatDateTime(project.createdAt, locale) : "Tarih bilgisi yok"}
                    </span>
                    <Button asChild variant="ghost" size="sm" className="h-7 rounded-lg border border-border/70 px-2 text-xs">
                      <Link to={`/organizations/${project.slug}`}>Detay</Link>
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          ) : null}

          <Card className="border-border/70 bg-card/70">
            <CardContent className="flex items-center gap-2 pt-6 text-sm text-muted-foreground">
              <Boxes className="size-4 text-primary" />
              Organizations backend kontrati projects gorunumu icin yeniden kullaniliyor.
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
