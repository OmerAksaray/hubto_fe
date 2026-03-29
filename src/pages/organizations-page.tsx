import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, FolderKanban, Search } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { organizationsApi } from "@/features/organizations/api/organizations-api";
import { formatDateTime } from "@/shared/lib/date";

export default function OrganizationsPage() {
  const [search, setSearch] = useState("");

  const organizationsQuery = useQuery({
    queryKey: ["organizations", "mine"],
    queryFn: organizationsApi.getMine,
  });

  const filteredOrganizations = useMemo(() => {
    const source = organizationsQuery.data ?? [];
    const query = search.trim().toLowerCase();
    if (!query) {
      return source;
    }

    return source.filter(
      (organization) =>
        organization.name.toLowerCase().includes(query) ||
        organization.slug.toLowerCase().includes(query),
    );
  }, [organizationsQuery.data, search]);

  return (
    <section className="space-y-5">
      <header className="space-y-2">
        <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
          Overview / Projects
        </p>
        <h1 className="text-2xl font-semibold tracking-tight">Projects Management</h1>
        <p className="text-sm text-muted-foreground">
          Workspace icindeki organization kayitlarini project gibi yonetin.
        </p>
      </header>

      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="h-10 rounded-xl border-border/70 bg-card/65 pl-9"
          placeholder="Project ara..."
          aria-label="Project ara"
        />
      </div>

      {organizationsQuery.isLoading ? <p className="text-sm text-muted-foreground">Projects yukleniyor...</p> : null}

      {organizationsQuery.isError ? (
        <p className="text-sm text-destructive">Projects listesi yuklenirken bir hata olustu.</p>
      ) : null}

      {!organizationsQuery.isLoading && !organizationsQuery.isError && !filteredOrganizations.length ? (
        <Card className="border-border/70 bg-card/75">
          <CardContent className="pt-6 text-sm text-muted-foreground">Aramaniza uygun project bulunamadi.</CardContent>
        </Card>
      ) : null}

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {filteredOrganizations.map((organization) => (
          <Card key={organization.id} className="border-border/70 bg-card/75">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <FolderKanban className="size-4" />
                {organization.name}
              </CardTitle>
              <CardDescription>{organization.slug}.hubto.app</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p className="min-h-10">{organization.description ?? "Aciklama girilmemis."}</p>
              <p className="text-xs">Olusturma: {organization.createdAt ? formatDateTime(organization.createdAt, "tr") : "Yok"}</p>
              <Button asChild variant="outline" size="sm" className="rounded-xl">
                <Link to={`/organizations/${organization.slug}`}>
                  Project detayina git
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
