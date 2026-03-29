import type { SystemRole } from "@/shared/types/auth";

export interface RouteMeta {
  requiresAuth?: boolean;
  requiredRole?: SystemRole;
}
