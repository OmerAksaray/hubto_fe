import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import type { ColumnDef } from "@tanstack/react-table";

import { adminUsersApi, type UserAdminResponse } from "@/features/admin-users/api/admin-users-api";
import { DataTable } from "@/shared/ui/data-table";

export default function AdminUsersPage() {
  const usersQuery = useQuery({
    queryKey: ["admin", "users"],
    queryFn: adminUsersApi.listUsers,
  });

  const columns = useMemo<ColumnDef<UserAdminResponse>[]>(
    () => [
      { accessorKey: "username", header: "Kullanici" },
      { accessorKey: "email", header: "E-posta" },
      { accessorKey: "systemRole", header: "Rol" },
      {
        accessorKey: "isActive",
        header: "Durum",
        cell: ({ row }) => (row.original.isActive ? "Aktif" : "Pasif"),
      },
    ],
    [],
  );

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Admin Users</h1>
        <p className="text-sm text-muted-foreground">Sistem kullanicilarini rol ve durum bazinda inceleyin.</p>
      </header>

      {usersQuery.isError ? <p className="text-sm text-destructive">Kullanicilar yuklenemedi.</p> : null}

      <DataTable
        columns={columns}
        data={usersQuery.data ?? []}
        emptyMessage={usersQuery.isLoading ? "Kullanicilar yukleniyor..." : "Kullanici bulunamadi."}
      />
    </section>
  );
}
