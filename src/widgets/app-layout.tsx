import { useMemo, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import {
  BarChart3,
  Boxes,
  Database,
  Eye,
  FileText,
  Flag,
  FolderKanban,
  Gauge,
  Globe,
  KeyRound,
  LifeBuoy,
  LogOut,
  Menu,
  Moon,
  Plug,
  Search,
  Settings2,
  Shield,
  Sun,
  UserCircle2,
  X,
} from "lucide-react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { queryClient } from "@/app/providers/query-client";
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { setUnauthenticated } from "@/app/store/slices/auth-slice";
import { setTheme } from "@/app/store/slices/preferences-slice";
import { authService } from "@/features/auth/api/auth-service";
import { cn } from "@/lib/utils";
import type { SidebarNavItem } from "@/shared/types/navigation";

const activeNavItems: SidebarNavItem[] = [
  {
    to: "/dashboard",
    label: "Overview",
    icon: Boxes,
  },
  {
    to: "/organizations",
    label: "Projects",
    icon: FolderKanban,
  },
  {
    to: "/settings/profile",
    label: "Profile",
    icon: UserCircle2,
  },
  {
    to: "/settings/api-keys",
    label: "API Keys",
    icon: KeyRound,
  },
  {
    to: "/admin/users",
    label: "Admin Users",
    icon: Shield,
    requiresRole: "Admin",
  },
];

const passiveNavItems: SidebarNavItem[] = [
  { to: "/coming-soon/logs", label: "Logs", icon: FileText, placeholder: true, moduleKey: "logs", badge: "Yakinda" },
  {
    to: "/coming-soon/analytics",
    label: "Analytics",
    icon: BarChart3,
    placeholder: true,
    moduleKey: "analytics",
    badge: "Yakinda",
  },
  {
    to: "/coming-soon/speed-insights",
    label: "Speed Insights",
    icon: Gauge,
    placeholder: true,
    moduleKey: "speed-insights",
    badge: "Yakinda",
  },
  {
    to: "/coming-soon/observability",
    label: "Observability",
    icon: Eye,
    placeholder: true,
    moduleKey: "observability",
    badge: "Yakinda",
  },
  {
    to: "/coming-soon/firewall",
    label: "Firewall",
    icon: Shield,
    placeholder: true,
    moduleKey: "firewall",
    badge: "Yakinda",
  },
  {
    to: "/coming-soon/domains",
    label: "Domains",
    icon: Globe,
    placeholder: true,
    moduleKey: "domains",
    badge: "Yakinda",
  },
  {
    to: "/coming-soon/integrations",
    label: "Integrations",
    icon: Plug,
    placeholder: true,
    moduleKey: "integrations",
    badge: "Yakinda",
  },
  {
    to: "/coming-soon/storage",
    label: "Storage",
    icon: Database,
    placeholder: true,
    moduleKey: "storage",
    badge: "Yakinda",
  },
  { to: "/coming-soon/flags", label: "Flags", icon: Flag, placeholder: true, moduleKey: "flags", badge: "Yakinda" },
  {
    to: "/coming-soon/support",
    label: "Support",
    icon: LifeBuoy,
    placeholder: true,
    moduleKey: "support",
    badge: "Yakinda",
  },
  {
    to: "/coming-soon/settings",
    label: "Settings",
    icon: Settings2,
    placeholder: true,
    moduleKey: "settings",
    badge: "Yakinda",
  },
];

const resolveUserInitials = (username?: string | null): string => {
  if (!username) {
    return "U";
  }

  const [firstPart = "", secondPart = ""] = username.split(" ");
  const first = firstPart.charAt(0);
  const second = secondPart.charAt(0);
  return `${first}${second}`.toUpperCase() || username.charAt(0).toUpperCase();
};

export function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const theme = useAppSelector((state) => state.preferences.theme);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [navSearch, setNavSearch] = useState("");

  const logoutMutation = useMutation({
    mutationFn: () => authService.revokeSession(),
    onSettled: async () => {
      dispatch(setUnauthenticated());
      queryClient.clear();
      await navigate("/login", { replace: true });
    },
  });

  const normalizedQuery = navSearch.trim().toLowerCase();
  const visibleActiveItems = useMemo(
    () =>
      activeNavItems
        .filter((item) => !item.requiresRole || item.requiresRole === user?.systemRole)
        .filter((item) => !normalizedQuery || item.label.toLowerCase().includes(normalizedQuery)),
    [normalizedQuery, user?.systemRole],
  );

  const visiblePassiveItems = useMemo(
    () => passiveNavItems.filter((item) => !normalizedQuery || item.label.toLowerCase().includes(normalizedQuery)),
    [normalizedQuery],
  );

  const currentPageTitle = useMemo(() => {
    const allNavItems = [...visibleActiveItems, ...passiveNavItems];
    const matched = allNavItems.find((item) =>
      item.to === "/dashboard" ? location.pathname === item.to : location.pathname.startsWith(item.to),
    );
    return matched?.label ?? "Overview";
  }, [location.pathname, visibleActiveItems]);

  const userInitials = resolveUserInitials(user?.username);

  return (
    <div className="app-shell min-h-screen bg-background text-foreground">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-border/70 bg-card/95 p-3 backdrop-blur-xl transition-transform duration-300 lg:translate-x-0",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="space-y-3 rounded-2xl border border-border/70 bg-background/45 p-3">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary/20 text-sm font-semibold text-primary">
              {userInitials}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{user?.username ?? "Kullanici"}</p>
              <p className="truncate text-xs text-muted-foreground">{user?.systemRole ?? "Member"} Workspace</p>
            </div>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={navSearch}
              onChange={(event) => setNavSearch(event.target.value)}
              className="h-9 rounded-xl border-border/70 bg-background/65 pr-11 pl-9"
              placeholder="Find..."
              aria-label="Menu aramasi"
            />
            <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 rounded-md border border-border/80 px-1.5 py-0.5 text-[10px] text-muted-foreground">
              F
            </span>
          </div>
        </div>

        <div className="mt-3 flex-1 overflow-y-auto pr-1">
          <div className="space-y-2">
            <p className="px-2 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">Core</p>
            <nav className="space-y-1">
              {visibleActiveItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setIsSidebarOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition-all",
                        isActive
                          ? "border-primary/40 bg-primary/15 text-foreground"
                          : "border-transparent text-muted-foreground hover:border-border/80 hover:bg-background/55 hover:text-foreground",
                      )
                    }
                  >
                    <Icon className="size-4" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
              {!visibleActiveItems.length ? (
                <p className="px-2 py-2 text-xs text-muted-foreground">Aramaya uygun aktif menu bulunamadi.</p>
              ) : null}
            </nav>
          </div>

          <div className="mt-4 space-y-2 border-t border-border/70 pt-4">
            <p className="px-2 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">Modules</p>
            <nav className="space-y-1">
              {visiblePassiveItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setIsSidebarOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center justify-between rounded-xl border px-3 py-2 text-sm transition-all",
                        isActive
                          ? "border-primary/35 bg-primary/12 text-foreground"
                          : "border-transparent text-muted-foreground hover:border-border/80 hover:bg-background/55 hover:text-foreground",
                      )
                    }
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="size-4" />
                      {item.label}
                    </span>
                    {item.badge ? (
                      <span className="rounded-md border border-border/70 bg-background/70 px-1.5 py-0.5 text-[10px]">
                        {item.badge}
                      </span>
                    ) : null}
                  </NavLink>
                );
              })}
              {!visiblePassiveItems.length ? (
                <p className="px-2 py-2 text-xs text-muted-foreground">Aramaya uygun pasif modul bulunamadi.</p>
              ) : null}
            </nav>
          </div>
        </div>

        <div className="mt-3 rounded-2xl border border-border/70 bg-background/45 p-3">
          <div className="mb-3 flex items-center gap-3">
            {user?.profileImageUrl ? (
              <img
                src={user.profileImageUrl}
                alt="Kullanici avatar"
                className="size-9 rounded-full border border-border/70 object-cover"
              />
            ) : (
              <div className="flex size-9 items-center justify-center rounded-full border border-border/70 bg-background/70 text-xs font-semibold">
                {userInitials}
              </div>
            )}
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{user?.username ?? "Kullanici"}</p>
              <p className="truncate text-xs text-muted-foreground">{user?.email ?? "user@local.dev"}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 rounded-lg border border-border/65 bg-background/70"
              onClick={() => dispatch(setTheme(theme === "dark" ? "light" : "dark"))}
            >
              {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </Button>
            <Button asChild type="button" variant="ghost" size="sm" className="h-8 rounded-lg border border-border/65 bg-background/70">
              <Link to="/settings/profile" onClick={() => setIsSidebarOpen(false)}>
                Profil
              </Link>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 rounded-lg border border-border/65 bg-background/70"
              onClick={() => logoutMutation.mutate()}
              disabled={logoutMutation.isPending}
            >
              <LogOut className="size-4" />
            </Button>
          </div>
        </div>
      </aside>

      {isSidebarOpen ? (
        <button
          type="button"
          aria-label="Sidebar kapat"
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      ) : null}

      <div className="min-h-screen lg:pl-[280px]">
        <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-xl">
          <div className="mx-auto flex h-16 w-full max-w-[1500px] items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="rounded-xl border border-border/70 lg:hidden"
                onClick={() => setIsSidebarOpen((prev) => !prev)}
                aria-label="Sidebar ac/kapat"
              >
                {isSidebarOpen ? <X className="size-4" /> : <Menu className="size-4" />}
              </Button>
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] text-muted-foreground uppercase">Overview</p>
                <h1 className="text-base font-semibold">{currentPageTitle}</h1>
              </div>
            </div>

            <p className="hidden text-xs text-muted-foreground sm:block">HubTo Developer Platform</p>
          </div>
        </header>

        <main className="px-4 py-5 sm:px-6 lg:px-8 lg:py-6">
          <div className="mx-auto w-full max-w-[1500px]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
