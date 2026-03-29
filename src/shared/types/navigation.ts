import type { ComponentType } from "react";

import type { SystemRole } from "@/shared/types/auth";

export type ComingSoonModuleKey =
  | "logs"
  | "analytics"
  | "speed-insights"
  | "observability"
  | "firewall"
  | "domains"
  | "integrations"
  | "storage"
  | "flags"
  | "support"
  | "settings";

export type OverviewProjectViewMode = "grid" | "list";

export interface SidebarNavItem {
  to: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  placeholder?: boolean;
  moduleKey?: ComingSoonModuleKey;
  requiresRole?: SystemRole;
  badge?: string;
}
