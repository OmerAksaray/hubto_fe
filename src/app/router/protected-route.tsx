import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

import { useAppSelector } from "@/app/store/hooks";
import type { RouteMeta } from "@/app/router/route-meta";

interface ProtectedRouteProps {
  children: ReactNode;
  routeMeta: RouteMeta;
}

export function ProtectedRoute({ children, routeMeta }: ProtectedRouteProps) {
  const { isAuthenticated, status, user } = useAppSelector((state) => state.auth);

  if (status === "checking") {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-muted-foreground">Oturum kontrol ediliyor...</p>
      </main>
    );
  }

  if (routeMeta.requiresAuth && !isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (routeMeta.requiredRole && user?.systemRole !== routeMeta.requiredRole) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}
