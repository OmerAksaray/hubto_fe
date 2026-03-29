import { RouterProvider } from "react-router-dom";

import { AuthBootstrap } from "@/app/providers/auth-bootstrap";
import { AppProviders } from "@/app/providers/app-providers";
import { ThemeController } from "@/app/providers/theme-controller";
import { appRouter } from "@/app/router/app-router";

function App() {
  return (
    <AppProviders>
      <ThemeController />
      <AuthBootstrap />
      <RouterProvider router={appRouter} />
    </AppProviders>
  );
}

export default App;
