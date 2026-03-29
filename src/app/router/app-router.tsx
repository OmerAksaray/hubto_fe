import { createBrowserRouter } from "react-router-dom";

import { ProtectedRoute } from "@/app/router/protected-route";
import { PublicOnlyRoute } from "@/app/router/public-only-route";
import AdminUsersPage from "@/pages/admin-users-page";
import ApiKeyCreatePage from "@/pages/api-key-create-page";
import ApiKeysSettingsPage from "@/pages/api-keys-settings-page";
import ComingSoonPage from "@/pages/coming-soon-page";
import DashboardPage from "@/pages/dashboard-page";
import LandingPage from "@/pages/landing-page";
import LoginPage from "@/pages/login-page";
import NotFoundPage from "@/pages/not-found-page";
import OrganizationDetailPage from "@/pages/organization-detail-page";
import OrganizationsPage from "@/pages/organizations-page";
import ProfileSettingsPage from "@/pages/profile-settings-page";
import RegisterPage from "@/pages/register-page";
import { AppLayout } from "@/widgets/app-layout";

export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/login",
    element: (
      <PublicOnlyRoute>
        <LoginPage />
      </PublicOnlyRoute>
    ),
  },
  {
    path: "/register",
    element: (
      <PublicOnlyRoute>
        <RegisterPage />
      </PublicOnlyRoute>
    ),
  },
  {
    path: "/",
    element: (
      <ProtectedRoute routeMeta={{ requiresAuth: true }}>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "dashboard",
        element: <DashboardPage />,
      },
      {
        path: "organizations",
        element: <OrganizationsPage />,
      },
      {
        path: "organizations/:organizationSlug",
        element: <OrganizationDetailPage />,
      },
      {
        path: "admin/users",
        element: (
          <ProtectedRoute routeMeta={{ requiresAuth: true, requiredRole: "Admin" }}>
            <AdminUsersPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "settings/profile",
        element: <ProfileSettingsPage />,
      },
      {
        path: "settings/api-keys",
        element: <ApiKeysSettingsPage />,
      },
      {
        path: "settings/api-keys/new",
        element: <ApiKeyCreatePage />,
      },
      {
        path: "coming-soon/:moduleKey",
        element: <ComingSoonPage />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
