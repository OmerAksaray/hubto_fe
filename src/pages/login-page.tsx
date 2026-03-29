import { Link } from "react-router-dom";

import { LoginForm } from "@/features/auth/ui/login-form";
import { env } from "@/shared/config/env";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <section className="w-full max-w-md space-y-5">
        <div className="text-center">
          <Link to="/" className="text-sm font-semibold tracking-tight">
            {env.appName}
          </Link>
        </div>

        <LoginForm />

        <p className="text-center text-sm text-muted-foreground">
          New to {env.appName}?{" "}
          <Link className="font-medium text-foreground underline underline-offset-4" to="/register">
            Create account
          </Link>
        </p>

        <p className="text-center text-xs text-muted-foreground">
          By continuing, you agree to the Terms of Service and Privacy Policy.
        </p>
      </section>
    </main>
  );
}
