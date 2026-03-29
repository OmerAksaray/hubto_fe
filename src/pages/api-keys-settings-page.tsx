import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import type { ColumnDef } from "@tanstack/react-table";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { apiKeysApi, type ApiKeyResponse } from "@/features/api-keys/api/api-keys-api";
import { formatDateTime } from "@/shared/lib/date";
import { DataTable } from "@/shared/ui/data-table";

export default function ApiKeysSettingsPage() {
  const keysQuery = useQuery({
    queryKey: ["api-keys", "list"],
    queryFn: apiKeysApi.listKeys,
  });

  const columns = useMemo<ColumnDef<ApiKeyResponse>[]>(
    () => [
      { accessorKey: "label", header: "Etiket" },
      { accessorKey: "organizationId", header: "Organization ID" },
      {
        accessorKey: "expiresAt",
        header: "Bitis",
        cell: ({ row }) =>
          row.original.expiresAt ? formatDateTime(row.original.expiresAt, "tr") : "Suresiz",
      },
      {
        accessorKey: "isActive",
        header: "Durum",
        cell: ({ row }) => (row.original.isActive === false ? "Pasif" : "Aktif"),
      },
    ],
    [],
  );

  return (
    <section className="space-y-6">
      <header className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">API Keys</h1>
          <p className="text-sm text-muted-foreground">API anahtarlarinizi buradan yonetebilirsiniz.</p>
        </div>
        <Button asChild>
          <Link to="/settings/api-keys/new">Yeni API Key</Link>
        </Button>
      </header>

      {keysQuery.isError ? <p className="text-sm text-destructive">API key listesi alinamadi.</p> : null}

      <DataTable
        columns={columns}
        data={keysQuery.data ?? []}
        emptyMessage={keysQuery.isLoading ? "API key listesi yukleniyor..." : "API key bulunamadi."}
      />
    </section>
  );
}
