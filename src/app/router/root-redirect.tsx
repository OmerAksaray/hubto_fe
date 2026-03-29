import { Navigate } from "react-router-dom";

import { useAppSelector } from "@/app/store/hooks";

export function RootRedirect() {
  const { isAuthenticated, status } = useAppSelector((state) => state.auth);

  if (status === "checking") {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-muted-foreground">Yonlendiriliyor...</p>
      </main>
    );
  }

  return <Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />;
}
