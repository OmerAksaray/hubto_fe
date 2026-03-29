import { useQuery } from "@tanstack/react-query";
import { ChevronRight, ShieldCheck, Users } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { organizationsApi } from "@/features/organizations/api/organizations-api";

export default function OrganizationDetailPage() {
  const { organizationSlug } = useParams();

  const organizationQuery = useQuery({
    queryKey: ["organizations", organizationSlug],
    queryFn: () => organizationsApi.getBySlug(organizationSlug ?? ""),
    enabled: Boolean(organizationSlug),
  });

  const membersQuery = useQuery({
    queryKey: ["organizations", organizationSlug, "members"],
    queryFn: () => organizationsApi.getMembers(organizationSlug ?? ""),
    enabled: Boolean(organizationSlug),
  });

  if (!organizationSlug) {
    return <p className="text-sm text-destructive">Organization slug bilgisi bulunamadi.</p>;
  }

  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <p className="flex items-center gap-1 text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
          <Link to="/dashboard" className="hover:text-foreground">
            Overview
          </Link>
          <ChevronRight className="size-3" />
          <Link to="/organizations" className="hover:text-foreground">
            Projects
          </Link>
          <ChevronRight className="size-3" />
          <span>{organizationSlug}</span>
        </p>
        <h1 className="text-2xl font-semibold tracking-tight">
          {organizationQuery.data?.name ?? "Project Detail"}
        </h1>
        <p className="text-sm text-muted-foreground">
          {organizationQuery.data?.description ?? "Bu organization icin aciklama bilgisi bulunmuyor."}
        </p>
      </header>

      <div className="grid gap-4 xl:grid-cols-[minmax(280px,340px)_1fr]">
        <Card className="border-border/70 bg-card/75">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ShieldCheck className="size-4" />
              Project Status
            </CardTitle>
            <CardDescription>Slug: {organizationSlug}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            {organizationQuery.isLoading ? <p>Project ozeti yukleniyor...</p> : null}
            {organizationQuery.isError ? <p className="text-destructive">Project detayi getirilemedi.</p> : null}
            {organizationQuery.data ? (
              <>
                <p>
                  Durum:{" "}
                  <span className="font-semibold text-foreground">
                    {organizationQuery.data.isActive ? "Aktif" : "Pasif"}
                  </span>
                </p>
                <p>Slug URL: {organizationQuery.data.slug}.hubto.app</p>
              </>
            ) : null}
          </CardContent>
        </Card>

        <Card className="border-border/70 bg-card/75">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Users className="size-4" />
              Team Members
            </CardTitle>
            <CardDescription>Organization uyeleri ve rolleri</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {membersQuery.isLoading ? <p className="text-muted-foreground">Uyeler yukleniyor...</p> : null}
            {membersQuery.isError ? <p className="text-destructive">Uyeler getirilemedi.</p> : null}
            {!membersQuery.isLoading && !membersQuery.isError && !(membersQuery.data?.length ?? 0) ? (
              <p className="text-muted-foreground">Bu project icin uye kaydi bulunamadi.</p>
            ) : null}
            {membersQuery.data?.map((member) => (
              <div key={member.userId} className="rounded-xl border border-border/70 bg-background/45 px-3 py-2">
                <p className="font-medium">{member.username}</p>
                <p className="text-xs text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
